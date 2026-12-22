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
  [/PT\s+PLAYWORKS\s+INDONESIA/gi, 'PT Playworks Industry Indonesia'],
  [/PT\s+PLAYWORKS\b/gi, 'PT Playworks Industry Indonesia'],
  [/(\+62)\s*812\s*1674(?![\d-])/g, '$1 812-1674-5764'],
  // Legacy capacity & trade wording
  [/\b1[,.]?000\+\s*(?:workers?|employees?)\b/gi, '390+ employees'],
  [/\b500[,.]000\s*(?:pieces|pcs)?\s*(?:per month|\/\s*month)\b/gi, '100,000+ pcs per month'],
  [/\b500k\s*pcs?\s*\/\s*month\b/gi, '100,000+ pcs per month'],
  [/to offer zero-tariff and G[S]P advantages/gi, 'with US Section 301-exempt production in Indonesia and EU/UK EBA duty-free production in Bangladesh'],
  [/\bzero-tariff and G[S]P advantages\b/gi, 'US Section 301-exempt production in Indonesia and EU/UK EBA duty-free production in Bangladesh'],
  [/\bG[S]P advantages\b/gi, 'US Section 301-exempt production'],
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
