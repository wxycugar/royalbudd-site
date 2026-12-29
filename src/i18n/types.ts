import type { Locale } from './config';
import type {
  PilotProductContent,
  ProductFobRange,
  OriginOption,
  CustomizationOption,
  ProductSpecRow,
  CartonInfo,
  PilotFaq,
  PilotQuickSpecs,
} from '../data/b2bProductContent/types';

export type { Locale };

export type UiDictionary = typeof import('./locales/en/ui').default;
export type LocalizedProductOverlay = {
  sku: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  b2bDescription: string;
  bodyParagraphs: string[];
  fobRange: ProductFobRange | null;
  samplingLeadTime: string;
  moqChina: string;
  moqId: string;
  originOptions: OriginOption[];
  customizationOptions: CustomizationOption[];
  b2bSpecs: ProductSpecRow[];
  cartonInfo: CartonInfo;
  compliance: string[];
  faqs: PilotFaq[];
  quickSpecs: PilotQuickSpecs;
  cardTitle: string;
};
export type GermanProductOverlay = LocalizedProductOverlay;
export type FrenchProductOverlay = LocalizedProductOverlay;

export type BasePilotProductContent = PilotProductContent;

export type LocalizedProduct = Record<string, any> & {
  locale?: Locale;
};
