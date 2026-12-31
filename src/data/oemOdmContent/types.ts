// Shared content model for the OEM/ODM hub pages (EN / DE / FR).
import type { Locale } from '../../i18n/config';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SchemaInfo {
  serviceName: string;
  serviceType: string;
  description: string;
}

export interface BreadcrumbInfo {
  home: string;
  current: string;
}

export interface SectionHeader {
  eyebrow: string;
  title: string;
  intro: string;
}

export interface HeroImageInfo {
  src: string;
  width: number;
  height: number;
  alt: string;
  badge: string;
  fit?: 'cover' | 'contain';
  bgClass?: string;
}

export interface HeroContent {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  intro: string[];
  primaryCta: string;
  secondaryCta: string;
  trust: string[];
  image: HeroImageInfo;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface SopStep {
  step: string;
  location: 'jiangmen' | 'indonesia';
  stageLabel: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  label: string;
}

export interface MatrixRow {
  stage: string;
  jiangmen: string;
  indonesia: string;
  buyer: string;
}

export interface ExceptionRule {
  number: string;
  title: string;
  description: string;
}

export interface AttachmentItem {
  number: string;
  title: string;
  description: string;
}

export interface EndorsementContent {
  eyebrow: string;
  quote: string;
  name: string;
  role: string;
  linkLabel: string;
  href: string;
}

export interface CategoryCard {
  tag: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

export interface CustomMatrixGroup {
  title: string;
  description: string;
  options: string[];
}

export interface ComparisonRow {
  dimension: string;
  china: string;
  indonesia: string;
}

export interface QcStage {
  code: string;
  title: string;
  description: string;
}

export interface ProductCard {
  sku: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  href: string;
  tags: string[];
}

export interface ProductSection extends SectionHeader {
  items: ProductCard[];
  linkLabel: string;
}

export interface FaqSection {
  eyebrow: string;
  title: string;
  items: FaqItem[];
}

export interface OemOdmContent {
  seo: { title: string; description: string; keywords: string };
  schema: SchemaInfo;
  breadcrumb: BreadcrumbInfo;
  hero: HeroContent;
  glossary: SectionHeader & { items: GlossaryTerm[] };
  sop: SectionHeader & {
    jiangmenLabel: string;
    indonesiaLabel: string;
    steps: SopStep[];
  };
  gallery: SectionHeader & { items: GalleryItem[] };
  matrix: SectionHeader & {
    columns: string[];
    rows: MatrixRow[];
  };
  exceptions: SectionHeader & { items: ExceptionRule[] };
  attachments: SectionHeader & { items: AttachmentItem[] };
  endorsement: EndorsementContent;
  faq: FaqSection;
}

export interface BackpackManufacturerContent {
  seo: { title: string; description: string; keywords: string };
  schema: SchemaInfo;
  breadcrumb: BreadcrumbInfo;
  hero: HeroContent;
  stats: SectionHeader & { items: StatItem[] };
  categories: SectionHeader & {
    items: CategoryCard[];
    note: string;
    noteLinkLabel: string;
    noteLinkHref: string;
  };
  customization: SectionHeader & { groups: CustomMatrixGroup[] };
  dualBase: SectionHeader & {
    columns: string[];
    rows: ComparisonRow[];
    note: string;
  };
  qc: SectionHeader & { stages: QcStage[] };
  products: ProductSection;
  faq: FaqSection;
}

export interface AgeStageCard {
  stage: string;
  title: string;
  description: string;
  features: string[];
}

export interface FeatureCard {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProcessLink {
  label: string;
  href: string;
}

export interface SchoolBackpackContent {
  seo: { title: string; description: string; keywords: string };
  schema: SchemaInfo;
  breadcrumb: BreadcrumbInfo;
  hero: HeroContent;
  season: SectionHeader & { items: StatItem[]; note: string };
  ageMatrix: SectionHeader & {
    items: AgeStageCard[];
    linkLabel: string;
    linkHref: string;
  };
  features: SectionHeader & { items: FeatureCard[]; note: string };
  branding: SectionHeader & { groups: CustomMatrixGroup[] };
  process: SectionHeader & { steps: ProcessStep[]; links: ProcessLink[] };
  products: ProductSection;
  faq: FaqSection;
}

export interface OemOdmSiteContent {
  oemOdm: OemOdmContent;
  backpackManufacturer: BackpackManufacturerContent;
  schoolBackpackManufacturer: SchoolBackpackContent;
}

export type OemOdmContentByLocale = Record<Locale, OemOdmSiteContent>;
