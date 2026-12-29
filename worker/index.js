// Cloudflare Worker for Royalbudd inquiry submissions.
// Handles POST /api/inquiry and forwards validated inquiries to Resend.
// All secrets are read from Worker environment bindings; never hard-code keys.

const MAX_BODY_BYTES = 32 * 1024;
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_ORIGINS = new Set(['https://www.royalbudd.com', 'https://royalbudd.com']);

const FIELD_LIMITS = {
  name: 200,
  company: 200,
  country: 120,
  email: 254,
  phone: 80,
  sku: 160,
  quantity: 120,
  target_market: 120,
  message: 5000,
  audit_mode: 160,
  production_base: 200,
  source_page: 600,
};

const HONEYPOT_FIELDS = ['botcheck', 'website', 'honeypot', '_gotcha'];
const INTERNAL_FIELDS = new Set([
  'form_type',
  'locale',
  'source_page',
  ...HONEYPOT_FIELDS,
]);

const FIELD_LABELS = {
  name: 'Name',
  company: 'Company',
  country: 'Country',
  email: 'Email',
  phone: 'Phone / WhatsApp',
  sku: 'SKU / Style',
  quantity: 'Estimated quantity',
  target_market: 'Target market',
  audit_mode: 'Audit mode',
  production_base: 'Production base',
  message: 'Message',
};

const ORDERED_FIELDS = [
  'name',
  'company',
  'country',
  'email',
  'phone',
  'sku',
  'quantity',
  'target_market',
  'audit_mode',
  'production_base',
  'message',
];

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function stripNewlines(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return char;
    }
  });
}

function parseList(value) {
  return clean(value)
    .split(/[,;]+/)
    .map((item) => stripNewlines(item))
    .filter(Boolean);
}

function isValidEmail(value) {
  return (
    typeof value === 'string' &&
    value.length <= 254 &&
    !/[\r\n]/.test(value) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  );
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (DEFAULT_ORIGINS.has(origin)) return true;
  try {
    const parsed = new URL(origin);
    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    );
  } catch {
    return false;
  }
}

function isAllowedRequestSource(request) {
  const origin = request.headers.get('Origin');
  if (origin && !isAllowedOrigin(origin)) return false;

  const referer = request.headers.get('Referer');
  if (referer) {
    try {
      const refererOrigin = new URL(referer).origin;
      if (!isAllowedOrigin(refererOrigin)) return false;
    } catch {
      return false;
    }
  }
  return true;
}

function honeypotTriggered(data) {
  return HONEYPOT_FIELDS.some((key) => clean(data[key]).length > 0);
}

async function parsePayload(request) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return { error: 'payload_too_large' };
  }

  const contentType = (request.headers.get('content-type') || '').toLowerCase();

  if (contentType.includes('application/json')) {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
      return { error: 'payload_too_large' };
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { error: 'invalid_json' };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { error: 'invalid_json' };
    }
    const data = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (value === null || value === undefined) continue;
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        data[key] = clean(String(value));
      }
    }
    return { data };
  }

  if (
    contentType.includes('application/x-www-form-urlencoded') ||
    contentType.includes('multipart/form-data')
  ) {
    let formData;
    try {
      formData = await request.formData();
    } catch {
      return { error: 'invalid_form' };
    }
    const data = {};
    let totalLength = 0;
    for (const [key, value] of formData.entries()) {
      if (typeof value !== 'string') continue;
      totalLength += value.length;
      if (totalLength > MAX_BODY_BYTES) return { error: 'payload_too_large' };
      data[key] = clean(value);
    }
    return { data };
  }

  return { error: 'unsupported_media_type' };
}

function validateInquiry(data) {
  const formType = clean(data.form_type).toLowerCase() === 'audit' ? 'audit' : 'inquiry';
  const rawLocale = clean(data.locale).toLowerCase();
  const locale = ['en', 'de', 'fr'].includes(rawLocale) ? rawLocale : 'en';
  const required = formType === 'audit'
    ? ['company', 'email']
    : ['name', 'company', 'country', 'email', 'phone', 'message'];

  const invalid = new Set();
  for (const field of required) {
    if (!clean(data[field])) invalid.add(field);
  }

  if (clean(data.email) && !isValidEmail(clean(data.email))) {
    invalid.add('email');
  }

  for (const [field, limit] of Object.entries(FIELD_LIMITS)) {
    if (clean(data[field]).length > limit) invalid.add(field);
  }

  return { formType, locale, invalid: [...invalid] };
}

function buildEmail(data, meta) {
  const { formType, locale, origin, referer, timestamp } = meta;
  const sourcePage = clean(data.source_page) || referer || '';
  const rows = [
    ['Form type', formType],
    ['Locale', locale],
  ];

  for (const field of ORDERED_FIELDS) {
    const value = clean(data[field]);
    if (value) rows.push([FIELD_LABELS[field] || field, value]);
  }

  const extraKeys = Object.keys(data).filter(
    (key) => !ORDERED_FIELDS.includes(key) && !INTERNAL_FIELDS.has(key)
  );
  for (const key of extraKeys) {
    const value = clean(data[key]);
    if (value) rows.push([key, value]);
  }

  rows.push(['Source page', sourcePage]);
  rows.push(['Submitted at', timestamp]);
  if (origin) rows.push(['Origin', origin]);
  if (referer) rows.push(['Referer', referer]);

  const label = formType === 'audit' ? 'Factory Audit Request' : 'Inquiry';
  const company = stripNewlines(clean(data.company) || clean(data.name) || 'Website');
  const sku = stripNewlines(clean(data.sku));
  const subject = stripNewlines(
    `[Royalbudd ${label}][${locale.toUpperCase()}] ${company}${sku ? ` · ${sku}` : ''}`
  ).slice(0, 180);

  const text = rows.map(([key, value]) => `${key}: ${value}`).join('\n');

  const htmlRows = rows
    .map(([key, value]) => {
      const safeKey = escapeHtml(key);
      const safeValue = escapeHtml(value).replace(/\r?\n/g, '<br>');
      return `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #e5e7eb;background:#f9fafb;font-size:13px;color:#374151;white-space:nowrap;vertical-align:top;">${safeKey}</th><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-size:13px;color:#111827;vertical-align:top;">${safeValue}</td></tr>`;
    })
    .join('');

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#111827;max-width:720px;"><h2 style="font-size:18px;margin:0 0 16px;">New Royalbudd ${escapeHtml(label)}</h2><table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;">${htmlRows}</table></div>`;

  return { subject, text, html };
}

async function handleInquiry(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405, { Allow: 'POST' });
  }

  if (!isAllowedRequestSource(request)) {
    return jsonResponse({ ok: false, error: 'Forbidden' }, 403);
  }

  const parsed = await parsePayload(request);
  if (parsed.error === 'payload_too_large') {
    return jsonResponse({ ok: false, error: 'Payload too large' }, 413);
  }
  if (parsed.error === 'unsupported_media_type') {
    return jsonResponse({ ok: false, error: 'Unsupported media type' }, 415);
  }
  if (parsed.error) {
    return jsonResponse({ ok: false, error: 'Invalid request body' }, 400);
  }

  const data = parsed.data || {};

  // Honeypot: silently accept without calling Resend.
  if (honeypotTriggered(data)) {
    return jsonResponse({ ok: true }, 200);
  }

  const validation = validateInquiry(data);
  if (validation.invalid.length > 0) {
    return jsonResponse({ ok: false, error: 'Invalid fields', fields: validation.invalid }, 400);
  }

  const apiKey = clean(env.RESEND_API_KEY);
  const fromEmail = stripNewlines(clean(env.INQUIRY_FROM_EMAIL));
  const toList = parseList(env.INQUIRY_TO_EMAIL);
  const ccList = parseList(env.INQUIRY_CC_EMAIL);

  const missingConfig = [];
  if (!apiKey) missingConfig.push('RESEND_API_KEY');
  if (!fromEmail) missingConfig.push('INQUIRY_FROM_EMAIL');
  if (toList.length === 0) missingConfig.push('INQUIRY_TO_EMAIL');
  if (missingConfig.length > 0) {
    console.error('Inquiry worker is missing required environment variables:', missingConfig.join(', '));
    return jsonResponse({ ok: false, error: 'Server configuration error' }, 500);
  }

  const origin = request.headers.get('Origin') || '';
  const referer = request.headers.get('Referer') || '';
  const timestamp = new Date().toISOString();
  const email = buildEmail(data, {
    formType: validation.formType,
    locale: validation.locale,
    origin,
    referer,
    timestamp,
  });

  const payload = {
    from: fromEmail,
    to: toList,
    subject: email.subject,
    reply_to: stripNewlines(clean(data.email)),
    text: email.text,
    html: email.html,
    ...(ccList.length > 0 ? { cc: ccList } : {}),
  };

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`Resend API request failed with status ${response.status}`);
      return jsonResponse({ ok: false, error: 'Failed to send inquiry' }, 502);
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    console.error('Resend API request threw a network error');
    return jsonResponse({ ok: false, error: 'Failed to send inquiry' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    if (url.pathname === '/api/inquiry') {
      return handleInquiry(request, env);
    }

    return jsonResponse({ ok: false, error: 'Not found' }, 404);
  },
};
