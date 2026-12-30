// Build-time normalization for legacy wording stored in Sanity CMS fields.
// Sanity content is not modified by the build; this layer keeps rendered pages aligned
// with the current MOQ, sampling, production, factory and trade wording.

type Replacement = string | ((substring: string, ...args: any[]) => string);

const LEGACY_REPLACEMENTS: Array<[RegExp, Replacement]> = [
  // MOQ & FOB reference tiers
  [/300\s*[–\-—~]\s*1[,.]?000/g, '200–1,000'],
  [
    /300\s*[–\-—~]\s*500\s*(pcs|Pcs|pieces|units)?/g,
    (_match, unit: string | undefined) => (unit ? `200 ${unit}` : '200'),
  ],
  [/\b300\s*(pcs|Pcs|pieces|units)\b/g, '200 $1'],
  // Sampling & bulk lead times
  [/\b7\s*[–\-—~]\s*(?:10|15)\s*days?\b/gi, '7–15 working days'],
  [/\b7\s*days?\b/gi, '7–15 working days'],
  [/\b25\s*[–\-—~]\s*30\s*days?\b/gi, '30–55 working days'],
  // Factory identity & contact
  [/PT\s+Playworks\s+Industry\s+Indonesia\s+Industry\s+Indonesia/gi, 'PT Playworks Industry Indonesia'],
  // Only legacy ALL-CAPS shorthand is expanded; mixed-case authored copy (e.g.
  // "PT Playworks Year-End ..." or "PT Playworks Indonesia") is left verbatim.
  [/PT\s+PLAYWORKS\s+INDONESIA/g, 'PT Playworks Industry Indonesia'],
  // Negative lookahead: do not re-expand the already-correct full legal name produced above.
  [/PT\s+PLAYWORKS\b(?!\s+Industry\s+Indonesia)/g, 'PT Playworks Industry Indonesia'],
  [/(\+62)\s*812\s*1674(?![\d-])/g, '$1 812-1674-5764'],
  // Phase 5C: unify legal entity names and registered addresses in legacy CMS copy
  [/Jiangmen Royalbudd Luggage Co\.,?\s*Ltd\.?/gi, 'Royalbudd Bags (Jiangmen) Co., Ltd.'],
  [/No\. 21-2, Haitanwei, Zhoujun, Pengjiang District, Jiangmen, Guangdong, China/gi, 'No. 21-2, Haitanwei, Zhoujun, Pengjiang District, Jiangmen, Guangdong 529000, China'],
  [/JL\.?\s*RAYA\s+TEGAL-PEMALANG\s+KM\s*10,?\s*DESA\/KELURAHAN\s+MARIBAYA,?\s*KEC\.?\s*KRAMAT,?\s*KAB\.?\s*TEGAL,?\s*(?:(?:Central Java|Indonesia),?\s*)*/gi, 'Jl. Raya Tegal-Pemalang KM 10, Maribaya, Kramat, Tegal, Central Java 52181, Indonesia'],
  // Legacy capacity & trade wording
  [/\b1[,.]?000\+\s*(?:workers?|employees?)\b/gi, '390+ employees'],
  [/\b500[,.]000\s*(?:pieces|pcs)?\s*(?:per month|\/\s*month)\b/gi, '100,000+ pcs per month'],
  [/\b500k\s*pcs?\s*\/\s*month\b/gi, '100,000+ pcs per month'],
  // Phase 5A: remove legacy Bangladesh and EBA/GSP wording from Sanity content
  [
    /We have strong production capacity, with factories in China, one in Indonesia, and two in Bangladesh/g,
    'We have strong production capacity across our China R&D and sampling hub in Jiangmen and our mass production facility in Central Java, Indonesia',
  ],
  [
    /Indonesia and Bangladesh to offer zero-tariff and G[S]P advantages/gi,
    'Indonesia, where our licensed Kawasan Berikat bonded facility supports US Section 301-exempt production',
  ],
  [
    /combined with the massive scalability and duty-free trade advantages of Southeast Asia \(such as Indonesia and Bangladesh\)/gi,
    'combined with the massive scalability and tariff-optimized production of Indonesia (Central Java)',
  ],
  [/duty-free trade advantages of /gi, 'tariff-optimized production of '],
  [/ \(such as Indonesia and Bangladesh\)\. This strategic distribution/gi, ' (Central Java). This strategic distribution'],
  // NOTE: no global "Southeast Asia" -> "Indonesia" catch-all here; sourcing guides
  // legitimately compare China vs. Southeast Asia hubs (Vietnam/Cambodia), and no
  // active Sanity document relies on that rewrite.
  [
    /Indonesian and Bangladesh Bases \(The Muscle\)/gi,
    'Indonesia Base (The Muscle)',
  ],
  [
    /zero-tariff advantages, infinite scalability, and uncompromising ESG ethics/gi,
    'tariff-optimized production in Indonesia, scalable capacity, and verifiable ESG practices',
  ],
  [
    /volume production can run in Indonesia or Bangladesh for tariff-optimized programs/gi,
    'volume production runs at our licensed Kawasan Berikat bonded facility in Central Java, Indonesia for tariff-optimized programs',
  ],
  // Safety net for any remaining legacy mentions in CMS fields
  [/to offer zero-tariff and G[S]P advantages/gi, 'through our licensed Kawasan Berikat bonded facility in Central Java, Indonesia'],
  [/\bzero-tariff and G[S]P advantages\b/gi, 'through our licensed Kawasan Berikat bonded facility in Central Java, Indonesia'],
  [/\bG[S]P advantages\b/gi, 'tariff-optimized production in Indonesia'],
  // Phase 5B: use compliant material wording for legacy Sanity product and post copy
  [/\bGRS[-\s]certified\b/gi, 'GRS-compliant'],
  [/GRS-zertifiziertes/g, 'GRS-konformes'],
  [/GRS-zertifiziertem/g, 'GRS-konformem'],
  [/GRS-zertifizierten/g, 'GRS-konformen'],
  [/GRS-zertifizierte/g, 'GRS-konforme'],
  // Phase 5B: replace legacy unverified held-certificate FAQ answers from Sanity
  [
    /We have passed BSCI certification./g,
    'Our Indonesia facility, PT Playworks Industry Indonesia, has completed an amfori BSCI Full Monitoring audit (Fully Unannounced), Overall Rating B, valid until June 3, 2028 (Site ID 360-000493-001). We do not claim SEDEX or SA8000 certification; buyer-designated third-party audits such as SEDEX, SGS or Intertek can be scheduled on request.',
  ],
  [
    /Yes, we have passed ISO 9001 quality management system certification./g,
    'We do not claim a held ISO 9001:2015 certificate. Our quality system uses multi-stage internal QC and AQL 2.5 final inspection, and buyer-designated third-party audits or inspections can be scheduled on request.',
  ],
  [/Bangladesch/g, 'Indonesien'],
  [/\bBangladesh\b/gi, 'Indonesia'],
];

export function normalizeLegacyText<T>(input: T): T {
  if (typeof input !== 'string') return input;
  let text: string = input;
  for (const [pattern, replacement] of LEGACY_REPLACEMENTS) {
    // Functions in TS regex replacement arrays need cast to any for String.replace typing
    text = text.replace(pattern, replacement as any);
  }
  return text as unknown as T;
}

const TEXT_KEYS = new Set(['text', 'title', 'excerpt', 'alt', 'caption']);

export function normalizePortableText(value: any): any {
  if (Array.isArray(value)) return value.map((item) => normalizePortableText(item));
  if (value && typeof value === 'object') {
    const out: Record<string, any> = {};
    for (const [key, val] of Object.entries(value)) {
      if (typeof val === 'string' && TEXT_KEYS.has(key)) {
        out[key] = normalizeLegacyText(val);
      } else {
        out[key] = normalizePortableText(val);
      }
    }
    return out;
  }
  return value;
}
