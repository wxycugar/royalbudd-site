#!/usr/bin/env node
// 为已上架的 Sanity product 补绑 colors[].image（复用现有已上传图片 asset，不重新上传图片）
// 默认 --dry-run；只有显式 --write 且配置 SANITY_API_TOKEN 时才写入 Sanity。
// Token 仅从环境变量或本地 .env 读取，日志与报错统一脱敏。

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createReadClient,
  getSanityTokenStatus,
  getWriteClientForScripts,
  redactSecrets,
} from './lib/sanity.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

const HELP_TEXT = `
Royalbudd — Backfill product colors[].image from existing Sanity assets
=======================================================================
用法:
  node scripts/backfill-color-images.mjs --map <mapping.json> [--write] [--json]

默认（--dry-run）只读查询 Sanity 并输出绑定映射表，不写入数据。
--write 显式写入模式：需要 SANITY_API_TOKEN，仅更新 colors[].image，不重新上传图片。
--json  以 JSON 输出绑定映射表与校验结果。

映射文件格式:
{
  "products": [
    {
      "sku": "RB-BP-002",
      "slug": "waterproof-business-laptop-backpack-rb-bp-002",
      "bindings": [
        {
          "color": "Black",
          "colorKey": "5e3cbf6940a0",
          "assetId": "image-85096389...-800x800-webp",
          "source": "05-waterproof-business-laptop-backpack-rb-bp-002.jpg",
          "output": "rb-bp-002-business-laptop-backpack-01.webp",
          "role": "main"
        }
      ]
    }
  ]
}
`.trim();

function parseArgs(argv) {
  const args = { map: null, write: false, dryRun: false, json: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    let inlineValue = null;
    const eqIdx = arg.indexOf('=');
    if (arg.startsWith('--') && eqIdx > 0) {
      inlineValue = arg.slice(eqIdx + 1);
      arg = arg.slice(0, eqIdx);
    }
    const takeValue = (name) => {
      if (inlineValue !== null) return inlineValue;
      const val = argv[i + 1];
      if (!val || val.startsWith('--')) throw new Error(`Option ${name} requires a value.`);
      i += 1;
      return val;
    };
    switch (arg) {
      case '--help':
      case '-h':
        args.help = true;
        break;
      case '--map':
        args.map = takeValue('--map');
        break;
      case '--write':
        args.write = true;
        break;
      case '--dry-run':
        args.dryRun = true;
        break;
      case '--json':
        args.json = true;
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }
  if (args.write && args.dryRun) {
    throw new Error('Choose either --write or --dry-run; dry-run is the default when --write is omitted.');
  }
  if (args.write) args.dryRun = false;
  else args.dryRun = true;
  if (!args.help && !args.map) throw new Error('--map <mapping.json> is required.');
  return args;
}

function normColor(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function imageKeyForColor(color) {
  const base = String(color?._key || 'color').replace(/[^A-Za-z0-9]/g, '').slice(0, 16) || 'color';
  return `${base}img`;
}

async function run(args) {
  const tokenStatus = getSanityTokenStatus();
  if (args.write && !tokenStatus.configured) {
    throw new Error('SANITY_API_TOKEN is not configured. Set it in your environment/.env before using --write.');
  }

  const mapPath = path.resolve(process.cwd(), args.map);
  const mapRaw = JSON.parse(await fs.readFile(mapPath, 'utf8'));
  const mapProducts = Array.isArray(mapRaw) ? mapRaw : mapRaw.products;
  if (!Array.isArray(mapProducts) || mapProducts.length === 0) {
    throw new Error('Mapping file must contain a non-empty "products" array.');
  }

  const skus = mapProducts.map((p) => String(p.sku || '').trim()).filter(Boolean);
  const client = createReadClient();
  const docs = await client.fetch(
    `*[_type == "product" && sku in $skus && !(_id in path("drafts.**"))]{
      _id, _rev, sku, "slug": slug.current,
      mainImage{asset{_ref}},
      gallery[]{asset{_ref}},
      detailImages[]{asset{_ref}},
      colors
    }`,
    { skus }
  );
  const docsBySku = new Map();
  for (const doc of docs) {
    if (!docsBySku.has(doc.sku)) docsBySku.set(doc.sku, []);
    docsBySku.get(doc.sku).push(doc);
  }

  const errors = [];
  const warnings = [];
  const plans = [];
  let totalBindings = 0;
  let totalBound = 0;

  for (const item of mapProducts) {
    const sku = String(item.sku || '').trim();
    const slug = String(item.slug || '').trim();
    const bindingsCfg = Array.isArray(item.bindings) ? item.bindings : [];
    if (!sku) {
      errors.push('Mapping product is missing sku.');
      continue;
    }
    const matches = docsBySku.get(sku) || [];
    if (matches.length !== 1) {
      errors.push(`SKU ${sku}: expected exactly 1 Sanity product document, found ${matches.length}.`);
      continue;
    }
    const doc = matches[0];
    if (slug && doc.slug !== slug) {
      errors.push(`SKU ${sku}: slug mismatch (Sanity=${doc.slug}, map=${slug}).`);
      continue;
    }
    if (!Array.isArray(doc.colors) || doc.colors.length === 0) {
      errors.push(`SKU ${sku}: Sanity document has no colors[] array.`);
      continue;
    }
    if (bindingsCfg.length === 0) {
      errors.push(`SKU ${sku}: mapping has no bindings.`);
      continue;
    }

    const existingRefs = new Set(
      [
        doc.mainImage?.asset?._ref,
        ...(doc.gallery || []).map((g) => g?.asset?._ref),
        ...(doc.detailImages || []).map((d) => d?.asset?._ref),
      ].filter(Boolean)
    );
    const updatedColors = doc.colors.map((c) => {
      const copy = { ...c };
      if (!copy.image) delete copy.image;
      return copy;
    });
    const colorRows = [];

    for (const binding of bindingsCfg) {
      totalBindings += 1;
      const colorName = String(binding.color || '').trim();
      const colorKey = String(binding.colorKey || '').trim();
      const targetAsset = String(binding.assetId || '').trim();
      if (!colorName || !targetAsset) {
        errors.push(`SKU ${sku}: binding must include color and assetId.`);
        continue;
      }
      let idx = -1;
      if (colorKey) idx = updatedColors.findIndex((c) => c._key === colorKey);
      if (idx < 0) idx = updatedColors.findIndex((c) => normColor(c.name) === normColor(colorName));
      if (idx < 0) {
        errors.push(`SKU ${sku}: color "${colorName}" not found in Sanity colors[].`);
        continue;
      }
      const color = updatedColors[idx];
      if (colorKey && color._key !== colorKey) {
        errors.push(
          `SKU ${sku}: color "${colorName}" key mismatch (Sanity=${color._key}, map=${colorKey}).`
        );
        continue;
      }
      if (!existingRefs.has(targetAsset)) {
        errors.push(
          `SKU ${sku}: target asset ${targetAsset} for "${colorName}" is not one of this product's existing images (main/gallery/detail).`
        );
        continue;
      }
      const currentRef = color.image?.asset?._ref || color.image?._ref || null;
      if (currentRef && currentRef !== targetAsset) {
        errors.push(
          `SKU ${sku}: color "${colorName}" already has a different image (${currentRef}); refusing to overwrite.`
        );
        continue;
      }
      if (currentRef === targetAsset) {
        colorRows.push({
          colorName: color.name || colorName,
          colorKey: color._key,
          status: 'already-bound',
          currentRef,
          targetAsset,
          source: binding.source || '',
          output: binding.output || '',
          role: binding.role || '',
        });
        totalBound += 1;
        continue;
      }
      color.image = {
        _type: 'image',
        _key: color.image?._key || imageKeyForColor(color),
        asset: { _type: 'reference', _ref: targetAsset },
      };
      colorRows.push({
        colorName: color.name || colorName,
        colorKey: color._key,
        status: 'pending',
        currentRef: null,
        targetAsset,
        source: binding.source || '',
        output: binding.output || '',
        role: binding.role || '',
      });
      totalBound += 1;
    }

    const mappedColorKeys = new Set(colorRows.map((r) => r.colorKey));
    for (const c of updatedColors) {
      if (!mappedColorKeys.has(c._key)) {
        warnings.push(`SKU ${sku}: color "${c.name || c._key}" is not present in the mapping and will be left unchanged.`);
      }
    }

    const changed = colorRows.some((r) => r.status === 'pending');
    plans.push({ sku, slug: doc.slug, docId: doc._id, rev: doc._rev, colorRows, updatedColors, changed });
  }

  if (args.json) {
    console.log(
      JSON.stringify(
        {
          mode: args.write ? 'write' : 'dry-run',
          tokenConfigured: tokenStatus.configured,
          mapPath,
          products: plans.map((p) => ({
            sku: p.sku,
            slug: p.slug,
            sanityProductId: p.docId,
            changed: p.changed,
            colors: p.colorRows,
          })),
          warnings,
          errors,
        },
        null,
        2
      )
    );
  } else {
    console.log(`Mode: ${args.write ? 'WRITE' : 'DRY-RUN'} | Token: ${tokenStatus.configured ? 'configured' : 'not configured'}`);
    console.log(`Map: ${mapPath}`);
    console.log(`Products mapped: ${mapProducts.length} | matched: ${plans.length} | color bindings: ${totalBound}/${totalBindings}`);
    for (const plan of plans) {
      console.log(`\n── ${plan.sku} → /products/p/${plan.slug}/ (doc ${plan.docId})`);
      console.log(`   colors to update: ${plan.colorRows.filter((r) => r.status === 'pending').length}/${plan.colorRows.length}`);
      for (const row of plan.colorRows) {
        const srcInfo = [row.source, row.output, row.role].filter(Boolean).join(', ');
        console.log(
          `     - ${row.colorName} [key ${row.colorKey}] → ${row.targetAsset}${srcInfo ? ` (${srcInfo})` : ''} [${row.status}]`
        );
      }
    }
    for (const w of warnings) console.log(`⚠ ${w}`);
    for (const e of errors) console.log(`✖ ${e}`);
  }

  if (errors.length > 0) {
    throw new Error(`Validation failed with ${errors.length} error(s); no Sanity writes were performed.`);
  }

  if (!args.write) {
    if (!args.json) console.log('\nDry-run only: no Sanity data was modified.');
    return;
  }

  const writeClient = getWriteClientForScripts();
  const secrets = [process.env.SANITY_API_TOKEN].filter(Boolean);
  let updatedDocs = 0;
  try {
    for (const plan of plans) {
      if (!plan.changed) continue;
      await writeClient
        .patch(plan.docId)
        .ifRevisionId(plan.rev)
        .set({ colors: plan.updatedColors })
        .commit();
      updatedDocs += 1;
      if (!args.json) console.log(`Updated ${plan.sku} (${plan.docId})`);
    }
  } catch (err) {
    throw new Error(redactSecrets(err?.message || err, secrets));
  }
  if (!args.json) console.log(`Done: updated ${updatedDocs} product document(s); no image assets were uploaded.`);
}

function main() {
  try {
    if (typeof process.loadEnvFile === 'function') {
      process.loadEnvFile(path.join(REPO_ROOT, '.env'));
    }
  } catch {
    // .env 不存在时忽略
  }
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    console.error('Use --help to see usage.');
    process.exitCode = 1;
    return;
  }
  if (args.help) {
    console.log(HELP_TEXT);
    return;
  }
  const secrets = [process.env.SANITY_API_TOKEN].filter(Boolean);
  run(args).catch((err) => {
    console.error(`✖ Failed: ${redactSecrets(err?.message || err, secrets)}`);
    process.exitCode = 1;
  });
}

main();
