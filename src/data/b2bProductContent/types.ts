// B2B 产品内容统一类型定义（所有字段为模板渲染所需的结构化数据）

export interface ProductFobRange {
  min: number;
  max: number;
  currency: string;
  unit: string;
  basis: string;
  note?: string;
}

export interface OriginOption {
  code: 'CN' | 'ID' | 'BD';
  label: string;
  badge: string;
  bestFor: string;
  moq: string;
  sampling: string;
  production: string;
  tariffNote: string;
}

export interface CustomizationOption {
  title: string;
  description: string;
  options?: string[];
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface CartonInfo {
  unitsPerCarton: string;
  cartonSize: string;
  grossWeight: string;
  netWeight?: string;
  cartonsPer20GP?: string;
  note?: string;
}

export interface PilotFaq {
  question: string;
  answer: string;
}

export interface PilotQuickSpecs {
  moq?: string;
  fabric?: string;
  lining?: string;
  capacity?: string;
  size?: string;
  weight?: string;
  sampleTime?: string;
  leadTime?: string;
}

export interface PilotProductContent {
  sku: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords?: string;
  b2bDescription: string;
  /** null 表示自定义报价模式（Custom Quote per BOM） */
  fobRange: ProductFobRange | null;
  samplingLeadTime: string;
  moqChina: string;
  moqId: string;
  moqBd: string;
  originOptions: OriginOption[];
  customizationOptions: CustomizationOption[];
  b2bSpecs: ProductSpecRow[];
  cartonInfo: CartonInfo;
  compliance: string[];
  faqs: PilotFaq[];
  quickSpecs: PilotQuickSpecs;
}
