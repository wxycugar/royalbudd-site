// C 组：Everyday & Travel Backpacks（通用/旅行包）B2B 内容
// 本批改造：BP26005（轻量化通勤）、RB26008（登机拉杆背包）、RB26004（拉杆旅行行李袋）、RB26003（40L 旅行行李袋）、D26001（28L 健身行李袋）
// 规格均基于各 SKU 的 Sanity 原始数据提炼；原数据缺失的数值统一标记 TBC / Est. / 确认于 PPS
import type { PilotProductContent } from './types';

export const everydayProductContent: PilotProductContent[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // BP26005 — Professional Unisex Water-Resistant Commuter Backpack (25L)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BP26005',
    slug: 'professional-unisex-water-resistant',
    title: 'BP26005 Professional Unisex Water-Resistant Backpack 25L — PU-Coated Polyester',
    metaTitle: 'BP26005 Professional Water-Resistant Backpack 25L | Royalbudd',
    metaDescription:
      'BP26005 professional unisex commuter backpack, approx. 25L, PU-coated water-resistant polyester, padded back panel. OEM sample in 7–15 working days; FOB $6.60–$9.40.',
    metaKeywords:
      'water resistant commuter backpack OEM, 25L laptop backpack manufacturer, professional unisex backpack private label, PU coated polyester backpack supplier, lightweight commuter bag custom logo',
    b2bDescription:
      'A lightweight commuter backpack with roughly 25 liters of capacity for a laptop and daily essentials, built from water-resistant PU-coated polyester. A front zippered pocket, side storage compartments, padded back panel and silver-tone metal rivets and zippers make it a practical OEM base for everyday carry and business-casual lines.',
    fobRange: {
      min: 6.6,
      max: 9.4,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard PU-coated polyester build at 200–1,000 pcs; final quote follows coating weight, lining, zipper brand, logo method and packaging.',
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
          'Testing this 25L commuter pack with custom coating, rivet color or laptop-sleeve dimensions in 200 pc pilot runs before a seasonal launch.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits small-lot commuter launches and pocket-layout changes.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US commuter and electronics-retail programs reordering this 25L backpack at 500 pcs while avoiding the extra 25% US Section 301 surcharge.',
        moq: '500 pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge; confirm HS code and duty with your broker.',
      },
      {
        code: 'BD',
        label: 'Bangladesh · Dhaka & Sylhet Bases',
        badge: 'EU / UK 0% Duty (EBA)',
        bestFor:
          'EU/UK corporate and retail commuter programs ordering 3,000+ pcs of this water-resistant backpack with 0% duty under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; documents are prepared per shipment.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Logo print or metal plate on the front pocket, positioned clear of the silver-tone rivets; placement is checked on a virtual proof before sampling.',
        options: ['Screen print', 'Metal plate', 'Heat transfer'],
      },
      {
        title: 'Coating & GRS RPET Switch',
        description:
          'PU-coated polyester shell can be swapped to GRS-certified RPET with a matching water-resistant finish; lock coating weight and color with a PPS swatch.',
        options: ['PU-coated polyester', 'GRS RPET shell', 'GRS RPET lining'],
      },
      {
        title: 'Pockets & Laptop Sleeve',
        description:
          'Tune the front zippered pocket and side storage compartments; add a padded laptop sleeve sized against your reference device at PPS.',
        options: ['Front zip pocket', 'Side storage', 'Padded laptop sleeve'],
      },
      {
        title: 'Hardware & Stitching',
        description:
          'Silver-tone metal rivets and zippers with durable stitching are standard; hardware color and YKK / SBS zipper brand can be specified per market.',
        options: ['Silver-tone hardware', 'YKK zipper', 'SBS zipper'],
      },
      {
        title: 'Virtual Sampling Confirmation',
        description:
          'Pattern, pocket layout and hardware are checked on a 3D mock-up before the physical sample in 7–15 working days is sewn in Jiangmen.',
        options: ['3D mock-up', 'Artwork proof', 'PPS approval'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'BP26005' },
      {
        label: 'Shell Material',
        value: 'Polyester with water-resistant PU coating (fabric field: PU coating; body copy: polyester with water-resistant coating)',
      },
      { label: 'Lining', value: 'Polyester' },
      {
        label: 'Capacity',
        value: 'Approx. 25 L, suitable for a laptop and daily essentials (maximum laptop size not stated in source — confirmed at PPS)',
      },
      { label: 'Pockets', value: 'Front zippered pocket, side storage compartments' },
      { label: 'Back Panel', value: 'Padded back panel' },
      { label: 'Hardware', value: 'Silver-tone metal rivets and zippers, durable stitching' },
      {
        label: 'Dimensions & Weight',
        value: 'TBC — not stated in source data; measured and confirmed on PPS sample',
      },
      {
        label: 'Colors',
        value: 'Gray, Black current swatches; legacy copy also lists gray (two-tone) and navy',
      },
      {
        label: 'Water Resistance',
        value: 'Water-resistant PU coating per source; exact coating weight and test level confirmed at PPS',
      },
      {
        label: 'Compliance & Testing',
        value: 'REACH-compliant material review at PPS; GRS-certified RPET option; CPSIA / EN71 testing on request; BSCI, SEDEX & ISO 9001:2015 audited factories',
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
      'REACH-compliant material review at PPS',
      'GRS-certified RPET option',
      'CPSIA / EN71 testing on request',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'What is the capacity and laptop fit of the BP26005?',
        answer:
          'The source lists approximately 25 liters, suitable for a laptop and daily essentials, but does not specify a maximum laptop size. Share your target device dimensions and we will validate the padded sleeve fit on the sample.',
      },
      {
        question: 'How water-resistant is the BP26005 commuter backpack?',
        answer:
          'It uses polyester with a water-resistant PU coating, recorded as PU coating in the material field. The exact coating weight and water-resistance test level are confirmed with a fabric swatch at PPS.',
      },
      {
        question: 'Can BP26005 be made from recycled materials?',
        answer:
          'Yes. The PU-coated polyester shell or the polyester lining can be switched to GRS-certified RPET while keeping the water-resistant finish and pattern; GRS documentation is issued to the scope of your order.',
      },
      {
        question: 'What makes BP26005 suitable for lightweight commuting?',
        answer:
          'Its ~25L volume, padded back panel, side storage and front zip pocket cover daily carry without extra bulk. Silver-tone metal rivets and zippers are paired with durable stitching, and MOQ is 200 pcs with a reference FOB of $6.60–$9.40 per pc.',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'PU-coated water-resistant polyester',
      lining: 'Polyester',
      capacity: '25L (approx.)',
      size: 'TBC upon PPS',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // RB26008 — Carry-On Rolling Backpack
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'RB26008',
    slug: 'wholesale-nylon-rolling',
    title: 'RB26008 Carry-On Rolling Backpack — Polyester',
    metaTitle: 'RB26008 Carry-On Rolling Backpack OEM | Royalbudd',
    metaDescription:
      'RB26008 carry-on rolling backpack in polyester with 210D lining, three colorways. OEM sample in 7–15 working days; FOB $13.50–$19.80.',
    metaKeywords:
      'carry on rolling backpack OEM, wheeled backpack manufacturer, airline carry on backpack private label, polyester rolling backpack supplier, travel rolling bag custom logo',
    b2bDescription:
      'A carry-on-oriented rolling backpack in a polyester shell with 210D polyester lining, designed for lightweight commuting and short-haul travel. The rolling format and carry-on baggage positioning make it suitable for airline carry-on and travel-retail assortments; exact dimensions, wheels, trolley handle and capacity are confirmed from your tech pack at PPS.',
    fobRange: {
      min: 13.5,
      max: 19.8,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for a rolling backpack with wheel/trolley hardware at 200–1,000 pcs; final quote follows confirmed dimensions, wheel set, handle system and fabric.',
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
          'Cabin-bag pilots where dimensions, wheel housing and telescopic handle need tight integration, with 200 pc launch runs from Jiangmen.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits engineering-heavy rolling-backpack sampling.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US travel-retail and e-commerce programs ordering 500 pcs of this carry-on rolling backpack while steering clear of the 25% US Section 301 surcharge.',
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
          'EU/UK travel-goods buyers planning 3,000+ pc rolling-backpack runs with duty-free entry under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; documentation is prepared per shipment.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Logo print or rubber patch on the front panel; placement is checked against the rolling hardware layout on the virtual proof.',
        options: ['Logo print', 'Rubber patch', 'Woven label'],
      },
      {
        title: 'Rolling Hardware System',
        description:
          'Wheel set, trolley handle and carry grip are specified from your tech pack; component color and wheel type are confirmed on a 3D mock-up before sampling.',
        options: ['Wheel set', 'Trolley handle', 'Carry grip'],
      },
      {
        title: 'Fabric & RPET Switch',
        description:
          'Source material field reads polyester with 210D polyester lining, while legacy copy calls it nylon. Choose polyester, nylon or GRS-certified RPET and lock with a swatch at PPS.',
        options: ['Polyester shell', 'Nylon shell', 'GRS RPET shell'],
      },
      {
        title: 'Carry-On Sizing',
        description:
          'No dimensions are recorded in the source; set your target airline carry-on size or retail brief and we confirm the final measurements on the PPS.',
        options: ['Airline carry-on size', 'Custom dimensions', 'Capacity check'],
      },
      {
        title: 'Virtual Sampling Confirmation',
        description:
          'Measurements, rolling hardware and logo position are approved on a 3D proof before the Jiangmen sample in 7–15 working days is built.',
        options: ['3D mock-up', 'Artwork proof', 'PPS approval'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'RB26008' },
      {
        label: 'Shell Material',
        value: 'Polyester (material field); legacy copy refers to nylon — confirm final shell fiber at PPS',
      },
      { label: 'Lining', value: '210D polyester' },
      { label: 'Format', value: 'Rolling backpack; carry-on baggage allowed per source title' },
      {
        label: 'Dimensions & Capacity',
        value: 'TBC — not stated in source data; set from airline/carry-on brief and confirmed on PPS sample',
      },
      { label: 'Colors', value: 'Black, Gray, Navy current swatches' },
      {
        label: 'Rolling Hardware & Weight',
        value: 'Wheel set, trolley handle and weight not specified in source — defined from tech pack and confirmed on PPS',
      },
      {
        label: 'Compliance & Testing',
        value: 'REACH-compliant material review at PPS; GRS-certified RPET option; CPSIA / EN71 testing on request; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: '200 pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '10 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; rolling hardware packaging dimensions are included in the estimate.',
    },
    compliance: [
      'REACH-compliant material review at PPS',
      'GRS-certified RPET option',
      'CPSIA / EN71 testing on request',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'Is the RB26008 sized for airline carry-on use?',
        answer:
          'The source title specifies carry-on baggage allowed, but no dimensions or capacity are recorded. Share your target airline or carry-on size and we will set the final measurements on the PPS sample.',
      },
      {
        question: 'Is the RB26008 shell nylon or polyester?',
        answer:
          'The material field records polyester and the lining is 210D polyester, while legacy copy describes it as a nylon rolling backpack. We confirm polyester, nylon or GRS-certified RPET with a swatch at PPS.',
      },
      {
        question: 'Which wheels and trolley system does this rolling backpack use?',
        answer:
          'Wheel set, trolley handle and carry grip are not specified in the source record, so they are defined from your tech pack and confirmed on a 3D mock-up before sampling. Replacement parts can be specified for your market.',
      },
      {
        question: 'What are the MOQ, sample time and FOB reference for RB26008?',
        answer:
          'MOQ is 200 pcs, sampling takes 7–15 working days in Jiangmen, and mass production runs 30–55 working days after sample approval and deposit. Reference FOB is $13.50–$19.80 per pc; Indonesia starts at 500 pcs (US Section 301-exempt) and Bangladesh at 3,000+ pcs (0% EU/UK duty under EBA).',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'Polyester (confirm at PPS)',
      lining: '210D Polyester',
      capacity: 'TBC upon PPS',
      size: 'TBC upon PPS',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // RB26004 — Rolling Travel Duffel Bag
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'RB26004',
    slug: 'wholesale-nylon-rolling-travel-duffel-bag-custom',
    title: 'RB26004 Rolling Travel Duffel Bag — Polyester',
    metaTitle: 'RB26004 Rolling Travel Duffel Bag OEM | Royalbudd',
    metaDescription:
      'RB26004 rolling travel duffel bag in polyester with 210D lining, six colorways. OEM sample in 7–15 working days; FOB $16.50–$24.00.',
    metaKeywords:
      'rolling travel duffel bag OEM, wheeled duffel manufacturer, nylon rolling duffel private label, polyester travel duffel supplier, custom luggage duffel bag China',
    b2bDescription:
      'A rolling travel duffel built for luggage and travel-accessory programs, with a polyester shell and 210D polyester lining available in six current colorways. The wheeled duffel format gives travel brands a practical large-format OEM style; capacity, dimensions, wheel set and trolley handle are confirmed from your tech pack at PPS.',
    fobRange: {
      min: 16.5,
      max: 24.0,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for a wheeled travel duffel at 200–1,000 pcs; final quote follows confirmed capacity, wheel set, telescopic handle, fabric and packaging.',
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
          'Rolling duffel development where capacity, wheel base and trolley alignment must be validated quickly, with 200 pc launch quantities in Jiangmen.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits engineering-led wheeled-duffel sampling.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US travel-retail and e-commerce programs ordering 500 pcs of this rolling duffel without the additional 25% US Section 301 surcharge.',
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
          'EU/UK luggage and travel-goods importers planning 3,000+ pc duffel programs that qualify for duty-free entry under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; documents are prepared per shipment.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Print or embroidered badge on the front panel or top lid; artwork is placed clear of zipper seams and wheel housing on the proof.',
        options: ['Screen print', 'Embroidered badge', 'Rubber patch'],
      },
      {
        title: 'Rolling & Handle Hardware',
        description:
          'Telescopic handle, wheels and carry handles are specified from your tech pack; hardware color and wheel type are confirmed on the 3D mock-up.',
        options: ['Telescopic handle', 'Wheel set', 'Carry handles'],
      },
      {
        title: 'Fabric & Colorways',
        description:
          'Current swatches include black, blue, gray, red, brown and green. Shell is polyester per data (legacy copy says nylon); choose polyester, nylon or GRS RPET at PPS.',
        options: ['Polyester shell', 'Nylon shell', 'GRS RPET shell'],
      },
      {
        title: 'Capacity & Dimensions',
        description:
          'No capacity or dimensions are recorded in the source; set target liters and linear dimensions from your travel brief and confirm on the PPS sample.',
        options: ['Target liters', 'Linear dimensions', 'Compartment layout'],
      },
      {
        title: 'Interior & Packing',
        description:
          '210D polyester lining is standard; add packing compartments, a shoe pocket or printed lining and brand labels for your range.',
        options: ['Interior dividers', 'Shoe pocket', 'Brand lining'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'RB26004' },
      {
        label: 'Shell Material',
        value: 'Polyester (material field); legacy copy refers to nylon — confirm final shell fiber at PPS',
      },
      { label: 'Lining', value: '210D polyester' },
      { label: 'Format', value: 'Rolling travel duffel bag' },
      {
        label: 'Dimensions & Capacity',
        value: 'TBC — not stated in source data; set from travel brief and confirmed on PPS sample',
      },
      { label: 'Colors', value: 'Black, Blue, Gray, Red, Brown, Green current swatches' },
      {
        label: 'Rolling Hardware & Weight',
        value: 'Wheel set, telescopic handle and weight not specified in source — defined from tech pack and confirmed on PPS',
      },
      {
        label: 'Compliance & Testing',
        value: 'REACH-compliant material review at PPS; GRS-certified RPET option; CPSIA / EN71 testing on request; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: '200 pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '8 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; wheeled-duffel carton sizing is included in the estimate.',
    },
    compliance: [
      'REACH-compliant material review at PPS',
      'GRS-certified RPET option',
      'CPSIA / EN71 testing on request',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'What capacity is the RB26004 rolling travel duffel?',
        answer:
          'No capacity or dimension is provided in the source record. We size the duffel from your target liter capacity or airline/retail brief and lock dimensions on the PPS sample.',
      },
      {
        question: 'What colors are available for the RB26004?',
        answer:
          'Current swatches include black, blue, gray, red, brown and green. Custom colors and tonal trim can be matched from material swatches for your collection.',
      },
      {
        question: 'Is the RB26004 shell nylon or polyester?',
        answer:
          'The structured material field records polyester, while legacy copy calls it a nylon rolling duffel. We confirm the final shell fiber and coating with a swatch card at PPS; GRS-certified RPET is also available as an option.',
      },
      {
        question: 'What are the MOQ and FOB reference for this rolling duffel?',
        answer:
          'MOQ is 200 pcs, samples are ready in 7–15 working days from Jiangmen, and production runs 30–55 working days after sample approval and deposit. Reference FOB is $16.50–$24.00 per pc; Indonesia starts at 500 pcs (US Section 301-exempt) and Bangladesh at 3,000+ pcs (0% EU/UK duty under EBA).',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'Polyester (confirm at PPS)',
      lining: '210D Polyester',
      capacity: 'TBC upon PPS',
      size: 'TBC upon PPS',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // RB26003 — Travel Duffel Bag 40L
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'RB26003',
    slug: 'custom-nylon-travel',
    title: 'RB26003 Travel Duffel Bag 40L — Polyester',
    metaTitle: 'RB26003 40L Travel Duffel Bag OEM Manufacturer | Royalbudd',
    metaDescription:
      'RB26003 40L travel duffel bag in polyester with 210D lining, black and red swatches. OEM sample in 7–15 working days; FOB $5.80–$8.90.',
    metaKeywords:
      '40L travel duffel bag OEM, lightweight travel duffel manufacturer, nylon duffel bag private label, polyester travel bag supplier, custom travel duffel China factory',
    b2bDescription:
      'A 40-liter travel duffel in a polyester shell with 210D polyester lining, sized for compact travel packing and weekend carry. The 40L capacity gives travel and sports-style brands a practical mid-size duffel; the shell fiber can be confirmed as polyester or nylon and switched to GRS-certified RPET at PPS.',
    fobRange: {
      min: 5.8,
      max: 8.9,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range for the standard 40L polyester duffel at 200–1,000 pcs; final quote follows confirmed fabric, lining, handles/strap spec, logo method and packaging.',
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
          'Lightweight 40L duffel trials where color, handle spec and packaging need fast review before a 200 pc launch run.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits small-lot duffel launches and quick color changes.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US travel and promotional programs scaling this 40L duffel to 500 pcs without the added 25% US Section 301 surcharge.',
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
          'EU/UK travel and retail buyers placing 3,000+ pc orders of this 40L duffel with duty-free entry under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; shipping documents are prepared per order.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Logo print, embroidery or woven patch on the duffel front or end panel; artwork is placed clear of the zipper track and handle seams.',
        options: ['Screen print', 'Embroidery', 'Woven patch'],
      },
      {
        title: 'Handle & Strap Options',
        description:
          'Handle and strap hardware are not detailed in the source record; add a removable shoulder strap, velcro handle wrap or custom webbing color from your tech pack.',
        options: ['Handle layout', 'Removable shoulder strap', 'Webbing color'],
      },
      {
        title: 'Fabric & RPET Switch',
        description:
          'Polyester shell and 210D polyester lining are the source basis; legacy copy calls it nylon. Choose polyester, nylon or GRS-certified RPET and confirm with a swatch at PPS.',
        options: ['Polyester shell', 'Nylon shell', 'GRS RPET shell/lining'],
      },
      {
        title: '40L Layout & Colorways',
        description:
          'Keep the source 40L capacity or scale to a nearby size; current swatches are black and red, with custom colors matched from swatches.',
        options: ['40L capacity', 'Black / Red', 'Custom color'],
      },
      {
        title: 'Compliance & Packaging',
        description:
          'Add CPSIA, REACH or EN71 testing for youth/sports programs and specify polybag, hangtag or carton packaging.',
        options: ['CPSIA / REACH / EN71 testing', 'Retail packaging', 'Hangtag'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'RB26003' },
      {
        label: 'Shell Material',
        value: 'Polyester (material field); legacy copy refers to nylon — confirm final shell fiber at PPS',
      },
      { label: 'Lining', value: '210D polyester' },
      { label: 'Capacity', value: '40 L (source specification)' },
      {
        label: 'Dimensions & Weight',
        value: 'TBC — not stated in source data; measured and confirmed on PPS sample',
      },
      { label: 'Colors', value: 'Black, Red current swatches' },
      {
        label: 'Handles, Straps & Hardware',
        value: 'Not specified in source — defined from tech pack; YKK / SBS zipper and strap options quoted on request',
      },
      {
        label: 'Compliance & Testing',
        value: 'REACH-compliant material review at PPS; GRS-certified RPET option; CPSIA / EN71 testing on request; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: '200 pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; estimates are available with the quotation.',
    },
    compliance: [
      'REACH-compliant material review at PPS',
      'GRS-certified RPET option',
      'CPSIA / EN71 testing on request',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'What is the capacity of the RB26003 travel duffel?',
        answer:
          'The source record lists a 40L capacity for compact travel packing. Exact external dimensions and weight are not provided, so we measure and confirm them on the PPS sample.',
      },
      {
        question: 'Is the RB26003 made from nylon or polyester?',
        answer:
          'The material field records polyester and the lining is 210D polyester, while the product title and SEO copy describe a nylon travel duffel. We treat the shell fiber as a PPS confirmation item and offer GRS-certified RPET as a sustainable option.',
      },
      {
        question: 'Which carry straps or handles come on RB26003?',
        answer:
          'The source data does not specify handle or strap hardware, so we confirm the handle layout, webbing color and removable shoulder strap options from your tech pack and reflect them in the sample.',
      },
      {
        question: 'What is the MOQ and FOB reference for this 40L duffel?',
        answer:
          'MOQ is 200 pcs per style, with sampling in 7–15 working days in Jiangmen after sample fee and artwork confirmation and production in 30–55 working days after sample approval and deposit. Reference FOB is $5.80–$8.90 per pc; Indonesia starts at 500 pcs (US Section 301-exempt) and Bangladesh at 3,000+ pcs (0% EU/UK duty under EBA).',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'Polyester (confirm at PPS)',
      lining: '210D Polyester',
      capacity: '40L',
      size: 'TBC upon PPS',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // D26001 — 28L Gym Duffel Bag
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'D26001',
    slug: 'gym-bag-duffle',
    title: 'D26001 Gym Duffel Bag 28L — Polyester',
    metaTitle: 'D26001 28L Gym Duffel Bag OEM Manufacturer | Royalbudd',
    metaDescription:
      'D26001 28L gym duffel in polyester with 210D lining, orange/sky blue/light pink. MOQ 200 pcs; sample in 7–15 working days; FOB $3.00–$5.00.',
    metaKeywords:
      'gym duffel bag OEM, 28L sports duffel manufacturer, polyester gym bag private label, promotional duffel bag supplier, fitness bag custom logo China',
    b2bDescription:
      'A 28-liter gym duffel in polyester with a 210D polyester lining, offered in orange, sky blue and light pink colorways. With a China MOQ of 200 pcs per style and a $3–$5 reference price point, it is positioned for fitness chains, promotional programs and mid-volume sports retail; logo, color and packaging are customized through our Jiangmen R&D hub, with a GRS RPET lining option available.',
    fobRange: {
      min: 3.0,
      max: 5.0,
      currency: 'USD',
      unit: 'pc',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Reference range aligned with the source Target Price field ($3–$5/PCS); final quotation follows BOM, lining, logo method, packaging and order quantity.',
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
          'Fitness and promotional pilot runs at the 200 pcs MOQ, with fast color and logo development for 28L gym duffels in Jiangmen.',
        moq: '200 pcs',
        sampling: '7–15 working days (Jiangmen R&D)',
        production: '30–55 working days',
        tariffNote:
          'China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits 200 pc promotional tests and multi-color assortments.',
      },
      {
        code: 'ID',
        label: 'Indonesia · Central Java Scalable OEM/ODM Mass Production',
        badge: 'Scalable OEM/ODM Mass Production',
        bestFor:
          'US fitness chains and promotional buyers scaling this 28L gym duffel to 500 pcs without the added 25% US Section 301 surcharge.',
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
          'EU/UK fitness chains and promotional programs ordering 3,000+ pcs of this gym duffel with 0% duty under EBA.',
        moq: '3,000+ pcs',
        sampling: '7–15 working days (Jiangmen sample)',
        production: '30–55 working days',
        tariffNote:
          'EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; documents are prepared per shipment.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo Application',
        description:
          'Logo print, heat transfer or rubber patch on the duffel front or end panel; placement is proofed against the seam layout before sampling.',
        options: ['Screen print', 'Heat transfer', 'Rubber patch'],
      },
      {
        title: 'Colorways & Trim',
        description:
          'Current swatches are orange, sky blue and light pink; match your brand palette with custom polyester colors and contrast zipper or webbing trim.',
        options: ['Orange', 'Sky blue', 'Light pink', 'Custom color'],
      },
      {
        title: 'Handle & Strap Options',
        description:
          'Handle, strap and zipper hardware are not detailed in the source record, so specify handle type, detachable shoulder strap and hardware color from your tech pack.',
        options: ['Handle layout', 'Detachable shoulder strap', 'Hardware color'],
      },
      {
        title: 'Lining & GRS RPET Switch',
        description:
          '210D polyester lining is standard; switch shell or lining to GRS-certified RPET for sustainable fitness and promotional programs.',
        options: ['210D polyester lining', 'GRS RPET shell', 'GRS RPET lining'],
      },
      {
        title: 'Packaging & Compliance',
        description:
          'Set polybag, hangtag or carton packaging; CPSIA, REACH and EN71 testing can be arranged for youth sports and promotional giveaways.',
        options: ['Polybag / hangtag', 'CPSIA / REACH / EN71 testing', 'Carton pack'],
      },
    ],
    b2bSpecs: [
      { label: 'Model / SKU', value: 'D26001' },
      { label: 'Shell Material', value: 'Polyester' },
      { label: 'Lining', value: '210D polyester' },
      { label: 'Capacity', value: '28 L' },
      { label: 'MOQ', value: '200 pcs (China) / 500 pcs (Indonesia) / 3,000+ pcs (Bangladesh)' },
      {
        label: 'Dimensions & Weight',
        value: 'TBC — not stated in source data; measured and confirmed on PPS sample',
      },
      { label: 'Colors', value: 'Orange, Sky Blue, Light Pink current swatches' },
      {
        label: 'Handles, Straps & Hardware',
        value: 'Not specified in source — defined from tech pack and confirmed on PPS; zipper options quoted on request',
      },
      { label: 'Target Price Reference', value: '$3–$5 / pc (source Target Price field; used as FOB reference)' },
      {
        label: 'Compliance & Testing',
        value: 'REACH-compliant material review at PPS; GRS-certified RPET option; CPSIA / EN71 testing on request; BSCI, SEDEX & ISO 9001:2015 audited factories',
      },
      {
        label: 'MOQ & Lead Time',
        value: 'China: 200 pcs MOQ; Indonesia: 500 pcs MOQ; Bangladesh: 3,000+ pcs MOQ; sample in 7–15 working days (Jiangmen); production in 30–55 working days after sample approval and deposit',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '40 pcs / carton (est.)',
      cartonSize: 'TBC — confirmed upon PPS',
      grossWeight: 'TBC — confirmed upon PPS',
      netWeight: 'TBC — confirmed upon PPS',
      cartonsPer20GP: 'TBC — confirmed upon PPS',
      note: 'Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval; estimates are available on request.',
    },
    compliance: [
      'REACH-compliant material review at PPS',
      'GRS-certified RPET option',
      'CPSIA / EN71 testing on request',
      'BSCI, SEDEX & ISO 9001:2015 audited factories',
    ],
    faqs: [
      {
        question: 'What is the capacity and MOQ of the D26001 gym duffel?',
        answer:
          'The duffel has a 28L capacity and a China MOQ of 200 pieces per style (Indonesia 500 pieces; Bangladesh 3,000+ pieces). Samples take 7–15 working days from our Jiangmen hub, with production in 30–55 working days after sample approval and deposit.',
      },
      {
        question: 'What price and colors are available for D26001?',
        answer:
          'The source Target Price is $3–$5 per piece for the standard build, and current swatches are orange, sky blue and light pink. Custom colors and trim can be matched, with final pricing confirmed against the BOM.',
      },
      {
        question: 'Can the D26001 be made with GRS-certified recycled fabric?',
        answer:
          'Yes. The standard polyester shell and 210D polyester lining can be switched to GRS-certified RPET while keeping the 28L pattern and color options; GRS documentation follows the order scope.',
      },
      {
        question: 'What customization options are available for this gym duffel?',
        answer:
          'Logo printing, heat transfer or rubber patches, custom colorways, lining and packaging are supported. Handle, strap and hardware details are specified from your tech pack and confirmed on the PPS sample; CPSIA, REACH and EN71 testing can be arranged on request.',
      },
    ],
    quickSpecs: {
      moq: '200 pcs',
      fabric: 'Polyester',
      lining: '210D Polyester',
      capacity: '28L',
      size: 'TBC upon PPS',
      weight: 'TBC upon PPS',
      sampleTime: '7–15 working days',
      leadTime: '30–55 working days',
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // RB-RP-001 — RB-RP-001 Large-Capacity Roll-Top RPET Backpack Custom Size — GRS Certified Recycled RPET
  // ─────────────────────────────────────────────────────────────────────────────
  {
    "sku": "RB-RP-001",
    "slug": "large-capacity-rpet-backpack-rb-rp-001",
    "title": "RB-RP-001 Large-Capacity Roll-Top RPET Backpack Custom Size — GRS Certified Recycled RPET",
    "metaTitle": "RB-RP-001 GRS RPET Roll-Top Commuter Backpack | Royalbudd",
    "metaDescription": "RB-RP-001 large-capacity roll-top backpack in GRS-certified recycled RPET with front elastic bungee drawcord storage. Custom size; 4 colors; OEM/ODM.",
    "metaKeywords": "GRS RPET roll top backpack OEM, recycled eco backpack manufacturer, large capacity commuter backpack private label, elastic bungee drawcord backpack supplier, waterproof recycled RPET backpack custom",
    "b2bDescription": "RB-RP-001 is a large-capacity roll-top backpack made from GRS-certified recycled RPET for eco-conscious urban commuters and short-trip carry. A front elastic bungee drawcord system adds quick external storage, while the roll-top closure expands for larger loads; available in Charcoal Grey, Teal, Olive Green and Blue, with high-density waterproof nylon (Optional Nylon Upgrade) and eco waterproof coating options, plus customizable size.",
    "fobRange": null,
    "samplingLeadTime": "7–15 working days",
    "moqChina": "200 pcs",
    "moqId": "500 pcs",
    "moqBd": "3,000+ pcs",
    "originOptions": [
      {
        "code": "CN",
        "label": "China · Jiangmen Original R&D & Agile Sampling Hub",
        "badge": "Original R&D & Agile Sampling",
        "bestFor": "Sampling and small-lot launches of RB-RP-001 (Large-Capacity Roll-Top RPET Backpack) from Jiangmen, with 200 pcs pilot quantities and fast logo, color or material iterations.",
        "moq": "200 pcs",
        "sampling": "7–15 working days (Jiangmen R&D)",
        "production": "30–55 working days",
        "tariffNote": "China-origin goods enter the US and EU at standard MFN rates; Jiangmen suits fast small-lot launches and sampling iterations."
      },
      {
        "code": "ID",
        "label": "Indonesia · Central Java Scalable OEM/ODM Mass Production",
        "badge": "Scalable OEM/ODM Mass Production",
        "bestFor": "US-bound volume programs for RB-RP-001, keeping 500 pcs orders outside the additional 25% US Section 301 surcharge.",
        "moq": "500 pcs",
        "sampling": "7–15 working days (Jiangmen sample)",
        "production": "30–55 working days",
        "tariffNote": "Indonesian exports remain subject to standard MFN base duty but avoid the 25% Section 301 surcharge; confirm HS code and duty with your broker."
      },
      {
        "code": "BD",
        "label": "Bangladesh · Dhaka & Sylhet Bases",
        "badge": "EU / UK 0% Duty (EBA)",
        "bestFor": "EU/UK volume programs for RB-RP-001, with 0% duty entry under EBA on 3,000+ pcs orders.",
        "moq": "3,000+ pcs",
        "sampling": "7–15 working days (Jiangmen sample)",
        "production": "30–55 working days",
        "tariffNote": "EU/UK EBA duty-free treatment applies to Bangladesh-origin goods under applicable rules of origin; shipping documents are prepared per shipment."
      }
    ],
    "customizationOptions": [
      {
        "title": "GRS RPET Fabric & Colorways",
        "description": "RB-RP-001 is made from GRS-certified recycled RPET as standard; colorways Charcoal Grey, Teal, Olive Green and Blue are available, with GRS transaction certificates issued to the confirmed order scope.",
        "options": [
          "Charcoal Grey",
          "Teal",
          "Olive Green",
          "Blue",
          "Custom RPET color"
        ]
      },
      {
        "title": "Optional Nylon Upgrade",
        "description": "Upgrade the shell to high-density waterproof nylon for elevated water resistance and abrasion performance while retaining the roll-top pattern and bungee system.",
        "options": [
          "GRS Certified Recycled RPET (standard)",
          "High-density waterproof nylon (Optional Nylon Upgrade)"
        ]
      },
      {
        "title": "Eco Waterproof Coating",
        "description": "Specify an eco waterproof coating on the RPET fabric to improve rain protection; coating type, weight and test target are confirmed on fabric swatches at PPS.",
        "options": [
          "Eco waterproof coating",
          "Standard finish"
        ]
      },
      {
        "title": "Front Bungee Drawcord System",
        "description": "Customize bungee cord color, cord thickness and anchor webbing placement on the front panel; the drawcord tension and layout are checked on the sample.",
        "options": [
          "Bungee cord color",
          "Cord thickness",
          "Anchor placement"
        ]
      },
      {
        "title": "Roll-Top Closure & Buckle Details",
        "description": "Roll-top height, webbing strap color and side-release buckle finish can be matched to your brand; roll-top capacity is verified on a 3D mock-up.",
        "options": [
          "Roll-top height",
          "Webbing color",
          "Buckle finish"
        ]
      },
      {
        "title": "Logo & Virtual Sampling Confirmation",
        "description": "Silkscreen, woven label, rubber patch or embroidered logo on the roll-top panel; RB-RP-001 artwork and placement are approved digitally before the Jiangmen sample.",
        "options": [
          "Silkscreen",
          "Woven label",
          "Rubber patch",
          "Embroidery"
        ]
      }
    ],
    "b2bSpecs": [
      {
        "label": "Model / SKU",
        "value": "RB-RP-001"
      },
      {
        "label": "Shell Fabric",
        "value": "GRS Certified Recycled RPET (standard); Optional Nylon Upgrade (high-density waterproof nylon) available; eco waterproof coating option"
      },
      {
        "label": "Recycled Content Claim",
        "value": "GRS-certified recycled RPET per source material; recycled content percentage and GRS transaction certificate scope confirmed per order"
      },
      {
        "label": "Lining",
        "value": "TBC — confirmed upon PPS"
      },
      {
        "label": "Zippers",
        "value": "TBC — confirmed upon PPS (YKK / SBS options quoted on request)"
      },
      {
        "label": "Water Resistance",
        "value": "Eco waterproof coating option; coating weight and test rating TBC — confirmed upon PPS"
      },
      {
        "label": "Size & Capacity",
        "value": "Customizable per buyer specifications; large-capacity roll-top body; final dimensions and liter capacity TBC — confirmed upon PPS"
      },
      {
        "label": "Structure & Pockets",
        "value": "Roll-top main closure with buckle; front elastic bungee drawcord storage system; padded shoulder straps"
      },
      {
        "label": "Weight",
        "value": "TBC — confirmed upon PPS"
      },
      {
        "label": "Colors",
        "value": "Charcoal Grey, Teal, Olive Green, Blue"
      },
      {
        "label": "Compliance & Testing",
        "value": "GRS certification document per order scope; REACH review at PPS; CPSIA / EN71 testing on request; BSCI, SEDEX & ISO 9001:2015 audited factories"
      },
      {
        "label": "MOQ & Lead Time",
        "value": "China: 200 pcs, sample in 7–15 working days; Indonesia: 500 pcs, production in 30–55 working days after sample approval and deposit; Bangladesh: 3,000+ pcs, production in 30–55 working days after sample approval and deposit"
      }
    ],
    "cartonInfo": {
      "unitsPerCarton": "TBC — confirmed upon PPS",
      "cartonSize": "TBC — confirmed upon PPS",
      "grossWeight": "TBC — confirmed upon PPS",
      "netWeight": "TBC — confirmed upon PPS",
      "cartonsPer20GP": "TBC — confirmed upon PPS",
      "note": "Carton dimensions, weights and 20GP loading are confirmed after PPS and packaging approval."
    },
    "compliance": [
      "REACH-compliant material review at PPS",
      "GRS-certified RPET option",
      "CPSIA / EN71 testing on request",
      "BSCI, SEDEX & ISO 9001:2015 audited factories"
    ],
    "faqs": [
      {
        "question": "Is RB-RP-001 made from recycled material?",
        "answer": "Yes. RB-RP-001 is made from GRS-certified recycled RPET as its standard shell fabric, not virgin polyester. Recycled content percentage and GRS transaction certificate scope are confirmed per order at PPS."
      },
      {
        "question": "What is the function of the front bungee drawcord on RB-RP-001?",
        "answer": "The elastic bungee drawcord system across the front panel provides quick external storage for light items such as a rain jacket or bottle. Cord color, thickness and anchor placement can be customized and are confirmed on the sample."
      },
      {
        "question": "Which colors and waterproof options are offered?",
        "answer": "Standard colors are Charcoal Grey, Teal, Olive Green and Blue. An eco waterproof coating is available, and the shell can be upgraded to high-density waterproof nylon via the Optional Nylon Upgrade; finish and coating are confirmed with swatches at PPS."
      },
      {
        "question": "Can RB-RP-001 be customized for size and branding?",
        "answer": "Yes. Size and capacity are customizable per buyer specifications, and logos can be applied by silkscreen, woven label, rubber patch or embroidery. Final dimensions and logo placement are locked on the PPS sample; pricing is Custom Quote per BOM."
      }
    ],
    "quickSpecs": {
      "fabric": "GRS Certified Recycled RPET",
      "size": "Customizable per buyer specifications",
      "sampleTime": "7–15 working days",
      "leadTime": "30–55 working days"
    }
  },
];
