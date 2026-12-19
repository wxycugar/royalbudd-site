// Phase 1 - Step 3：B2B 产品详情页试点内容（仅 2 款）
// 所有新增字段均为可选（Optional），未配置内容的老产品继续走原有模板与兜底渲染。
// 试点产品：
//   1) ATSB26001 — 商务电脑背包（Business Backpacks）
//   2) BP26004  — 学生书包（School & Student Backpacks）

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
  fobRange: ProductFobRange;
  samplingLeadTime: string;
  moqChina: string;
  moqIdBd: string;
  originOptions: OriginOption[];
  customizationOptions: CustomizationOption[];
  b2bSpecs: ProductSpecRow[];
  cartonInfo: CartonInfo;
  compliance: string[];
  faqs: PilotFaq[];
  quickSpecs: PilotQuickSpecs;
}

export const PILOT_PRODUCT_CONTENT: PilotProductContent[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 试点 1：商务电脑背包 ATSB26001
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'ATSB26001',
    slug: 'business-mens-laptop',
    title: 'ATSB26001 Anti-Theft Business Laptop Backpack 15" — Water-Resistant Polyester',
    metaTitle: 'ATSB26001 Anti-Theft Business Laptop Backpack 15" | Royalbudd',
    metaDescription:
      'ATSB26001 anti-theft business laptop backpack: 15" padded sleeve, water-resistant polyester, USB port and reflective strips. 7-day OEM sample; FOB $7.80–$11.50.',
    metaKeywords:
      'anti-theft business backpack OEM, 15 inch laptop backpack manufacturer, custom business backpack, USB charging backpack factory, reflective laptop backpack',
    b2bDescription:
      'A commuter-ready anti-theft business backpack built for corporate gifting, business retail lines and daily office carry. A padded 15-inch laptop bay, reflective trim and side-mounted USB charging pass-through come standard, while logo, zipper puller and lining details are customized through our Jiangmen R&D hub.',
    fobRange: {
      min: 7.8,
      max: 11.5,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard build at 300–1,000 pcs. Final quotation follows the approved BOM, logo method, packaging and order quantity.',
    },
    samplingLeadTime: '7 Days',
    moqChina: '300–500 pcs',
    moqIdBd: '3,000+ pcs',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen R&D Hub',
        badge: 'Fast-Track Prototyping',
        bestFor:
          'Pilot runs, multi-color launches and rapid sample iterations with logo or hardware changes. Ideal when you need 300–500 pcs quickly before committing to a volume base.',
        moq: '300–500 pcs',
        sampling: '7 days (Jiangmen R&D)',
        production: '25–30 days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates. Choose Jiangmen when speed, small-lot flexibility and engineering iteration outweigh tariff engineering.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Base',
        badge: 'US 301 Tariff Strategy',
        bestFor:
          'US-bound volume programs. Producing this style in Indonesia keeps it outside the additional 25% US Section 301 surcharge, protecting landed margin on large retail and corporate orders.',
        moq: '3,000+ pcs',
        sampling: '7 days (Jiangmen sample)',
        production: '25–30 days',
        tariffNote:
          'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge. Confirm HS code and current duty treatment with your customs broker.',
      },
      {
        code: 'BD',
        label: 'Bangladesh · Dhaka & Sylhet Bases',
        badge: 'EU / UK 0% Duty (EBA)',
        bestFor:
          'EU and UK-bound volume programs. Bangladesh production enters the EU and UK duty-free under EBA, removing roughly 9% standard duty from the landed cost of large business lines.',
        moq: '3,000+ pcs',
        sampling: '7 days (Jiangmen sample)',
        production: '25–30 days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under the applicable rules of origin. Documentation is prepared per shipment.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Metal plate, silkscreen, embroidery or rubber patch — positioned on the front panel, top tab or shoulder strap and confirmed on a virtual proof before sampling.',
        options: ['Metal plate', 'Silkscreen', 'Embroidery', 'Rubber patch'],
      },
      {
        title: 'Custom Zipper Pulls',
        description:
          'Branded molded pullers, metal tags or woven cord pulls with YKK or SBS zipper chains specified to your target market and price point.',
        options: ['Branded puller', 'YKK zipper', 'SBS zipper'],
      },
      {
        title: 'Custom Lining',
        description:
          '210D polyester, ripstop or recycled RPET lining with optional repeat-print logo pattern, contrast piping and personalized care-label set.',
        options: ['210D polyester', 'RPET lining', 'Printed brand lining'],
      },
      {
        title: 'GRS RPET Fabric Switch',
        description:
          'Swap the standard water-resistant polyester shell for GRS-certified recycled RPET with matching hand-feel, coating and color standards.',
        options: ['GRS RPET 600D', 'GRS RPET 1680D'],
      },
      {
        title: 'Virtual Sampling Confirmation',
        description:
          'Tech pack review, 3D virtual mock-up and artwork placement sign-off, followed by a 7-day physical sample from Jiangmen before bulk cutting.',
        options: ['3D mock-up', 'Artwork proof', 'PPS approval'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'ATSB26001' },
      {
        label: 'Shell Fabric',
        value: '600D water-resistant polyester with PU backing; 1680D ballistic nylon upgrade optional',
      },
      {
        label: 'Lining',
        value: '210D polyester (recycled RPET or printed brand lining optional)',
      },
      { label: 'Zippers', value: 'YKK or SBS — #8 main compartment, #5 front and side pockets' },
      {
        label: 'Water Resistance',
        value: 'Water-repellent finish with PU backing; hydrostatic head tested to 1,500 mm (lab report available)',
      },
      {
        label: 'Laptop Compartment',
        value: 'Padded sleeve with EVA foam base, fits up to 15" laptop; tablet slip pocket inside',
      },
      {
        label: 'Key Features',
        value: 'Anti-theft rear pocket, reflective strips, side-mounted USB charging pass-through, padded back panel and luggage strap',
      },
      { label: 'Capacity', value: '22 L' },
      { label: 'Dimensions & Weight', value: '30 × 13 × 45 cm; 0.88 kg net (standard build)' },
      {
        label: 'Compliance & Testing',
        value: 'REACH-compliant materials, GRS-certified RPET option; CPSIA and EN71 testing available for US/EU gift and youth programs; BSCI, SEDEX and ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: 'China: 300–500 pcs, 7-day sample; Indonesia / Bangladesh: 3,000+ pcs, 25–30 days after PPS',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 pcs / carton',
      cartonSize: '58 × 42 × 48 cm (placeholder — confirmed after PPS)',
      grossWeight: '18.5 kg (est.)',
      netWeight: '17.6 kg (est.)',
      cartonsPer20GP: '≈ 430 cartons (est.)',
      note: 'Carton count, box dimensions and weights are quotation placeholders. Final packing data is locked after the pre-production sample and packaging approval.',
    },
    compliance: [
      'REACH (EU)',
      'GRS-certified RPET option',
      'CPSIA / EN71 testing on request',
      'BSCI & ISO 9001:2015 audited factory',
    ],
    faqs: [
      {
        question: 'Can you apply our logo to this anti-theft business backpack?',
        answer:
          'Yes. We support metal plate, silkscreen, embroidery and rubber patch applications. Artwork placement is confirmed on a virtual mock-up before a physical sample is made in Jiangmen in 7 days.',
      },
      {
        question: 'How does the dual-base MOQ work for this style?',
        answer:
          'China small-lot production starts at 300–500 pcs for pilot or multi-color orders. For US-bound volume we produce 3,000+ pcs in Indonesia to avoid the 25% Section 301 surcharge; for EU/UK volume we produce 3,000+ pcs in Bangladesh with 0% duty under EBA.',
      },
      {
        question: 'What is included in the FOB reference price?',
        answer:
          'The reference range of $7.80–$11.50 per pc covers the standard build with padded 15-inch laptop sleeve, anti-theft rear pocket, reflective strips and USB pass-through. Final pricing depends on shell fabric, zipper brand, lining, logo method, packaging and order quantity.',
      },
      {
        question: 'Which compliance documents are available for this backpack?',
        answer:
          'Materials are REACH-compliant, GRS-certified RPET is available as an option, and CPSIA or EN71 testing can be arranged for US/EU gift and youth programs. Our factories hold BSCI, SEDEX and ISO 9001:2015 audits, and test reports are issued to the order specification.',
      },
    ],
    quickSpecs: {
      moq: '300–500 pcs (China)',
      fabric: '600D water-resistant polyester',
      lining: '210D Polyester',
      capacity: '22 L',
      size: '30 × 13 × 45 cm',
      weight: '0.88 kg',
      sampleTime: '7 days',
      leadTime: '25–30 days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 试点 2：学生书包 BP26004
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BP26004',
    slug: 'minimalist-unisex-usb',
    title: 'BP26004 USB-Charging Student School Backpack 15.6" — Water-Resistant Nylon',
    metaTitle: 'BP26004 USB-Charging Student School Backpack 15.6" | Royalbudd',
    metaDescription:
      'BP26004 USB-charging school backpack: 15.6" laptop sleeve, water-resistant nylon, reflective option, CPSIA/REACH/EN71-ready. 7-day OEM sample.',
    metaKeywords:
      'school backpack OEM manufacturer, student backpack supplier, USB charging school bag, CPSIA EN71 school backpack, custom student backpack China',
    b2bDescription:
      'A lightweight student backpack built for back-to-school programs, campus retail and promotional collections. It combines a padded 15.6-inch laptop sleeve, USB charging pass-through, multi-compartment organizer and optional reflective detailing, with ergonomic back-panel upgrades available for school-age briefs.',
    fobRange: {
      min: 5.6,
      max: 8.4,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard build at 300–1,000 pcs. Final quotation follows approved fabric, logo method, compliance testing and packaging.',
    },
    samplingLeadTime: '7 Days',
    moqChina: '300–500 pcs',
    moqIdBd: '3,000+ pcs',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen R&D Hub',
        badge: 'Fast-Track Prototyping',
        bestFor:
          'Pilot runs, grade-level color assortments and logo development for school tenders, with 300–500 pcs produced quickly from Jiangmen.',
        moq: '300–500 pcs',
        sampling: '7 days (Jiangmen R&D)',
        production: '25–30 days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates. Choose Jiangmen for speed, small-lot flexibility and pre-production compliance testing.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Base',
        badge: 'US 301 Tariff Strategy',
        bestFor:
          'US-bound back-to-school and campus retail volume. Indonesia production avoids the additional 25% US Section 301 surcharge on large orders.',
        moq: '3,000+ pcs',
        sampling: '7 days (Jiangmen sample)',
        production: '25–30 days',
        tariffNote:
          'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge. Confirm HS code and current duty treatment with your customs broker.',
      },
      {
        code: 'BD',
        label: 'Bangladesh · Dhaka & Sylhet Bases',
        badge: 'EU / UK 0% Duty (EBA)',
        bestFor:
          'EU/UK school retail, uniform programs and tenders. Bangladesh production enters the EU and UK duty-free under EBA.',
        moq: '3,000+ pcs',
        sampling: '7 days (Jiangmen sample)',
        production: '25–30 days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under the applicable rules of origin. Documentation is prepared per shipment.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Metal plate, silkscreen, embroidery or rubber patch, placed on the front panel, side tab or pull loop and approved on a virtual proof.',
        options: ['Metal plate', 'Silkscreen', 'Embroidery', 'Rubber patch'],
      },
      {
        title: 'Custom Zipper Pulls',
        description:
          'Branded molded pullers or woven cord pulls with YKK or SBS zipper chains selected for your market and target price.',
        options: ['Branded puller', 'YKK zipper', 'SBS zipper'],
      },
      {
        title: 'Custom Lining',
        description:
          '210D polyester or recycled RPET lining; add a printed name-tag panel or subject organizer print for school programs.',
        options: ['210D polyester', 'RPET lining', 'Name-tag panel'],
      },
      {
        title: 'GRS RPET Fabric Switch',
        description:
          'Switch the standard water-resistant nylon shell and lining to GRS-certified recycled RPET using the same pattern and trim.',
        options: ['GRS RPET shell', 'GRS RPET lining'],
      },
      {
        title: 'Virtual Sampling Confirmation',
        description:
          'Tech pack review, 3D mock-up and artwork placement sign-off, followed by a 7-day physical sample from Jiangmen before bulk cutting.',
        options: ['3D mock-up', 'Artwork proof', 'PPS approval'],
      },
      {
        title: 'Student Safety & Ergonomics',
        description:
          'Reflective strips, padded air-mesh back panel, S-curve shoulder straps and chest-strap option to match school safety briefs.',
        options: ['Reflective strips', 'Air-mesh back panel', 'Chest strap'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'BP26004' },
      {
        label: 'Shell Fabric',
        value: 'Water-resistant nylon with PU coating; GRS-certified RPET option',
      },
      {
        label: 'Lining',
        value: '210D polyester (recycled RPET or printed school lining optional)',
      },
      { label: 'Zippers', value: 'SBS standard; YKK upgrade optional' },
      {
        label: 'Water Resistance',
        value: 'Water-repellent finish for light rain; spray test grade 3–4, hydrostatic head report available on request',
      },
      {
        label: 'Laptop Compartment',
        value: 'Padded internal sleeve fits up to 15.6" laptop; tablet slip pocket inside',
      },
      {
        label: 'Ergonomics & Safety',
        value: 'Padded back panel and S-curve shoulder straps; reflective strips and chest strap available for school safety briefs',
      },
      {
        label: 'USB & Organization',
        value: 'Side-mounted USB charging pass-through (power bank not included), multi-compartment organizer and side bottle pockets',
      },
      { label: 'Capacity', value: '20 L' },
      { label: 'Dimensions & Weight', value: '29 × 13 × 43 cm; 0.62 kg net (standard build)' },
      {
        label: 'Compliance & Testing',
        value: 'CPSIA (US), REACH (EU) and EN71-ready materials; GRS-certified RPET option; BSCI, SEDEX and ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: 'China: 300–500 pcs, 7-day sample; Indonesia / Bangladesh: 3,000+ pcs, 25–30 days after PPS',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 pcs / carton',
      cartonSize: '52 × 38 × 45 cm (placeholder — confirmed after PPS)',
      grossWeight: '14.5 kg (est.)',
      netWeight: '13.8 kg (est.)',
      cartonsPer20GP: '≈ 560 cartons (est.)',
      note: 'Carton count, box dimensions and weights are quotation placeholders. Final packing data is locked after the pre-production sample and packaging approval.',
    },
    compliance: [
      'CPSIA (US)',
      'REACH (EU)',
      'EN71-ready materials',
      'GRS-certified RPET option',
      'BSCI & ISO 9001:2015 audited factory',
    ],
    faqs: [
      {
        question: 'Are your school backpacks compliant with CPSIA, REACH and EN71?',
        answer:
          'Yes. This student backpack is developed to meet CPSIA (US), REACH (EU) and EN71 safety requirements, and third-party testing plus compliance documentation can be arranged for your destination market as specified in the purchase order.',
      },
      {
        question: 'Can you produce this style with GRS-certified recycled fabric?',
        answer:
          'Yes. The shell and lining can be switched to GRS-certified RPET using the same pattern and trim. The GRS transaction certificate is issued to the scope of your order.',
      },
      {
        question: 'What is the MOQ and how does dual-base production work?',
        answer:
          'China production starts at 300–500 pcs with a 7-day sample from Jiangmen. For volume, Indonesia and Bangladesh produce 3,000+ pcs in 25–30 days after PPS approval: Indonesia avoids the 25% US Section 301 surcharge, while Bangladesh enjoys 0% EU/UK duty under EBA.',
      },
      {
        question: 'What is included in the FOB reference price?',
        answer:
          'The $5.60–$8.40 per pc reference covers the standard build with 15.6-inch padded laptop sleeve, USB charging pass-through, 210D polyester lining and multi-compartment organizer. Logo method, zipper brand, reflective detail, compliance testing, packaging and order volume affect the final quotation.',
      },
    ],
    quickSpecs: {
      moq: '300–500 pcs (China)',
      fabric: 'Water-resistant nylon',
      lining: '210D Polyester',
      capacity: '20 L',
      size: '29 × 13 × 43 cm',
      weight: '0.62 kg',
      sampleTime: '7 days',
      leadTime: '25–30 days',
    },
  },
];
