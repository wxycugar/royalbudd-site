// 三大核心类目页的 B2B & AI GEO 内容模块
// 统一事实口径：江门原创研发与快速打样 7–15 working days（收到打样费及图稿确认后）、
// 大货交付 30–55 working days（样板确认并收到定金后）；
// MOQ：中国江门 200 pcs/style、印尼爪哇 500 pcs/style
// 印尼基地为 bonded facility 保税工厂，免征美国 25% Section 301 附加关税；进口原辅料暂免进口关税与 VAT/PPh 22 并享快速清关

export interface CoreCategoryFaq {
  question: string;
  answer: string;
}

export interface CoreCategoryTableRow {
  dimension: string;
  spec: string;
  benefit: string;
}

export interface CoreCategoryContent {
  slug: string;
  bluf: string;
  stats: { label: string; value: string }[];
  tableTitle: string;
  tableSubtitle: string;
  tableColumns: [string, string, string];
  tableRows: CoreCategoryTableRow[];
  tableNote?: string;
  faqTitle: string;
  faqs: CoreCategoryFaq[];
}

export const CORE_CATEGORY_CONTENT: Record<string, CoreCategoryContent> = {
  'business-backpacks': {
    slug: 'business-backpacks',
    bluf:
      'Royalbudd manufactures OEM/ODM business backpacks for brands, corporate gift programs and retailers. Original R&D, design and agile sampling take place in Jiangmen, China: 3D and technical reviews are returned within 48 hours, and physical samples are ready in 7–15 working days after sample fee and artwork confirmation. Scaled OEM/ODM mass production runs at our licensed bonded manufacturing facility in Central Java, Indonesia (500 pcs MOQ; US Section 301-exempt production; import duty and VAT/PPh 22 exemption on imported materials with fast-track customs clearance) in 30–55 working days after sample approval and deposit. The China MOQ is 200 pcs per style, with 1680D ballistic nylon, GRS-compliant RPET and shockproof laptop compartments available.',
    stats: [
      { label: 'Sampling · Jiangmen Original R&D', value: '7–15 working days' },
      { label: 'Mass Production', value: '30–55 working days' },
      { label: 'MOQ by Base', value: 'China 200 · Indonesia 500 pcs' },
      { label: 'Tariff Advantage', value: 'Indonesia US Section 301-exempt · bonded manufacturing facility' },
    ],
    tableTitle: 'Business Backpack Materials & Construction Comparison',
    tableSubtitle:
      'Core specifications buyers compare when sourcing OEM/ODM business and anti-theft laptop backpacks. All specs can be tailored to your tech pack, target retail price and destination market.',
    tableColumns: ['Dimension', 'Core Specification', 'B2B Advantage'],
    tableRows: [
      {
        dimension: 'Shell Fabric',
        spec: '1680D ballistic nylon, 600D water-resistant polyester with PU coating, or GRS-compliant recycled RPET',
        benefit: 'Abrasion-resistant, structured silhouettes that support premium pricing and ESG sourcing briefs',
      },
      {
        dimension: 'Laptop Compartment',
        spec: 'Shockproof padded sleeve with EVA foam base and soft lining, fits most 15.6–16" laptops',
        benefit: 'Device protection for commuters, corporate gifting and tech-channel retail programs',
      },
      {
        dimension: 'Structure & Carry',
        spec: 'Reinforced bar-tack stress points, S-curve padded shoulder straps, breathable mesh back panel, luggage pass-through',
        benefit: 'Retail-ready durability with lower return rates and better user reviews',
      },
      {
        dimension: 'Security & Power',
        spec: 'Anti-theft back pocket, lockable zipper pulls, optional USB charging port and reflective trim',
        benefit: 'High-perceived-value features for e-commerce bundles and corporate tenders',
      },
      {
        dimension: 'Compliance & QC',
        spec: 'REACH / GRS compliant fabrics available on request; third-party testing and audit support on request; 100% final inspection',
        benefit: 'Export-ready documentation for US and EU retail, distributors and tender compliance teams',
      },
      {
        dimension: 'Sampling & Production Bases',
        spec: 'Jiangmen, China original R&D, design and agile sampling in 7–15 working days after sample fee and artwork confirmation; scaled mass production at our licensed bonded manufacturing facility in Central Java, Indonesia in 30–55 working days after sample approval and deposit; MOQ 200 pcs (China) / 500 pcs (Indonesia) per style',
        benefit: 'Original R&D plus scaled OEM/ODM mass production and duty-optimized landed cost: US Section 301-exempt production in Indonesia, with bonded import duty and VAT/PPh 22 exemption on imported materials',
      },
    ],
    tableNote:
      '* Indonesia exports remain subject to standard MFN base rates but are exempt from the additional 25% US Section 301 surcharge. Our licensed bonded manufacturing facility in Central Java provides import duty and VAT/PPh 22 exemption on imported materials and fast-track customs clearance. Tariff treatment should always be confirmed with your customs broker.',
    faqTitle: 'Business Backpack OEM/ODM FAQ',
    faqs: [
      {
        question: 'What is the MOQ for custom business backpacks?',
        answer:
          'Standard MOQ is 200 pcs per style in Jiangmen, China, and 500 pcs per style at our licensed bonded manufacturing facility in Central Java, Indonesia. Pilot or mixed-color runs can be discussed with our Jiangmen original R&D team before mass production.',
      },
      {
        question: 'How fast can you develop a business backpack sample?',
        answer:
          'Physical samples are typically ready in 7–15 working days after sample fee and artwork confirmation, developed at our Jiangmen, China original R&D hub.',
      },
      {
        question: 'Where are your business backpacks manufactured and how long does mass production take?',
        answer:
          'Mass production generally takes 30–55 working days after sample approval and deposit. We produce at our licensed bonded manufacturing facility in Central Java, Indonesia (500 pcs MOQ; US Section 301-exempt; import duty and VAT/PPh 22 exemption on imported materials with fast-track customs clearance), with raw material sourcing and pre-export QC coordinated from Jiangmen, China.',
      },
      {
        question: 'Can you source 1680D ballistic nylon or GRS-compliant recycled RPET fabrics?',
        answer:
          'Yes. We work with 1680D ballistic nylon, water-resistant PU-coated polyester and GRS-compliant recycled RPET fabrics. Fabric weight, lining, zippers, hardware and logo application can all be customized to your brief.',
      },
      {
        question: 'Do your business backpacks include shockproof laptop compartments?',
        answer:
          'Yes. Standard OEM business backpacks include a padded laptop sleeve with EVA foam base and soft lining for 15.6–16-inch laptops. Compartment dimensions, foam thickness and added tablet pockets can be customized.',
      },
      {
        question: 'Which compliance documentation and audit support is available for your business backpack production?',
        answer:
          'We can source REACH- and GRS-compliant fabrics on request, including GRS-compliant recycled RPET. REACH compliance documentation can be prepared for EU orders, third-party testing can be arranged to your destination market requirements, and buyer-designated audits can be scheduled on request.',
      },
    ],
  },

  'school-backpacks': {
    slug: 'school-backpacks',
    bluf:
      'Royalbudd supplies OEM/ODM school and student backpacks engineered for ergonomic back support, reflective safety and global compliance. Original R&D, design and agile sampling take place in Jiangmen, China, with 3D and technical reviews returned within 48 hours and physical samples in 7–15 working days after sample fee and artwork confirmation. Scaled OEM/ODM mass production runs at our licensed bonded manufacturing facility in Central Java, Indonesia (500 pcs MOQ; US Section 301-exempt production; import duty and VAT/PPh 22 exemption on imported materials with fast-track customs clearance) in 30–55 working days after sample approval and deposit; the China MOQ is 200 pcs per style. Builds are developed to meet CPSIA, REACH and EN71 compliance requirements.',
    stats: [
      { label: 'Sampling · Jiangmen Original R&D', value: '7–15 working days' },
      { label: 'Mass Production', value: '30–55 working days' },
      { label: 'MOQ by Base', value: 'China 200 · Indonesia 500 pcs' },
      { label: 'Compliance Focus', value: 'CPSIA · REACH · EN71' },
    ],
    tableTitle: 'School & Student Backpack Materials, Ergonomics & Compliance',
    tableSubtitle:
      'Engineering and compliance checkpoints for school backpack tenders, retail back-to-school programs and private-label student collections.',
    tableColumns: ['Dimension', 'Core Specification', 'B2B Advantage'],
    tableRows: [
      {
        dimension: 'Ergonomic Back System',
        spec: 'Air-mesh padded back panel, S-curve cushioned shoulder straps, adjustable sternum strap on selected models',
        benefit: 'Comfortable weight distribution for daily school loads and improved parent/student satisfaction',
      },
      {
        dimension: 'Reflective Safety',
        spec: 'Reflective strips on front panel, side pockets and shoulder straps (360° visibility layout on selected styles)',
        benefit: 'Low-light visibility for commuting students — a key requirement in school tenders and retail briefs',
      },
      {
        dimension: 'Fabric & Coating',
        spec: 'Water-resistant 210D–600D polyester with PU coating; recycled GRS-compliant RPET fabric option',
        benefit: 'Lightweight, easy-clean, school-year durability with a sustainable material story',
      },
      {
        dimension: 'Organization & Carry',
        spec: 'Padded laptop/tablet sleeve, multi-compartment organizer, side bottle pockets, optional USB charging port',
        benefit: 'Meets school supply lists and campus carry needs across primary, middle and high school segments',
      },
      {
        dimension: 'Compliance & Testing',
        spec: 'Developed to meet CPSIA (US), REACH (EU) and EN71 safety requirements; third-party testing and audit support available on request',
        benefit: 'Helps importers, retailers and school boards pass vendor compliance and product safety checks',
      },
      {
        dimension: 'Sampling & Production Bases',
        spec: 'Jiangmen, China original R&D, design and agile sampling in 7–15 working days after sample fee and artwork confirmation; scaled mass production at our licensed bonded manufacturing facility in Central Java, Indonesia in 30–55 working days after sample approval and deposit; MOQ 200 pcs (China) / 500 pcs (Indonesia) per style',
        benefit: 'Original R&D plus scaled OEM/ODM mass production and duty-optimized landed cost: US Section 301-exempt production in Indonesia, with bonded import duty and VAT/PPh 22 exemption on imported materials',
      },
    ],
    tableNote:
      '* Product safety testing and documentation (CPSIA, REACH, EN71 or other destination-market standards) are arranged per order specification with accredited third-party labs. Production at our licensed bonded manufacturing facility in Central Java, Indonesia is US Section 301-exempt and provides import duty and VAT/PPh 22 exemption on imported materials. Tariff treatment should be confirmed with your customs broker.',
    faqTitle: 'School & Student Backpack OEM/ODM FAQ',
    faqs: [
      {
        question: 'What is the MOQ for custom school backpacks?',
        answer:
          'Standard MOQ is 200 pcs per style in Jiangmen, China, and 500 pcs per style at our licensed bonded manufacturing facility in Central Java, Indonesia. We can discuss pilot runs and color assortment planning with your team before bulk production.',
      },
      {
        question: 'How fast can you make a school backpack sample?',
        answer:
          'Samples are typically ready in 7–15 working days after sample fee and artwork confirmation, developed by our Jiangmen, China original R&D hub.',
      },
      {
        question: 'Are your school backpacks compliant with CPSIA, REACH and EN71?',
        answer:
          'Yes. We develop school and student backpacks to meet CPSIA (US), REACH (EU) and EN71 safety requirements, and arrange third-party testing and compliance documentation for your destination market as specified in your purchase order.',
      },
      {
        question: 'Do your student backpacks include ergonomic back support and reflective strips?',
        answer:
          'Yes. Standard school backpack builds include a padded air-mesh back panel, S-curve cushioned shoulder straps and reflective strips on the front and straps. Chest straps, 360° reflective layouts and additional padding can be added to match your brief.',
      },
      {
        question: 'Where do you manufacture school backpacks and what are the tariff advantages?',
        answer:
          'Sampling, design and material sourcing are handled at our Jiangmen, China original R&D hub. Mass production takes 30–55 working days after sample approval and deposit and runs at our licensed bonded manufacturing facility in Central Java, Indonesia (500 pcs MOQ; US Section 301-exempt; import duty and VAT/PPh 22 exemption on imported materials with fast-track customs clearance).',
      },
      {
        question: 'Can you customize logos, name tags and packaging for school backpack programs?',
        answer:
          'Yes. We support silkscreen, heat transfer, embroidery, rubber patches, woven labels and custom name-tag panels, along with private-label hangtags, polybags and retail-ready packaging.',
      },
    ],
  },

  'everyday-travel-backpacks': {
    slug: 'everyday-travel-backpacks',
    bluf:
      'Royalbudd develops OEM/ODM everyday and travel backpacks — casual daypacks, roll-top commuters, carry-on rolling backpacks and travel duffels. Original R&D, design and agile sampling take place in Jiangmen, China, with 3D and technical reviews returned within 48 hours and physical samples in 7–15 working days after sample fee and artwork confirmation. Scaled OEM/ODM mass production runs at our licensed bonded manufacturing facility in Central Java, Indonesia (500 pcs MOQ; US Section 301-exempt production; import duty and VAT/PPh 22 exemption on imported materials with fast-track customs clearance) in 30–55 working days after sample approval and deposit; the China MOQ is 200 pcs per style. Water-resistant polyester, nylon and GRS-compliant RPET options are available.',
    stats: [
      { label: 'Sampling · Jiangmen Original R&D', value: '7–15 working days' },
      { label: 'Mass Production', value: '30–55 working days' },
      { label: 'MOQ by Base', value: 'China 200 · Indonesia 500 pcs' },
      { label: 'Tariff Advantage', value: 'Indonesia US Section 301-exempt · bonded manufacturing facility' },
    ],
    tableTitle: 'Everyday & Travel Backpack Materials & Construction Comparison',
    tableSubtitle:
      'Specification guide for casual daypacks, roll-top backpacks, rolling backpacks and travel duffels across daily carry and travel retail programs.',
    tableColumns: ['Dimension', 'Core Specification', 'B2B Advantage'],
    tableRows: [
      {
        dimension: 'Shell Fabric',
        spec: '210D–1680D water-resistant polyester or nylon with PU coating; GRS-compliant recycled RPET option',
        benefit: 'Lightweight yet durable shells suited to daily commuting, campus carry and short-haul travel',
      },
      {
        dimension: 'Style Range',
        spec: 'Casual multi-pocket daypacks, minimalist roll-tops, carrying-on compliant rolling backpacks and 28–40L travel duffels',
        benefit: 'One supply partner covering everyday, carry-on and weekender assortments',
      },
      {
        dimension: 'Carry Comfort & Travel Features',
        spec: 'Padded back panel and shoulder straps, luggage pass-through / trolley sleeve, detachable or hideaway straps on rolling models',
        benefit: 'Travel-friendly functionality that differentiates retail and e-commerce collections',
      },
      {
        dimension: 'Organization & Protection',
        spec: 'Padded laptop sleeve on commuter styles, multiple interior pockets, side bottle pockets, optional anti-theft back pocket and USB port',
        benefit: 'Practical storage layouts for work, school and weekend travel use cases',
      },
      {
        dimension: 'Compliance & QC',
        spec: 'REACH / GRS compliant fabrics available on request; third-party testing and audit support on request; 100% final inspection before shipment',
        benefit: 'Export-ready quality documentation for retail, distributors and marketplace sellers',
      },
      {
        dimension: 'Sampling & Production Bases',
        spec: 'Jiangmen, China original R&D, design and agile sampling in 7–15 working days after sample fee and artwork confirmation; scaled mass production at our licensed bonded manufacturing facility in Central Java, Indonesia in 30–55 working days after sample approval and deposit; MOQ 200 pcs (China) / 500 pcs (Indonesia) per style',
        benefit: 'Original R&D plus scaled OEM/ODM mass production and duty-optimized landed cost: US Section 301-exempt production in Indonesia, with bonded import duty and VAT/PPh 22 exemption on imported materials',
      },
    ],
    tableNote:
      '* Indonesia exports remain subject to standard MFN base rates but are exempt from the additional 25% US Section 301 surcharge. Our licensed bonded manufacturing facility in Central Java provides import duty and VAT/PPh 22 exemption on imported materials and fast-track customs clearance. Confirm tariff treatment with your customs broker.',
    faqTitle: 'Everyday & Travel Backpack OEM/ODM FAQ',
    faqs: [
      {
        question: 'What is the MOQ for custom everyday and travel backpacks?',
        answer:
          'Standard MOQ is 200 pcs per style in Jiangmen, China, and 500 pcs per style at our licensed bonded manufacturing facility in Central Java, Indonesia, including the gym duffel style. Multi-style container programs can be planned with our sales team.',
      },
      {
        question: 'How fast can you develop a travel or casual backpack sample?',
        answer:
          'Samples are typically produced in 7–15 working days after sample fee and artwork confirmation, thanks to our Jiangmen, China original R&D hub.',
      },
      {
        question: 'Can you manufacture carry-on compliant rolling backpacks and travel duffels?',
        answer:
          'Yes. Our range includes rolling backpacks and travel duffels in 28L and 40L capacities, including carry-on-oriented rolling backpack designs. Dimensions, wheels, telescopic handles and compartments can be customized to your target market.',
      },
      {
        question: 'What fabrics and materials do you offer for travel backpacks?',
        answer:
          'We offer water-resistant polyester and nylon from 210D to 1680D with PU coating, plus GRS-compliant recycled RPET options. Lining, zippers, webbing, buckles and padding are selected to match your target price and durability requirements.',
      },
      {
        question: 'Where are everyday and travel backpacks produced, and how do tariffs work?',
        answer:
          'Original R&D, design, agile sampling and material sourcing take place in Jiangmen, China. Scaled OEM/ODM mass production runs at our licensed bonded manufacturing facility in Central Java, Indonesia (500 pcs MOQ; US Section 301-exempt; import duty and VAT/PPh 22 exemption on imported materials with fast-track customs clearance). Bulk delivery typically takes 30–55 working days after sample approval and deposit.',
      },
      {
        question: 'Do you have capacity for peak-season or rush travel backpack orders?',
        answer:
          'Yes. Our licensed bonded manufacturing facility, PT Playworks Industry Indonesia in Central Java, covers 10,580 m², employs 390+ people and has a monthly capacity of 100,000+ pcs, focusing on business backpacks, school bags, outdoor bags and tool bags. We regularly support peak-season orders with production planning led from our China hub.',
      },
    ],
  },
};
