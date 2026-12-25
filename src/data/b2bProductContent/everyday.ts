// C 组：Everyday & Travel Backpacks（通用/旅行包）B2B 内容
// 覆盖当前在售的 Everyday & Travel Backpacks B2B 产品内容（按 SKU 维护）
// 规格均基于各 SKU 的 Sanity 原始数据提炼；原数据缺失的数值统一标记 TBC / Est. / 确认于 PPS
import type { PilotProductContent } from './types';

export const everydayProductContent: PilotProductContent[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // BP26005 — Professional Unisex Water-Resistant Commuter Backpack (25L)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'BP26005',
    slug: 'professional-unisex-water-resistant',
    title: 'BP26005 Professional Backpack 25L — Water-Resistant PU-Coated Polyester',
    metaTitle: 'Professional Backpack OEM/ODM 25L | Royalbudd',
    metaDescription:
      'Professional water-resistant backpack 25L in PU-coated polyester with padded back panel and commuter layout. OEM/ODM; 200 pcs MOQ, 7–15-day samples.',
    metaKeywords:
      'professional backpack OEM, water resistant work backpack manufacturer, backpack for travel and work private label, versatile backpack supplier, water resistant commuter backpack custom logo',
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
        label: "Indonesia · Central Java Bonded Mass Production",
        badge: "Kawasan Berikat · US Section 301-Exempt",
        bestFor:
          "Volume programs for US-bound and global retail orders. Production at our licensed bonded manufacturing facility in Central Java keeps this style outside the additional 25% US Section 301 surcharge; imported fabrics, zippers and hardware enter bonded production with import duty and VAT/PPh 22 exemption.",
        moq: "500 pcs",
        sampling: "7–15 working days (Jiangmen sample)",
        production: "30–55 working days",
        tariffNote:
          "Indonesian exports remain subject to standard MFN base duty but avoid the additional 25% US Section 301 surcharge. Our licensed bonded manufacturing facility provides import duty and VAT/PPh 22 exemption on imported materials and fast-track customs clearance; confirm HS code and current duty treatment with your customs broker.",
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
          'PU-coated polyester shell can be swapped to GRS-compliant RPET with a matching water-resistant finish; lock coating weight and color with a PPS swatch.',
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
        value: 'REACH-compliant material review at PPS; GRS-compliant RPET option; CPSIA / EN71 testing on request; third-party audit support available on request',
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
      'GRS-compliant RPET option',
      'CPSIA / EN71 testing on request',
      'REACH / GRS compliant fabrics and third-party testing available on request',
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
          'Yes. The PU-coated polyester shell or the polyester lining can be switched to GRS-compliant RPET while keeping the water-resistant finish and pattern; GRS documentation is issued to the scope of your order.',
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
  // RB26003 — Travel Duffel Bag 40L
  // ─────────────────────────────────────────────────────────────────────────────
  {
    sku: 'RB26003',
    slug: 'custom-nylon-travel',
    title: 'RB26003 40L Duffel Bag — Lightweight Travel Duffel in Polyester',
    metaTitle: '40L Duffel Bag Custom OEM Factory | Royalbudd',
    metaDescription:
      '40L travel duffel bag in polyester with 210D lining, lightweight body and black or red swatches. Custom logo and private label; 200 pcs MOQ, 7–15-day samples.',
    metaKeywords:
      '40L duffel bag OEM, wholesale duffle bags manufacturer, custom duffel bag private label, duffle bag custom supplier, private label duffle bag factory',
    b2bDescription:
      'A 40-liter travel duffel in a polyester shell with 210D polyester lining, sized for compact travel packing and weekend carry. The 40L capacity gives travel and sports-style brands a practical mid-size duffel; the shell fiber can be confirmed as polyester or nylon and switched to GRS-compliant RPET at PPS.',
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
        label: "Indonesia · Central Java Bonded Mass Production",
        badge: "Kawasan Berikat · US Section 301-Exempt",
        bestFor:
          "Volume programs for US-bound and global retail orders. Production at our licensed bonded manufacturing facility in Central Java keeps this style outside the additional 25% US Section 301 surcharge; imported fabrics, zippers and hardware enter bonded production with import duty and VAT/PPh 22 exemption.",
        moq: "500 pcs",
        sampling: "7–15 working days (Jiangmen sample)",
        production: "30–55 working days",
        tariffNote:
          "Indonesian exports remain subject to standard MFN base duty but avoid the additional 25% US Section 301 surcharge. Our licensed bonded manufacturing facility provides import duty and VAT/PPh 22 exemption on imported materials and fast-track customs clearance; confirm HS code and current duty treatment with your customs broker.",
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
          'Polyester shell and 210D polyester lining are the source basis; legacy copy calls it nylon. Choose polyester, nylon or GRS-compliant RPET and confirm with a swatch at PPS.',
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
        value: 'REACH-compliant material review at PPS; GRS-compliant RPET option; CPSIA / EN71 testing on request; third-party audit support available on request',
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
      'GRS-compliant RPET option',
      'CPSIA / EN71 testing on request',
      'REACH / GRS compliant fabrics and third-party testing available on request',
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
          'The material field records polyester and the lining is 210D polyester, while the product title and SEO copy describe a nylon travel duffel. We treat the shell fiber as a PPS confirmation item and offer GRS-compliant RPET as a sustainable option.',
      },
      {
        question: 'Which carry straps or handles come on RB26003?',
        answer:
          'The source data does not specify handle or strap hardware, so we confirm the handle layout, webbing color and removable shoulder strap options from your tech pack and reflect them in the sample.',
      },
      {
        question: 'What is the MOQ and FOB reference for this 40L duffel?',
        answer:
          "MOQ is 200 pcs per style, with sampling in 7–15 working days in Jiangmen after sample fee and artwork confirmation and production in 30–55 working days after sample approval and deposit. Reference FOB is $5.80–$8.90 per pc; Indonesia mass production starts at 500 pcs at our bonded manufacturing facility (US Section 301-exempt).",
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
        label: "Indonesia · Central Java Bonded Mass Production",
        badge: "Kawasan Berikat · US Section 301-Exempt",
        bestFor:
          "Volume programs for US-bound and global retail orders. Production at our licensed bonded manufacturing facility in Central Java keeps this style outside the additional 25% US Section 301 surcharge; imported fabrics, zippers and hardware enter bonded production with import duty and VAT/PPh 22 exemption.",
        moq: "500 pcs",
        sampling: "7–15 working days (Jiangmen sample)",
        production: "30–55 working days",
        tariffNote:
          "Indonesian exports remain subject to standard MFN base duty but avoid the additional 25% US Section 301 surcharge. Our licensed bonded manufacturing facility provides import duty and VAT/PPh 22 exemption on imported materials and fast-track customs clearance; confirm HS code and current duty treatment with your customs broker.",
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
          '210D polyester lining is standard; switch shell or lining to GRS-compliant RPET for sustainable fitness and promotional programs.',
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
      { label: 'MOQ', value: "200 pcs (China) / 500 pcs (Indonesia)" },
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
        value: 'REACH-compliant material review at PPS; GRS-compliant RPET option; CPSIA / EN71 testing on request; third-party audit support available on request',
      },
      {
        label: 'MOQ & Lead Time',
        value: "China: 200 pcs, sample in 7–15 working days; Indonesia: 500 pcs at our bonded manufacturing facility, production in 30–55 working days after sample approval and deposit",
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
      'GRS-compliant RPET option',
      'CPSIA / EN71 testing on request',
      'REACH / GRS compliant fabrics and third-party testing available on request',
    ],
    faqs: [
      {
        question: 'What is the capacity and MOQ of the D26001 gym duffel?',
        answer:
          "The duffel has a 28L capacity and a China MOQ of 200 pieces per style (Indonesia mass production from 500 pieces at our bonded manufacturing facility). Samples take 7–15 working days from our Jiangmen hub, with production in 30–55 working days after sample approval and deposit.",
      },
      {
        question: 'What price and colors are available for D26001?',
        answer:
          'The source Target Price is $3–$5 per piece for the standard build, and current swatches are orange, sky blue and light pink. Custom colors and trim can be matched, with final pricing confirmed against the BOM.',
      },
      {
        question: 'Can the D26001 be made with GRS-compliant recycled fabric?',
        answer:
          'Yes. The standard polyester shell and 210D polyester lining can be switched to GRS-compliant RPET while keeping the 28L pattern and color options; GRS documentation follows the order scope.',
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
  // RB-RP-001 — RB-RP-001 Large-Capacity Roll-Top RPET Backpack Custom Size — GRS-Compliant Recycled RPET
  // ─────────────────────────────────────────────────────────────────────────────
  {
    "sku": "RB-RP-001",
    "slug": "large-capacity-rpet-backpack-rb-rp-001",
    "title": "RB-RP-001 Large-Capacity Roll-Top RPET Backpack Custom Size — GRS-Compliant Recycled RPET",
    "metaTitle": "RB-RP-001 GRS RPET Roll-Top Commuter Backpack | Royalbudd",
    "metaDescription": "RB-RP-001 large-capacity roll-top backpack in GRS-compliant recycled RPET with front elastic bungee drawcord storage. Custom size; 4 colors; OEM/ODM.",
    "metaKeywords": "GRS RPET roll top backpack OEM, recycled eco backpack manufacturer, large capacity commuter backpack private label, elastic bungee drawcord backpack supplier, waterproof recycled RPET backpack custom",
    "b2bDescription": "RB-RP-001 is a large-capacity roll-top backpack made from GRS-compliant recycled RPET for eco-conscious urban commuters and short-trip carry. A front elastic bungee drawcord system adds quick external storage, while the roll-top closure expands for larger loads; available in Charcoal Grey, Teal, Olive Green and Blue, with high-density waterproof nylon (Optional Nylon Upgrade) and eco waterproof coating options, plus customizable size.",
    "fobRange": null,
    "samplingLeadTime": "7–15 working days",
    "moqChina": "200 pcs",
    "moqId": "500 pcs",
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
        "label": "Indonesia · Central Java Bonded Mass Production",
        "badge": "Kawasan Berikat · US Section 301-Exempt",
        "bestFor": "Volume programs for US-bound and global retail orders. Production at our licensed bonded manufacturing facility in Central Java keeps this style outside the additional 25% US Section 301 surcharge; imported fabrics, zippers and hardware enter bonded production with import duty and VAT/PPh 22 exemption.",
        "moq": "500 pcs",
        "sampling": "7–15 working days (Jiangmen sample)",
        "production": "30–55 working days",
        "tariffNote": "Indonesian exports remain subject to standard MFN base duty but avoid the additional 25% US Section 301 surcharge. Our licensed bonded manufacturing facility provides import duty and VAT/PPh 22 exemption on imported materials and fast-track customs clearance; confirm HS code and current duty treatment with your customs broker."
      }
    ],
    "customizationOptions": [
      {
        "title": "GRS RPET Fabric & Colorways",
        "description": "RB-RP-001 is made from GRS-compliant recycled RPET as standard; colorways Charcoal Grey, Teal, Olive Green and Blue are available, with GRS transaction documentation available for the confirmed order scope.",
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
          "GRS-Compliant Recycled RPET (standard)",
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
        "value": "GRS-Compliant Recycled RPET (standard); Optional Nylon Upgrade (high-density waterproof nylon) available; eco waterproof coating option"
      },
      {
        "label": "Recycled Content Claim",
        "value": "GRS-compliant recycled RPET per source material; recycled content percentage and GRS transaction documentation scope confirmed per order"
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
        "value": "GRS documentation per order scope; REACH review at PPS; CPSIA / EN71 testing on request; third-party audit support available on request"
      },
      {
        "label": "MOQ & Lead Time",
        "value": "China: 200 pcs, sample in 7–15 working days; Indonesia: 500 pcs at our bonded manufacturing facility, production in 30–55 working days after sample approval and deposit"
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
      "GRS-compliant RPET option",
      "CPSIA / EN71 testing on request",
      "REACH / GRS compliant fabrics and third-party testing available on request"
    ],
    "faqs": [
      {
        "question": "Is RB-RP-001 made from recycled material?",
        "answer": "Yes. RB-RP-001 is made from GRS-compliant recycled RPET as its standard shell fabric, not virgin polyester. Recycled content percentage and GRS transaction documentation scope are confirmed per order at PPS."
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
      "fabric": "GRS-Compliant Recycled RPET",
      "size": "Customizable per buyer specifications",
      "sampleTime": "7–15 working days",
      "leadTime": "30–55 working days"
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // RB26010 — Waterproof Vacuum Compression Storage Bag — Heavy-Duty Ripstop Nylon TPU
  // ─────────────────────────────────────────────────────────────────────────────
  {
    "sku": "RB26010",
    "slug": "waterproof-vacuum-compression-storage-bag-tpu",
    "title": "Waterproof Vacuum Compression Storage Bag — Heavy-Duty Ripstop Nylon TPU",
    "metaTitle": "Waterproof Vacuum Compression Storage Bag OEM | Royalbudd",
    "metaDescription": "Waterproof vacuum compression storage bag in heavy-duty ripstop nylon, dual-sided TPU lamination and airtight waterproof zipper. Optional mini pump; OEM/ODM.",
    "metaKeywords": "vacuum compression storage bag OEM, waterproof TPU compression bag manufacturer, ripstop nylon compression storage bag private label, vacuum storage bag with mini electric pump supplier, waterproof vacuum bag custom logo",
    "b2bDescription": "Engineered with heavy-duty ripstop nylon, dual-sided TPU lamination, and an airtight waterproof zipper for vacuum-seal compression and all-around waterproof protection—compatible with an optional mini electric pump.",
    "fobRange": null,
    "samplingLeadTime": "7–15 working days",
    "moqChina": "200 pcs",
    "moqId": "500 pcs",
    "originOptions": [
      {
        "code": "CN",
        "label": "China · Jiangmen — Royalbudd Bags (Jiangmen) Co., Ltd.",
        "badge": "Original R&D & Agile Sampling",
        "bestFor": "Sampling and small-batch launches of RB26010 from our Jiangmen R&D hub, operated by Royalbudd Bags (Jiangmen) Co., Ltd.: MOQ 200 pcs / style, 48-hour 3D and technical review, and physical samples in 7–15 working days.",
        "moq": "200 pcs / style",
        "sampling": "7–15 working days (Jiangmen R&D)",
        "production": "30–55 working days",
        "tariffNote": "China-origin goods enter the US and EU at standard MFN rates; Jiangmen covers original R&D, 48-hour 3D and technical review, physical sampling and high-end small-batch production."
      },
      {
        "code": "ID",
        "label": "Indonesia · Central Java — PT Playworks Industry Indonesia",
        "badge": "Kawasan Berikat · US Section 301-Exempt",
        "bestFor": "Scaled OEM/ODM mass production for US-bound and global retail programs at PT Playworks Industry Indonesia, our licensed Kawasan Berikat bonded facility in Central Java. The facility holds an amfori BSCI fully unannounced audit (Overall Rating B); MOQ is 500 pcs / style with a 30–55 working day production lead time.",
        "moq": "500 pcs / style",
        "sampling": "7–15 working days (Jiangmen sample)",
        "production": "30–55 working days",
        "tariffNote": "Indonesian exports remain subject to standard MFN base duty but are US Section 301-Exempt, avoiding the additional 25% US Section 301 surcharge. Our licensed Kawasan Berikat bonded facility provides import duty and VAT/PPh 22 exemption on imported materials and fast-track customs clearance; confirm HS code and current duty treatment with your customs broker."
      }
    ],
    "customizationOptions": [
      {
        "title": "Dimensions & Capacity (OEM/ODM)",
        "description": "Bag dimensions and storage capacity are customizable to your product range and target packing volume; final measurements are confirmed on the PPS sample.",
        "options": [
          "Custom dimensions",
          "Custom capacity"
        ]
      },
      {
        "title": "Optional Mini Electric Pump",
        "description": "The bag is compatible with an optional mini electric pump for faster vacuum evacuation; pump specification, plug type and packaging bundling are confirmed at PPS.",
        "options": [
          "Bag only",
          "Optional mini electric pump bundle"
        ]
      },
      {
        "title": "Fabric & TPU Lamination Colorways",
        "description": "The standard build is heavy-duty ripstop nylon with dual-sided TPU lamination; Black and Grey are standard swatches, and custom Pantone colors are available for OEM, matched against physical swatches at PPS.",
        "options": [
          "Black",
          "Grey",
          "Custom Pantone color"
        ]
      },
      {
        "title": "Heavy-Duty Airtight Waterproof Zipper",
        "description": "A heavy-duty airtight, waterproof zipper is standard; zipper tape color, puller and end-stop details are confirmed at PPS.",
        "options": [
          "Standard airtight waterproof zipper",
          "Custom zipper tape color",
          "Custom puller"
        ]
      },
      {
        "title": "Logo & Virtual Sampling Confirmation",
        "description": "Logo print, heat transfer or woven label on the front panel; RB26010 artwork, colorway and dimensions are approved digitally before the physical Jiangmen sample.",
        "options": [
          "Logo print",
          "Heat transfer",
          "Woven label",
          "3D mock-up",
          "PPS approval"
        ]
      }
    ],
    "b2bSpecs": [
      {
        "label": "Model / SKU",
        "value": "RB26010"
      },
      {
        "label": "Shell Fabric",
        "value": "Heavy-duty ripstop nylon with dual-sided TPU lamination"
      },
      {
        "label": "Zipper",
        "value": "Heavy-duty airtight, waterproof zipper"
      },
      {
        "label": "Core Function",
        "value": "Vacuum-seal compression · Fully waterproof construction · Optional mini electric pump"
      },
      {
        "label": "Water Resistance",
        "value": "Airtight waterproof construction (third-party lab testing available upon request)"
      },
      {
        "label": "Lining",
        "value": "Unlined (smooth dual-sided TPU interior)"
      },
      {
        "label": "Dimensions / Capacity",
        "value": "Customizable dimensions & capacity (OEM/ODM); final measurements confirmed on the PPS sample"
      },
      {
        "label": "Colors",
        "value": "Black, Grey (Custom Pantone colors available for OEM)"
      },
      {
        "label": "Compliance & Testing",
        "value": "REACH-compliant material review at PPS; third-party lab testing available on request; CPSIA / EN71 testing on request"
      },
      {
        "label": "MOQ & Lead Time",
        "value": "China: 200 pcs / style at Royalbudd Bags (Jiangmen) Co., Ltd., 48-hour 3D and technical review, samples in 7–15 working days; Indonesia: 500 pcs / style at PT Playworks Industry Indonesia (Kawasan Berikat bonded facility, US Section 301-Exempt), production in 30–55 working days after sample approval & deposit"
      }
    ],
    "cartonInfo": {
      "unitsPerCarton": "Flat-packed / Export carton specification finalized per OEM order",
      "cartonSize": "Finalized per OEM order",
      "grossWeight": "Finalized per OEM order",
      "netWeight": "Finalized per OEM order",
      "cartonsPer20GP": "Finalized per OEM order",
      "note": "Bags are flat-packed; export carton specification, weights and 20GP loading are finalized per OEM order after PPS and packaging approval."
    },
    "compliance": [
      "REACH-compliant material review at PPS",
      "Third-party lab testing available upon request",
      "amfori BSCI audited Indonesia facility (Fully Unannounced · Overall Rating B)",
      "CPSIA / EN71 testing on request"
    ],
    "faqs": [
      {
        "question": "What materials is the RB26010 vacuum compression storage bag made from?",
        "answer": "RB26010 is built with heavy-duty ripstop nylon with dual-sided TPU lamination and a heavy-duty airtight, waterproof zipper. Fabric weight, TPU thickness and color are confirmed against a swatch card at PPS."
      },
      {
        "question": "How does the vacuum-seal compression work?",
        "answer": "The airtight, waterproof zipper seals the bag for vacuum-seal compression, and RB26010 is compatible with an optional mini electric pump for rapid air evacuation. Pump specification and packaging bundling are confirmed at PPS."
      },
      {
        "question": "Is the RB26010 fully waterproof?",
        "answer": "Yes. The dual-sided TPU lamination and airtight waterproof zipper form a fully waterproof construction for all-around protection. Third-party lab testing is available upon request, with the test scope confirmed per order."
      },
      {
        "question": "What are the MOQ and lead times for RB26010?",
        "answer": "MOQ is 200 pcs / style at Royalbudd Bags (Jiangmen) Co., Ltd. in Jiangmen, China, with 48-hour 3D and technical review and samples in 7–15 working days. Scaled production runs at PT Playworks Industry Indonesia in Central Java (Kawasan Berikat bonded facility, US Section 301-Exempt) from 500 pcs / style in 30–55 working days after sample approval and deposit; pricing is Custom Quote per BOM."
      },
      {
        "question": "Can dimensions, capacity and colors be customized?",
        "answer": "Yes. Dimensions and capacity are customizable for OEM/ODM programs; standard colors are Black and Grey, and custom Pantone colors are available for OEM. Logo, colorways and packaging are confirmed on a virtual proof before sampling."
      }
    ],
    "quickSpecs": {
      "moq": "200 pcs / style",
      "fabric": "Heavy-duty ripstop nylon with dual-sided TPU lamination",
      "lining": "Unlined (smooth dual-sided TPU interior)",
      "capacity": "Customizable (OEM/ODM)",
      "size": "Customizable dimensions (OEM/ODM)",
      "weight": "–",
      "sampleTime": "7–15 working days",
      "leadTime": "30–55 working days"
    }
  },
];
