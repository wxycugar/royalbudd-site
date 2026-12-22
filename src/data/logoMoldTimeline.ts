import type { Locale } from '../i18n/config';

export interface LocalizedLabel {
  en: string;
  de: string;
}

export interface LogoMoldSubStep {
  label: LocalizedLabel;
  leadTime: LocalizedLabel;
}

export interface LogoMoldTimelineItem {
  id: string;
  name: LocalizedLabel;
  leadTime?: LocalizedLabel;
  subSteps?: LogoMoldSubStep[];
}

// Shared reference timelines for logo applications and custom hardware tooling.
// Units consistently use working days / Werktage; no tooling fees or prices are stored here.
export const LOGO_MOLD_TIMELINE: LogoMoldTimelineItem[] = [
  {
    id: 'silkscreen',
    name: { en: 'Silkscreen', de: 'Siebdruck' },
    leadTime: { en: '2–3 working days', de: '2–3 Werktage' },
  },
  {
    id: 'heat-transfer',
    name: { en: 'Heat Transfer', de: 'Transferdruck' },
    leadTime: { en: '3–5 working days', de: '3–5 Werktage' },
  },
  {
    id: 'high-frequency',
    name: { en: 'High-Frequency / Embossing', de: 'Hochfrequenzprägung / Prägung' },
    leadTime: { en: '5–7 working days', de: '5–7 Werktage' },
  },
  {
    id: 'pvc-silicone',
    name: { en: 'PVC / Silicone Patch', de: 'PVC- / Silikon-Patch' },
    leadTime: { en: '7–10 working days', de: '7–10 Werktage' },
  },
  {
    id: 'embroidery',
    name: { en: 'Embroidery / Chenille', de: 'Stickerei / Chenille-Stickerei' },
    leadTime: { en: '2–4 working days', de: '2–4 Werktage' },
  },
  {
    id: 'metal-plate',
    name: { en: 'Metal Plate / Badge', de: 'Metallplakette / Metallabzeichen' },
    leadTime: { en: '7–15 working days', de: '7–15 Werktage' },
  },
  {
    id: 'custom-hardware',
    name: { en: 'Custom Hardware / Buckle', de: 'Individuelle Beschläge / Schnallen' },
    subSteps: [
      {
        label: { en: 'Zinc alloy die-casting mold', de: 'Zinklegierungs-Druckgussform' },
        leadTime: { en: '15–20 working days', de: '15–20 Werktage' },
      },
      {
        label: { en: 'Simple stamping', de: 'Einfache Stanzteile' },
        leadTime: { en: '7–10 working days', de: '7–10 Werktage' },
      },
    ],
  },
  {
    id: 'woven-label',
    name: { en: 'Woven / Jacquard Label', de: 'Webetikett / Jacquard-Etikett' },
    leadTime: { en: '5–7 working days', de: '5–7 Werktage' },
  },
];

export interface LocalizedLogoMoldTimelineItem {
  id: string;
  name: string;
  leadTime?: string;
  subSteps?: Array<{ label: string; leadTime: string }>;
}

export function getLogoMoldTimeline(locale: Locale = 'en'): LocalizedLogoMoldTimelineItem[] {
  return LOGO_MOLD_TIMELINE.map((item) => ({
    id: item.id,
    name: item.name[locale],
    ...(item.leadTime ? { leadTime: item.leadTime[locale] } : {}),
    ...(item.subSteps
      ? {
          subSteps: item.subSteps.map((step) => ({
            label: step.label[locale],
            leadTime: step.leadTime[locale],
          })),
        }
      : {}),
  }));
}
