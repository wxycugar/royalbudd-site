// B 组：School & Student Backpacks（学生书包）B2B 内容
// 当前包含 1 款试点产品 BP26004；其余 4 款将在 B 组批次改造时追加
import type { PilotProductContent } from './types';

export const schoolProductContent: PilotProductContent[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 试点：学生书包 BP26004
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BP26004',
    slug: 'minimalist-unisex-usb',
    title: 'BP26004 USB-Charging Student School Backpack 15.6" — Water-Resistant Nylon',
    metaTitle: 'BP26004 USB-Charging Student School Backpack 15.6" | Royalbudd',
    metaDescription:
      'BP26004 USB-charging school backpack: 15.6" laptop sleeve, water-resistant nylon, reflective option, CPSIA/REACH/EN71-ready. OEM sample in 7–15 working days.',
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
      note: 'Reference range for the standard build at 200–1,000 pcs. Final quotation follows approved fabric, logo method, compliance testing and packaging.',
    },
    samplingLeadTime: '7–15 working days',
    moqChina: '200 pcs',
    moqId: '500 pcs',
    moqBd: '3,000+ pcs',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen Original R&D & Agile Sampling Hub',
        badge: 'Original R&D & Agile Sampling',
        bestFor:
          'Pilot runs, grade-level color assortments and logo development for school tenders, with 200 pcs produced quickly from Jiangmen.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates. Choose Jiangmen for speed, small-lot flexibility and pre-production compliance testing.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US-bound back-to-school and campus retail volume. Indonesia production avoids the additional 25% US Section 301 surcharge on large orders.',
        moq: '500 pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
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
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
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
          'Tech pack review, 3D mock-up and artwork placement sign-off, followed by a physical sample in 7–15 working days from Jiangmen before bulk cutting.',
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
        value: 'China: 200 pcs, sample in 7–15 working days; Indonesia: 500 pcs, production in 30–55 working days after sample approval and deposit; Bangladesh: 3,000+ pcs, production in 30–55 working days after sample approval and deposit',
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
          'China production starts at 200 pcs per style with samples in 7–15 working days from Jiangmen. For volume, Indonesia produces from 500 pcs per style and Bangladesh from 3,000+ pcs per style in 30–55 working days after sample approval and deposit: Indonesia avoids the 25% US Section 301 surcharge, while Bangladesh enjoys 0% EU/UK duty under EBA.',
      },
      {
        question: 'What does the FOB reference cover for BP26004?',
        answer:
          'The $5.60–$8.40 per pc reference covers the standard build with 15.6-inch padded laptop sleeve, USB charging pass-through, 210D polyester lining and multi-compartment organizer. Logo method, zipper brand, reflective detail, compliance testing, packaging and order volume affect the final quotation.',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'Water-resistant nylon',
      lining: '210D Polyester',
      capacity: '20 L',
      size: '29 × 13 × 43 cm',
      weight: '0.62 kg',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BB26003 — Casual Women's Multi-pocket School Backpack (Oxford Cloth)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BB26003',
    slug: 'casual-womens-multi-pocket',
    title: "BB26003 Casual Women's Multi-Pocket School Backpack 15\" Laptop — Oxford Cloth & PU Trim",
    metaTitle: "BB26003 Women's School Backpack 15\" OEM | Royalbudd",
    metaDescription:
      "BB26003 women's school backpack in Oxford cloth with PU accents, fits 15\" laptops, padded breathable back panel. OEM sample in 7–15 working days; FOB $6.80–$9.60.",
    metaKeywords:
      'women school backpack OEM, Oxford cloth backpack manufacturer, 15 inch laptop backpack private label, back to school backpack supplier, PU trim school bag custom logo',
    b2bDescription:
      "A campus-ready women's multi-pocket backpack combining Oxford cloth with PU leather accents, sized for daily essentials and laptops up to 15 inches. The padded breathable back panel, front zippered pocket and contrast-trimmed side pockets give back-to-school and campus retail buyers a practical private-label style; CPSIA, REACH and EN71 testing can be arranged for US and EU programs.",
    fobRange: {
      min: 6.8,
      max: 9.6,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard Oxford/PU build at 200–1,000 pcs; final quote follows confirmed shell fiber, PU trim ratio, padding, logo method and packaging.',
    },
    samplingLeadTime: '7–15 working days',
    moqChina: '200 pcs',
    moqId: '500 pcs',
    moqBd: '3,000+ pcs',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen Original R&D & Agile Sampling Hub',
        badge: 'Original R&D & Agile Sampling',
        bestFor:
          'Back-to-school pilot programs and color/logo trials for this women\\\'s Oxford backpack, with 200 pcs produced quickly in Jiangmen before peak season.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen fits small school-trial orders and late color changes.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US back-to-school and campus retail programs scaling this 15-inch school backpack to 500 pcs while avoiding the extra 25% US Section 301 surcharge.',
        moq: '500 pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge; confirm HS code and duty treatment with your broker.',
      },
      {
        code: 'BD',
        label: 'Bangladesh · Dhaka & Sylhet Bases',
        badge: 'EU / UK 0% Duty (EBA)',
        bestFor:
          'EU/UK back-to-school retail and uniform programs ordering 3,000+ pcs of this student backpack with 0% duty under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; compliance documents and shipping paperwork are prepared per order.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Embroidery, woven label or rubber patch on the Oxford front panel or PU accent; placement is checked on a virtual mock-up before sampling.',
        options: ['Embroidery', 'Woven label', 'Rubber patch'],
      },
      {
        title: 'Oxford & PU Trim Palette',
        description:
          'The legacy reference is off-white with orange and brown detailing, while current swatches are beige, blue and black — match any school palette from Oxford and PU swatch cards.',
        options: ['Oxford body color', 'PU trim color', 'Contrast stitching'],
      },
      {
        title: 'School Safety & Back Padding',
        description:
          'Padded breathable back panel is standard; upgrade with air-mesh padding, reflective strips or a chest strap for back-to-school safety briefs.',
        options: ['Air-mesh back panel', 'Reflective strips', 'Chest strap'],
      },
      {
        title: 'Laptop Sleeve & Organization',
        description:
          'Tune the 15-inch laptop compartment, front zipper pocket and side pockets; add a name-tag panel or bottle-pocket depth for school programs.',
        options: ['15" laptop sleeve', 'Name-tag panel', 'Pocket layout'],
      },
      {
        title: 'Compliance & RPET Option',
        description:
          'Arrange CPSIA, REACH and EN71 testing per destination market, and switch the polyester lining to GRS-certified RPET without changing the pattern.',
        options: ['CPSIA testing', 'REACH testing', 'EN71 testing', 'GRS RPET lining'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'BB26003' },
      {
        label: 'Shell Material',
        value: 'Oxford cloth with PU leather accents per description (material field reads Polyester — confirm exact fiber at PPS)',
      },
      { label: 'Lining', value: 'Polyester' },
      {
        label: 'Size & Laptop Fit',
        value: 'Medium capacity; suitable for daily essentials and laptops up to 15 inches (exact dimensions not stated in source — confirmed on PPS)',
      },
      { label: 'Pockets', value: 'Front zippered pocket, side pockets with contrast trim' },
      { label: 'Back Panel', value: 'Padded breathable back panel' },
      { label: 'Hardware', value: 'Silver-tone zippers with pull tabs' },
      {
        label: 'Colors',
        value: 'Beige, Blue, Black current swatches; legacy copy cites off-white with orange and brown detailing — custom colors available',
      },
      { label: 'Weight', value: 'TBC — not stated in source; confirmed on PPS sample' },
      {
        label: 'Compliance & Testing',
        value: 'CPSIA (US), REACH (EU) and EN71 testing available per order; GRS-certified RPET lining option; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: '200 pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; estimates are available with the quotation.',
    },
    compliance: [
      'CPSIA (US) testing available',
      'REACH (EU) testing available',
      'EN71 testing available',
      'GRS-certified RPET lining option',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'Is the BB26003 suitable for school and campus programs?',
        answer:
          'Yes. The medium-capacity layout fits daily essentials and up to 15-inch laptops, with a padded breathable back panel plus front and side pockets for bottles and stationery. We can add name-tag panels and reflective trim for school tenders.',
      },
      {
        question: 'Is the BB26003 made of Oxford cloth or polyester?',
        answer:
          'The source description specifies Oxford cloth with PU leather accents, while the material field reads polyester. We confirm the exact shell fiber and PU trim ratio with a swatch card at PPS.',
      },
      {
        question: 'Can the BB26003 be tested to CPSIA, REACH and EN71?',
        answer:
          'Yes. We arrange CPSIA (US), REACH (EU) and EN71 testing through accredited labs for school-age products and issue reports to the order specification. GRS-certified RPET lining is available as an option.',
      },
      {
        question: 'What is the MOQ for back-to-school orders of BB26003?',
        answer:
          'MOQ is 200 pcs per style in Jiangmen, China, with samples in 7–15 working days after sample fee and artwork confirmation. For back-to-school volumes, Indonesia starts at 500 pcs per style without the 25% US Section 301 surcharge, while Bangladesh starts at 3,000+ pcs per style with 0% EU/UK duty under EBA. Reference FOB is $6.80–$9.60 per pc.',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'Oxford cloth + PU accents',
      lining: 'Polyester',
      capacity: 'Fits 15" laptop',
      size: 'Medium (TBC upon PPS)',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BB26002 — Minimalist Unisex Roll-Top Student Backpack
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BB26002',
    slug: 'minimalist-unisex-backpack',
    title: 'BB26002 Minimalist Roll-Top Student Backpack — High-Density Polyester',
    metaTitle: 'BB26002 Minimalist Roll-Top Student Backpack | Royalbudd',
    metaDescription:
      'BB26002 minimalist roll-top student backpack in high-density polyester with black mesh lining. No external pockets. OEM sample in 7–15 working days; FOB $5.90–$8.20.',
    metaKeywords:
      'minimalist roll top backpack OEM, student backpack manufacturer, no external pockets backpack private label, high density polyester school bag, roll top campus backpack supplier',
    b2bDescription:
      'A no-frills roll-top student backpack in high-density polyester with a black breathable mesh interior and a clean, external-pocket-free silhouette. The roll-top closure keeps books and daily campus gear secure while giving school and lifestyle labels an uncluttered canvas for bold logo printing or woven labels; safety and compliance upgrades are available for back-to-school programs.',
    fobRange: {
      min: 5.9,
      max: 8.2,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard minimalist roll-top build at 200–1,000 pcs; final quote follows fabric grade, lining, logo method and packaging.',
    },
    samplingLeadTime: '7–15 working days',
    moqChina: '200 pcs',
    moqId: '500 pcs',
    moqBd: '3,000+ pcs',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen Original R&D & Agile Sampling Hub',
        badge: 'Original R&D & Agile Sampling',
        bestFor:
          'Cut-and-sew roll-top school backpack pilots where logo placement, roll-top height and lining need fast samples in 200 pc launch runs.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits private-label roll-top development with quick revisions.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US back-to-school and campus retail programs ordering 500 pcs of this roll-top student backpack without the extra 25% US Section 301 surcharge.',
        moq: '500 pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge; confirm HS code and duty treatment with your broker.',
      },
      {
        code: 'BD',
        label: 'Bangladesh · Dhaka & Sylhet Bases',
        badge: 'EU / UK 0% Duty (EBA)',
        bestFor:
          'EU/UK school retail and back-to-school tenders ordering 3,000+ pcs of this minimalist roll-top with duty-free entry under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; shipment documents and compliance files are prepared per order.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Logo printing, woven label or debossed patch on the clean front panel; the uncluttered face is ideal for bold typographic or full-width branding.',
        options: ['Logo printing', 'Woven label', 'Debossed patch'],
      },
      {
        title: 'Roll-Top Silhouette',
        description:
          'Keep the minimalist no-external-pocket design and roll-top closure, or adjust roll-top height and closure strap from your tech pack.',
        options: ['Roll-top height', 'Closure strap', 'Minimalist silhouette'],
      },
      {
        title: 'Mesh Interior & Lining',
        description:
          'Black breathable mesh interior is standard; customize lining color, add a padded laptop sleeve or name-tag panel for school programs.',
        options: ['Black mesh lining', 'Laptop sleeve', 'Name-tag panel'],
      },
      {
        title: 'Fabric & RPET Switch',
        description:
          'Keep high-density polyester or switch shell or mesh lining to GRS-certified RPET; custom colors are available beyond the current gray swatch.',
        options: ['High-density polyester', 'GRS RPET shell', 'GRS RPET lining'],
      },
      {
        title: 'School Safety Add-ons',
        description:
          'Add reflective strips, padded air-mesh back panel or chest strap for back-to-school briefs, with CPSIA, REACH and EN71 testing arranged as required.',
        options: ['Reflective strips', 'Air-mesh back panel', 'Chest strap'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'BB26002' },
      {
        label: 'Shell Material',
        value: 'High-density polyester with durable finish (fabric field blank in source; body copy specifies high-density polyester)',
      },
      {
        label: 'Interior / Lining',
        value: 'Black mesh lining for breathability and structure (lining field blank in source)',
      },
      { label: 'Design', value: 'Minimalist roll-top silhouette with no external pockets' },
      {
        label: 'Dimensions & Weight',
        value: 'TBC — not stated in source data; measured and confirmed on PPS sample',
      },
      {
        label: 'Colors',
        value: 'Gray current swatch; legacy copy cites solid black with other shades available on request',
      },
      {
        label: 'Hardware & Zipper',
        value: 'Not specified in source — confirmed on PPS; YKK / SBS options quoted on request',
      },
      {
        label: 'Compliance & Testing',
        value: 'CPSIA (US), REACH (EU) and EN71 testing available per order; GRS-certified RPET option; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: '200 pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; estimates can be supplied on request.',
    },
    compliance: [
      'CPSIA (US) testing available',
      'REACH (EU) testing available',
      'EN71 testing available',
      'GRS-certified RPET option',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'Does the BB26002 have exterior pockets?',
        answer:
          'No — the source design deliberately uses a minimalist silhouette with no external pockets, keeping the front panel clean for logo printing, a woven label or a debossed patch. Interior mesh organization is included for breathability and structure.',
      },
      {
        question: 'Is the BB26002 appropriate for school programs?',
        answer:
          'Yes. Its roll-top closure and high-density polyester shell suit books, folders and daily campus gear. We can add a padded laptop sleeve, name-tag panel, reflective strips and air-mesh back padding for school-age briefs.',
      },
      {
        question: 'What color options are available for BB26002?',
        answer:
          'The current swatch is gray, while legacy copy describes solid black with other shades available on request. We match your final color from fabric swatches and lock it at PPS.',
      },
      {
        question: 'What compliance and MOQ terms apply to this roll-top student backpack?',
        answer:
          'MOQ is 200 pcs per style in Jiangmen, China, with samples in 7–15 working days after sample fee and artwork confirmation. CPSIA, REACH and EN71 testing can be arranged for US/EU school orders; Indonesia starts at 500 pcs (US Section 301-exempt) and Bangladesh at 3,000+ pcs (0% EU/UK duty under EBA). Reference FOB is $5.90–$8.20 per pc.',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'High-density polyester',
      lining: 'Black mesh lining',
      capacity: 'TBC upon PPS',
      size: 'TBC upon PPS',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BP26006 — Minimalist Women's Roll-Top School Backpack
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BP26006',
    slug: 'minimalist-womens-roll-top',
    title: "BP26006 Minimalist Women's Roll-Top School Backpack 45×30×15 cm — Water-Resistant Polyester",
    metaTitle: "BP26006 Roll-Top School Backpack 45×30×15 cm | Royalbudd",
    metaDescription:
      "BP26006 women's roll-top school backpack, approx. 45×30×15 cm, water-resistant polyester, side zip pockets. OEM sample in 7–15 working days; FOB $6.40–$9.20.",
    metaKeywords:
      'women roll top school backpack OEM, minimalist student backpack manufacturer, water resistant polyester backpack private label, side zip pockets backpack supplier, roll top campus bag custom',
    b2bDescription:
      "A women's roll-top student backpack in water-resistant high-density polyester, built lightweight with an adjustable roll-top closure strap, dual side zippered pockets and padded shoulder straps. At approximately 45 × 30 × 15 cm, it offers back-to-school and campus retail buyers a roomy yet light silhouette that can be customized with GRS RPET, lining and school-safety trim.",
    fobRange: {
      min: 6.4,
      max: 9.2,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard water-resistant polyester build at 200–1,000 pcs; final quote follows fabric grade, lining, padding, logo method and packaging.',
    },
    samplingLeadTime: '7–15 working days',
    moqChina: '200 pcs',
    moqId: '500 pcs',
    moqBd: '3,000+ pcs',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen Original R&D & Agile Sampling Hub',
        badge: 'Original R&D & Agile Sampling',
        bestFor:
          'Women\\\'s roll-top school programs needing fast sewing samples, thread-color changes and padding adjustments in 200 pc trial runs.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits fast small-lot roll-top launches and color trials.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US back-to-school and campus retail programs scaling this women\\\'s roll-top backpack to 500 pcs without the extra 25% US Section 301 surcharge.',
        moq: '500 pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge; confirm HS code and duty with your customs broker.',
      },
      {
        code: 'BD',
        label: 'Bangladesh · Dhaka & Sylhet Bases',
        badge: 'EU / UK 0% Duty (EBA)',
        bestFor:
          'EU/UK school retail and back-to-school buyers ordering 3,000+ pcs of this student roll-top with 0% duty under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; compliance and shipping documents are prepared per order.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Logo printing, woven label or rubber patch on the roll-top panel; thread color can be matched to the lining or trim for a tonal school look.',
        options: ['Logo printing', 'Woven label', 'Rubber patch'],
      },
      {
        title: 'Roll-Top & Side Pockets',
        description:
          'Adjustable roll-top closure strap and dual side zippered pockets are standard; tune pocket placement and zipper color for your range.',
        options: ['Roll-top strap', 'Dual side zippers', 'Zipper color'],
      },
      {
        title: 'Water-Resistant Fabric & RPET',
        description:
          'Keep high-density water-resistant polyester or switch to GRS-certified RPET without changing the pattern; custom colors from apricot, pink, blue and black swatches.',
        options: ['High-density polyester', 'GRS RPET shell', 'GRS RPET lining'],
      },
      {
        title: 'Lining & Student Padding',
        description:
          '210D polyester lining is standard; re-spec lining color and add a padded laptop sleeve, air-mesh back panel or padded straps for student briefs.',
        options: ['210D polyester lining', 'Laptop sleeve', 'Air-mesh back panel'],
      },
      {
        title: 'Safety & Compliance Testing',
        description:
          'Add reflective strips and name-tag panels for school tenders; CPSIA, REACH and EN71 testing is arranged per destination market.',
        options: ['Reflective strips', 'Name-tag panel', 'CPSIA / REACH / EN71 testing'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'BP26006' },
      { label: 'Shell Material', value: 'High-density polyester with water-resistant finish' },
      { label: 'Lining', value: '210D polyester' },
      {
        label: 'Dimensions',
        value: 'Approx. 45 × 30 × 15 cm (estimated in source data — final measurements confirmed on PPS)',
      },
      {
        label: 'Weight',
        value: 'Lightweight construction (exact weight not stated in source — confirmed on PPS sample)',
      },
      { label: 'Closure & Pockets', value: 'Roll-top closure with adjustable strap, dual side zippered pockets' },
      { label: 'Straps', value: 'Padded shoulder straps' },
      {
        label: 'Colors',
        value: 'Apricot, Pink, Blue, Black current swatches; legacy copy cites rose pink with custom colors available',
      },
      {
        label: 'Hardware & Zipper',
        value: 'Not specified in source — YKK / SBS options quoted on request; confirmed on PPS',
      },
      {
        label: 'Compliance & Testing',
        value: 'CPSIA (US), REACH (EU) and EN71 testing available per order; GRS-certified RPET option; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: '200 pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; estimates are available with the quotation.',
    },
    compliance: [
      'CPSIA (US) testing available',
      'REACH (EU) testing available',
      'EN71 testing available',
      'GRS-certified RPET option',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'How large is the BP26006 roll-top backpack?',
        answer:
          'The source lists approximately 45 × 30 × 15 cm, marked as estimated from visual scale. We measure the final sample and confirm dimensions and seam allowances on the PPS.',
      },
      {
        question: 'Can the BP26006 be used for school and campus ranges?',
        answer:
          'Yes; the roomy roll-top body holds books, folders and daily essentials. For school programs we can add a padded laptop sleeve, reflective strips, a name-tag panel and air-mesh back padding.',
      },
      {
        question: 'Does the BP26006 have a water-resistant material?',
        answer:
          'It uses high-density polyester with a water-resistant finish and a 210D polyester lining. For sustainable ranges, the shell or lining can switch to GRS-certified RPET and be confirmed with a fabric swatch at PPS.',
      },
      {
        question: 'What are the MOQ and compliance options for this roll-top backpack?',
        answer:
          'MOQ is 200 pcs per style, with samples in 7–15 working days from Jiangmen after sample fee and artwork confirmation. CPSIA, REACH and EN71 testing can be arranged for US/EU school orders; Indonesia starts at 500 pcs (US Section 301-exempt) and Bangladesh at 3,000+ pcs (0% EU/UK duty under EBA). Reference FOB is $6.40–$9.20 per pc.',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'High-density water-resistant polyester',
      lining: '210D Polyester',
      capacity: 'TBC upon PPS',
      size: '45 × 30 × 15 cm (est.)',
      weight: 'Lightweight (TBC upon PPS)',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BP26001 — Women's Multi-Pocket School Backpack
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BP26001',
    slug: 'minimalist-womens-multi-pocket',
    title: "BP26001 Women's Multi-Pocket School Backpack 18×12×7\" — Water-Resistant Polyester",
    metaTitle: "BP26001 Women's Multi-Pocket School Backpack | Royalbudd",
    metaDescription:
      "BP26001 women's multi-pocket school backpack, approx. 18×12×7\", water-resistant polyester, front zip and mesh pockets. OEM sample in 7–15 working days; FOB $5.80–$8.60.",
    metaKeywords:
      'women multi pocket school backpack OEM, water resistant polyester backpack manufacturer, back to school backpack private label, mesh side pocket backpack supplier, student backpack custom logo',
    b2bDescription:
      "A women's multi-pocket student backpack in water-resistant high-density polyester, sized at approximately 18 × 12 × 7 inches with a front zippered compartment, side mesh pockets, triangular zipper pulls, padded shoulder straps and a top carry handle. Its practical pocket layout makes it a strong private-label candidate for back-to-school collections and campus retail programs.",
    fobRange: {
      min: 5.8,
      max: 8.6,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard water-resistant polyester build at 200–1,000 pcs; final quote follows fabric grade, lining, logo method and packaging.',
    },
    samplingLeadTime: '7–15 working days',
    moqChina: '200 pcs',
    moqId: '500 pcs',
    moqBd: '3,000+ pcs',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen Original R&D & Agile Sampling Hub',
        badge: 'Original R&D & Agile Sampling',
        bestFor:
          'Back-to-school pilot runs and color matching for this women\\\'s multi-pocket backpack, with 200 pcs produced quickly in Jiangmen.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits pocket-layout changes and smaller school trial orders.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US back-to-school and campus retail programs scaling this multi-pocket student backpack to 500 pcs while avoiding the 25% US Section 301 surcharge.',
        moq: '500 pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge; confirm HS code and duty with your customs broker.',
      },
      {
        code: 'BD',
        label: 'Bangladesh · Dhaka & Sylhet Bases',
        badge: 'EU / UK 0% Duty (EBA)',
        bestFor:
          'EU/UK school retail and tender programs ordering 3,000+ pcs of this student backpack with 0% duty under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; compliance and shipping documents are prepared per order.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Logo printing, woven label or patch on the front compartment; soft pink, apricot, cream, gray and black swatches can be matched to your school palette.',
        options: ['Logo printing', 'Woven label', 'Patch'],
      },
      {
        title: 'Multi-Pocket Layout',
        description:
          'Adjust front compartment depth and side mesh pocket height for bottles, stationery or lunch kits; pocket positions are approved on a 3D proof.',
        options: ['Front zip pocket', 'Side mesh pockets', 'Pocket dimensions'],
      },
      {
        title: 'Padded Carry & Safety',
        description:
          'Padded shoulder straps and top carry handle are standard; add an air-mesh back panel, reflective strips or chest strap for school safety briefs.',
        options: ['Padded straps', 'Air-mesh back panel', 'Reflective strips'],
      },
      {
        title: 'Fabric, Colorways & RPET',
        description:
          'High-density water-resistant polyester with custom colors; switch shell or lining to GRS-certified RPET for sustainable school programs.',
        options: ['High-density polyester', 'GRS RPET shell', 'GRS RPET lining'],
      },
      {
        title: 'Interior & Compliance',
        description:
          'Add a padded laptop/tablet sleeve and name-tag panel; CPSIA, REACH and EN71 testing can be arranged per destination market.',
        options: ['Laptop sleeve', 'Name-tag panel', 'CPSIA / REACH / EN71 testing'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'BP26001' },
      {
        label: 'Shell Material',
        value: 'High-density polyester with water-resistant finish (fabric field blank in source; body copy specifies high-density polyester)',
      },
      { label: 'Lining', value: 'TBC — not specified in source; confirmed at PPS' },
      {
        label: 'Dimensions',
        value: 'Approx. 18" H × 12" W × 7" D (≈ 45.7 × 30.5 × 17.8 cm) (source specification)',
      },
      { label: 'Pockets', value: 'Front zippered compartment, side mesh pockets' },
      { label: 'Carry Features', value: 'Triangular zipper pulls, padded shoulder straps, top carry handle' },
      { label: 'Weight', value: 'TBC — not stated in source; confirmed on PPS sample' },
      {
        label: 'Colors',
        value: 'Apricot, Gray, Cream, Black current swatches; legacy copy cites soft pink with custom colors available',
      },
      {
        label: 'Hardware & Zipper',
        value: 'Triangular zipper pulls per source; zipper brand not specified — options quoted on request',
      },
      {
        label: 'Compliance & Testing',
        value: 'CPSIA (US), REACH (EU) and EN71 testing available per order; GRS-certified RPET option; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: '200 pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; estimates are available on request.',
    },
    compliance: [
      'CPSIA (US) testing available',
      'REACH (EU) testing available',
      'EN71 testing available',
      'GRS-certified RPET option',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'What size is the BP26001 women\'s backpack?',
        answer:
          'The source lists approximately 18 inches high × 12 inches wide × 7 inches deep (about 45.7 × 30.5 × 17.8 cm). We verify final measurements and pocket tolerances on the PPS sample.',
      },
      {
        question: 'Which pockets and carry features does BP26001 include?',
        answer:
          'It has a front zippered compartment, side mesh pockets, triangular zipper pulls, padded shoulder straps and a top carry handle. The pocket layout is designed for water bottles, stationery and everyday essentials.',
      },
      {
        question: 'Can BP26001 be ordered with school-safety features?',
        answer:
          'Yes. For school and campus programs we can add reflective strips, a padded air-mesh back panel, chest strap and name-tag panel, and arrange CPSIA, REACH and EN71 testing for your destination market.',
      },
      {
        question: 'What is the MOQ and FOB reference for BP26001?',
        answer:
          'MOQ is 200 pcs per color/design, samples take 7–15 working days from Jiangmen, and bulk production is 30–55 working days after sample approval and deposit. Reference FOB is $5.80–$8.60 per pc; Indonesia starts at 500 pcs (US Section 301-exempt) and Bangladesh at 3,000+ pcs (0% EU/UK duty under EBA).',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'High-density water-resistant polyester',
      lining: 'TBC upon PPS',
      capacity: 'TBC upon PPS',
      size: '18 × 12 × 7" (approx.)',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },
];
