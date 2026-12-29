import type { Locale } from '../i18n/config';

export interface LocalizedLabel {
  en: string;
  de: string;
  fr: string;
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
// Units consistently use working days / Werktage / jours ouvrés; no tooling fees or prices are stored here.
export const LOGO_MOLD_TIMELINE: LogoMoldTimelineItem[] = [
  {
    id: 'silkscreen',
    name: { en: 'Silkscreen', de: 'Siebdruck', fr: 'Sérigraphie' },
    leadTime: { en: '2–3 working days', de: '2–3 Werktage', fr: '2–3 jours ouvrés' },
  },
  {
    id: 'heat-transfer',
    name: { en: 'Heat Transfer', de: 'Transferdruck', fr: 'Transfert thermique' },
    leadTime: { en: '3–5 working days', de: '3–5 Werktage', fr: '3–5 jours ouvrés' },
  },
  {
    id: 'high-frequency',
    name: { en: 'High-Frequency / Embossing', de: 'Hochfrequenzprägung / Prägung', fr: 'Haute fréquence / gaufrage' },
    leadTime: { en: '5–7 working days', de: '5–7 Werktage', fr: '5–7 jours ouvrés' },
  },
  {
    id: 'pvc-silicone',
    name: { en: 'PVC / Silicone Patch', de: 'PVC- / Silikon-Patch', fr: 'Patch PVC / silicone' },
    leadTime: { en: '7–10 working days', de: '7–10 Werktage', fr: '7–10 jours ouvrés' },
  },
  {
    id: 'embroidery',
    name: { en: 'Embroidery / Chenille', de: 'Stickerei / Chenille-Stickerei', fr: 'Broderie / chenille' },
    leadTime: { en: '2–4 working days', de: '2–4 Werktage', fr: '2–4 jours ouvrés' },
  },
  {
    id: 'metal-plate',
    name: { en: 'Metal Plate / Badge', de: 'Metallplakette / Metallabzeichen', fr: 'Plaque métallique / badge' },
    leadTime: { en: '7–15 working days', de: '7–15 Werktage', fr: '7–15 jours ouvrés' },
  },
  {
    id: 'custom-hardware',
    name: {
      en: 'Custom Hardware / Buckle',
      de: 'Individuelle Beschläge / Schnallen',
      fr: 'Ferrures / boucles personnalisées',
    },
    subSteps: [
      {
        label: {
          en: 'Zinc alloy die-casting mold',
          de: 'Zinklegierungs-Druckgussform',
          fr: 'Moule par injection de zamak',
        },
        leadTime: { en: '15–20 working days', de: '15–20 Werktage', fr: '15–20 jours ouvrés' },
      },
      {
        label: { en: 'Simple stamping', de: 'Einfache Stanzteile', fr: 'Estampage simple' },
        leadTime: { en: '7–10 working days', de: '7–10 Werktage', fr: '7–10 jours ouvrés' },
      },
    ],
  },
  {
    id: 'woven-label',
    name: { en: 'Woven / Jacquard Label', de: 'Webetikett / Jacquard-Etikett', fr: 'Étiquette tissée / jacquard' },
    leadTime: { en: '5–7 working days', de: '5–7 Werktage', fr: '5–7 jours ouvrés' },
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
