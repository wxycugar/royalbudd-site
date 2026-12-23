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
  [/PT\s+PLAYWORKS\s+INDONESIA/gi, 'PT Playworks Industry Indonesia'],
  [/PT\s+PLAYWORKS\b/gi, 'PT Playworks Industry Indonesia'],
  [/(\+62)\s*812\s*1674(?![\d-])/g, '$1 812-1674-5764'],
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
  [/\bSoutheast Asia\b/g, 'Indonesia'],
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
