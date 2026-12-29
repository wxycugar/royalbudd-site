#!/usr/bin/env node
// IndexNow 手动推送脚本（默认 --dry-run 预检，不发送任何网络请求）
// 用法：
//   node scripts/ping-indexnow.mjs --dry-run            # 预检：打印 URL 总数与请求体结构
//   node scripts/ping-indexnow.mjs --send               # 真正向 IndexNow 发送请求（仅在线上 key 文件可访问后）
//   node scripts/ping-indexnow.mjs --send --sitemap=dist/sitemap-0.xml --key=<32位hex>
//
// 读取 dist/sitemap-0.xml 中的全部可索引 URL，向 https://api.indexnow.org/indexnow 发送标准 JSON POST：
// { host, key, keyLocation, urlList }

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const SITE_ORIGIN = 'https://www.royalbudd.com';
const HOST = 'www.royalbudd.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS_PER_REQUEST = 10000;

const args = process.argv.slice(2);
const hasFlag = (flag) => args.includes(flag);
const getOption = (name) => {
  const prefix = `--${name}=`;
  const hit = args.find((arg) => arg.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : null;
};

const dryRun = !hasFlag('--send');
const rootDir = process.cwd();
const sitemapPath = path.resolve(rootDir, getOption('sitemap') || 'dist/sitemap-0.xml');

function decodeXml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function findKey() {
  const explicit = getOption('key') || process.env.INDEXNOW_KEY;
  if (explicit) {
    const key = explicit.trim();
    if (!/^[a-f0-9]{32}$/i.test(key)) {
      throw new Error(`IndexNow key 必须是 32 位十六进制字符串：${key}`);
    }
    return { key: key.toLowerCase(), source: 'CLI/env' };
  }
  const publicDir = path.join(rootDir, 'public');
  const candidates = fs.existsSync(publicDir)
    ? fs
        .readdirSync(publicDir)
        .filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name))
    : [];
  if (candidates.length === 0) {
    throw new Error('未找到 public/<32位hex>.txt 密钥文件，请先配置 IndexNow 密钥或传入 --key=<key>');
  }
  if (candidates.length > 1) {
    throw new Error(`public/ 下存在多个 IndexNow 密钥文件：${candidates.join(', ')}，请用 --key=<key> 指定`);
  }
  const fileKey = candidates[0].replace(/\.txt$/i, '').toLowerCase();
  const content = fs.readFileSync(path.join(publicDir, candidates[0]), 'utf8');
  if (content !== fileKey) {
    throw new Error(`密钥文件 public/${candidates[0]} 内容与文件名不一致`);
  }
  return { key: fileKey, source: `public/${candidates[0]}` };
}

if (!fs.existsSync(sitemapPath)) {
  console.error(`未找到 sitemap：${path.relative(rootDir, sitemapPath)}（请先运行 npm run build）`);
  process.exit(1);
}

const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const rawUrls = [...sitemapXml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) => decodeXml(match[1].trim()));
const urlList = [...new Set(rawUrls)].filter((rawUrl) => {
  try {
    const url = new URL(rawUrl);
    return url.protocol === 'https:' && url.hostname === HOST;
  } catch {
    return false;
  }
});
const skippedCount = rawUrls.length - urlList.length;

if (urlList.length === 0) {
  console.error('sitemap 中没有可推送的 URL');
  process.exit(1);
}

const { key, source } = findKey();
const keyLocation = `${SITE_ORIGIN}/${key}.txt`;
const publicKeyFile = path.join(rootDir, 'public', `${key}.txt`);
const distKeyFile = path.join(rootDir, 'dist', `${key}.txt`);

const sampleUrls =
  urlList.length <= 5
    ? urlList
    : [...urlList.slice(0, 3), `... (+${urlList.length - 5} more URLs)`, ...urlList.slice(-2)];

const bodyStructure = {
  host: HOST,
  key,
  keyLocation,
  urlList: sampleUrls,
};

console.log(dryRun ? 'IndexNow 预检（dry-run，未发送任何网络请求）' : 'IndexNow 推送（--send）');
console.log(`Sitemap: ${path.relative(rootDir, sitemapPath)}`);
console.log(`URL 总数: ${urlList.length}${skippedCount > 0 ? `（已跳过 ${skippedCount} 条非 ${HOST} URL）` : ''}`);
console.log(`Key 来源: ${source}`);
console.log(`Key 文件: public/${key}.txt ${fs.existsSync(publicKeyFile) ? '✓' : '缺失'} | dist/${key}.txt ${fs.existsSync(distKeyFile) ? '✓' : '缺失'}`);
console.log(`KeyLocation: ${keyLocation}`);
console.log(`Endpoint: ${ENDPOINT}`);
console.log('请求体结构:');
console.log(JSON.stringify(bodyStructure, null, 2));

if (dryRun) {
  console.log('\n预检完成：未发送请求。确认 keyLocation 线上返回 200 后，使用 --send 手动推送。');
  process.exit(0);
}

if (!fs.existsSync(distKeyFile)) {
  console.error(`\ndist/${key}.txt 不存在：请先执行 npm run build，并确认线上 ${keyLocation} 可访问后再推送。`);
  process.exit(1);
}

let failed = false;
const totalBatches = Math.ceil(urlList.length / MAX_URLS_PER_REQUEST);
for (let batchIndex = 0; batchIndex < totalBatches; batchIndex++) {
  const batch = urlList.slice(batchIndex * MAX_URLS_PER_REQUEST, (batchIndex + 1) * MAX_URLS_PER_REQUEST);
  const payload = { host: HOST, key, keyLocation, urlList: batch };
  console.log(`\n批量 ${batchIndex + 1}/${totalBatches}：POST ${batch.length} 条 URL`);
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const text = await response.text();
    if (response.ok) {
      console.log(`成功：HTTP ${response.status}${text ? ` ${text}` : ''}`);
    } else {
      failed = true;
      console.error(`失败：HTTP ${response.status} ${text}`);
    }
  } catch (error) {
    failed = true;
    console.error(`请求异常：${error?.message || error}`);
  }
}

process.exit(failed ? 1 : 0);
