import type { Locale } from '../../i18n/config';
import type { OemOdmSiteContent } from './types';
import enContent from './en';
import deContent from './de';
import frContent from './fr';

const CONTENT_BY_LOCALE: Record<Locale, OemOdmSiteContent> = {
  en: enContent,
  de: deContent,
  fr: frContent,
};

export function getOemOdmContent(locale: Locale = 'en'): OemOdmSiteContent {
  return CONTENT_BY_LOCALE[locale] || enContent;
}

export type {
  OemOdmSiteContent,
  OemOdmContent,
  BackpackManufacturerContent,
  SchoolBackpackContent,
  HeroContent,
  FaqItem,
  SectionHeader,
  ProductCard,
  GalleryItem,
  SopStep,
  StatItem,
  CustomMatrixGroup,
} from './types';
