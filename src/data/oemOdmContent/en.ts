import type { OemOdmSiteContent } from './types';
import { OEM_MEDIA } from './media';

const enContent: OemOdmSiteContent = {
  oemOdm: {
    seo: {
      title: 'OEM & ODM Backpack Manufacturer — China R&D & Indonesia Bulk | Royalbudd',
      description:
        'Royalbudd is an OEM & ODM backpack manufacturer running an 8-step development and handover SOP from Jiangmen, China to PT Playworks Industry Indonesia. Physical samples in 7–15 working days, 200 pcs small-batch MOQ in Jiangmen, and 500+ pcs bonded bulk production in Central Java with AQL 2.5 final inspection.',
      keywords:
        'OEM ODM backpack manufacturer, OEM bag manufacturer, ODM bag manufacturer, backpack OEM China, Indonesia backpack factory, Jiangmen sample room, bag development SOP, sealed sample, PP sample, Kawasan Berikat bag production',
    },
    schema: {
      serviceName: 'OEM & ODM Backpack Manufacturing',
      serviceType: 'OEM/ODM backpack and bag manufacturing',
      description:
        'End-to-end OEM and ODM backpack development from the Jiangmen sample room in China to bonded bulk production at PT Playworks Industry Indonesia in Central Java.',
    },
    breadcrumb: { home: 'Home', current: 'OEM/ODM Manufacturing' },
    hero: {
      eyebrow: 'OEM/ODM · CHINA + INDONESIA',
      titleLead: 'OEM & ODM Backpack Manufacturer',
      titleAccent: 'China R&D & Indonesia Bulk',
      intro: [
        'Royalbudd runs one OEM/ODM workflow from Jiangmen, China to Central Java, Indonesia: your tech pack is developed in our Jiangmen sample room, sealed in triplicate, then handed to the PT Playworks Industry Indonesia bonded line for bulk.',
        'Paper patterns are opened to ≤ ±2 mm, S-shaped shoulder straps and 15.6" / 17" laptop compartments are checked for fit, and every revision is logged before bulk release.',
      ],
      primaryCta: 'Request a Quote →',
      secondaryCta: 'Get a Sample',
      trust: [
        'amfori BSCI Grade B (Unannounced)',
        'Kawasan Berikat Bonded Zone',
        'AQL 2.5 Final Inspection',
        'Jiangmen R&D · Indonesia Bulk',
      ],
      image: {
        ...OEM_MEDIA.oemHero,
        alt: 'Automated cutting table in the Royalbudd Jiangmen sample room with paper pattern strips in the foreground',
        badge: 'Jiangmen Sample Room · Automated Cutting Table',
        fit: 'cover',
      },
    },
    glossary: {
      eyebrow: 'DEFINITIONS',
      title: 'Seven Working Terms Every OEM/ODM Brief Should Use',
      intro:
        'Clear terminology reduces sample rounds and keeps the buyer team, the Jiangmen sample room and the Indonesia line on the same specification.',
      items: [
        {
          term: 'Tech Pack',
          definition:
            'The technical dossier covering dimensions, materials, construction, hardware, logo placement, packaging and target market requirements. It is the reference document for the paper pattern, sample and bulk inspection.',
        },
        {
          term: 'Paper Pattern',
          definition:
            'The full-size paper template cut for each panel of the bag. The sample room uses it to verify proportions, seam allowance and component positions before any fabric is cut.',
        },
        {
          term: 'Prototype',
          definition:
            'The first physical sample made from the paper pattern. It proves silhouette, construction and function, and becomes the basis for fit comments and revisions.',
        },
        {
          term: 'Fit',
          definition:
            'The review of proportions, strap geometry, laptop compartment tolerance and on-body comfort. Fit comments are returned in writing and logged against the sample revision.',
        },
        {
          term: 'Sealed',
          definition:
            'The approved reference sample signed and dated by both buyer and factory. Sealed samples are kept in triplicate so the sample room, the Indonesia line and the buyer share one physical standard.',
        },
        {
          term: 'PP Sample',
          definition:
            'The pre-production sample made on the bulk production line using bulk materials. Bulk cutting starts only after the buyer signs off the PP sample.',
        },
        {
          term: 'Components & Trims',
          definition:
            'Zippers, pulls, buckles, D-rings, webbing, lining, foam, labels and packaging. Each item is confirmed on the bill of materials and on the sealed sample.',
        },
      ],
    },
    sop: {
      eyebrow: '8-STEP DEVELOPMENT & HANDOVER SOP',
      title: 'From Tech Pack to Bulk Release in Eight Controlled Steps',
      intro:
        'Steps 1–6 are completed in Jiangmen, China. Steps 7–8 run at PT Playworks Industry Indonesia in Central Java under the same sealed sample and specification.',
      jiangmenLabel: 'Jiangmen, China · Steps 1–6',
      indonesiaLabel: 'Central Java, Indonesia · Steps 7–8',
      steps: [
        {
          step: '01',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Development',
          title: 'Line Art & Specification Confirmation',
          description:
            'We review your tech pack, reference images or sketches and confirm dimensions, target materials, logo method, packaging and target market. Open questions are closed before pattern making so the paper pattern is cut once, not re-cut later.',
        },
        {
          step: '02',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Pattern Room',
          title: 'Paper Pattern & Tolerance Check',
          description:
            'The pattern maker opens the paper pattern from the confirmed line art. Tolerance is controlled to ≤ ±2 mm on key panels. S-shaped shoulder straps are checked for curve symmetry and anchor points; 15.6" and 17" laptop compartments are checked for internal width, depth and corner clearance before cutting.',
        },
        {
          step: '03',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Materials',
          title: 'Material Sourcing & Preparation',
          description:
            'Shell fabric, lining, foam, webbing, zippers and hardware are sourced to the approved bill of materials. Swatches are matched against the tech pack and prepared for the sample room; long-lead or custom components are flagged before sampling starts.',
        },
        {
          step: '04',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Sampling',
          title: 'First Sample & Tooling',
          description:
            'The first physical prototype is completed in 7–15 working days after sample fee and artwork confirmation. Where custom hardware or a logo mold is required, tooling takes 15–20 working days; the sample schedule is aligned to the tooling date.',
        },
        {
          step: '05',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Revision Loop',
          title: 'Revision Loop & Fit Review',
          description:
            'You review the sample against the tech pack and return one consolidated comment sheet. The sample room adjusts pattern, fit, strap geometry, pocket depth, logo position or trims and produces the next sample. Each revision is numbered and recorded.',
        },
        {
          step: '06',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Sealed Sample',
          title: 'Sealed Sample & Small-Batch Support',
          description:
            'The approved sample is signed and sealed in triplicate: one set stays in Jiangmen, one travels to Indonesia, one goes to the buyer. Jiangmen also supports small-batch production from 200 pcs per style for pilot runs, color tests and launch orders.',
        },
        {
          step: '07',
          location: 'indonesia',
          stageLabel: 'Indonesia · PP Sample',
          title: 'Bonded Line PP Sample',
          description:
            'PT Playworks Industry Indonesia cuts the PP sample on the bulk production line using bulk materials, not sample-room stock. The PP sample is checked against the sealed sample, approved specification and logo placement, then sent to the buyer for written sign-off.',
        },
        {
          step: '08',
          location: 'indonesia',
          stageLabel: 'Indonesia · Bulk & Inspection',
          title: 'Bulk Production, AQL 2.5 & Archiving',
          description:
            'Bulk production starts only after PP approval and deposit. Lead time is 30–55 working days for 500+ pcs per style. Final inspection follows AQL 2.5; inspection records, sealed sample references and carton data are archived for traceability.',
        },
      ],
    },
    gallery: {
      eyebrow: 'JIANGMEN SAMPLE ROOM',
      title: 'Inside the Jiangmen Sample Room',
      intro:
        'Real photographs from our Jiangmen base: industrial sample sewing, fine component assembly, CAD pattern making and automated cutting.',
      items: [
        {
          ...OEM_MEDIA.oemGallery[0],
          label: 'Sample Sewing',
          alt: 'Sample room seamstress sewing a blue bag panel on an industrial sewing machine in Jiangmen',
          caption: 'Single-piece sample construction on an industrial sewing machine',
        },
        {
          ...OEM_MEDIA.oemGallery[1],
          label: 'Component Assembly',
          alt: 'Close-up of zipper and edge binding work on a bag prototype in the Jiangmen sample room',
          caption: 'Zipper, binding and edge finishing checked on the prototype',
        },
        {
          ...OEM_MEDIA.oemGallery[2],
          label: 'CAD Pattern Making',
          alt: 'Pattern maker working on a bag CAD pattern at a computer workstation in the Jiangmen sample room',
          caption: 'Digital pattern development and grading at the CAD workstation',
        },
      ],
    },
    matrix: {
      eyebrow: 'RESPONSIBILITY MATRIX',
      title: 'Who Owns Each Stage',
      intro:
        'A clear handover boundary keeps the Jiangmen sample room and the Indonesia line accountable to one specification.',
      columns: ['Stage', 'Jiangmen, China', 'Central Java, Indonesia', 'Buyer'],
      rows: [
        {
          stage: 'Tech pack intake & specification',
          jiangmen: 'Reviews drawings, BOM and target market; returns 3D and technical comments within 48 hours',
          indonesia: 'Receives the approved specification after sealed sample',
          buyer: 'Supplies tech pack and target market requirements',
        },
        {
          stage: 'Pattern making & sample room',
          jiangmen: 'Opens paper pattern to ≤ ±2 mm; builds the 7–15 working day prototype; runs the revision loop',
          indonesia: '—',
          buyer: 'Returns one consolidated fit and artwork comment sheet',
        },
        {
          stage: 'Material sourcing & swatches',
          jiangmen: 'Sources shell, lining, hardware and trims to the BOM; prepares swatches',
          indonesia: 'Confirms bulk material availability with Jiangmen',
          buyer: 'Approves material swatches',
        },
        {
          stage: 'Sealed sample',
          jiangmen: 'Keeps seal set 1 and the sample-room master',
          indonesia: 'Keeps seal set 2 as the line reference',
          buyer: 'Keeps seal set 3 and signs approval',
        },
        {
          stage: 'PP sample',
          jiangmen: 'Transfers specification and material standard',
          indonesia: 'Cuts the PP sample on the bulk line with bulk materials; sends it for sign-off',
          buyer: 'Signs the PP sample before bulk cutting',
        },
        {
          stage: 'Bulk production',
          jiangmen: 'Coordinates buyer updates and export documents',
          indonesia: 'Runs 500+ pcs per style in 30–55 working days after PP approval and deposit',
          buyer: 'Confirms order, deposit and shipping schedule',
        },
        {
          stage: 'Final inspection & records',
          jiangmen: 'Coordinates export documentation and buyer updates',
          indonesia: 'Runs AQL 2.5 final inspection; archives inspection and carton records',
          buyer: 'Receives inspection report and shipping documents',
        },
      ],
    },
    exceptions: {
      eyebrow: 'EXCEPTION HANDLING',
      title: 'Three Rules That Keep a Defect Off the Bulk Line',
      intro:
        'When a sample or material deviates from the sealed standard, the process pauses until the deviation is resolved in writing.',
      items: [
        {
          number: '01',
          title: 'Tolerance or Fit Deviation',
          description:
            'If a key panel exceeds ≤ ±2 mm or an S-shaped strap or laptop compartment does not fit the confirmed device, cutting stops, the paper pattern is corrected and a new sample is submitted before approval.',
        },
        {
          number: '02',
          title: 'Material or Component Substitution',
          description:
            'If a shell, lining, zipper or hardware lot differs from the approved swatch, the line does not substitute silently. The buyer receives the alternative swatch and a new PP sample is made before bulk release.',
        },
        {
          number: '03',
          title: 'Bulk Inspection Discrepancy',
          description:
            'If AQL 2.5 final inspection finds a defect, the batch is held, sorted and reworked or replaced. Root cause is traced to the responsible operation, corrective action is recorded, and shipping is released only after re-inspection.',
        },
      ],
    },
    attachments: {
      eyebrow: 'DELIVERY PACK',
      title: 'Five Documents Delivered With Every Handover',
      intro:
        'Each handover between Jiangmen and Indonesia, and between Royalbudd and the buyer, carries the same five records.',
      items: [
        {
          number: '01',
          title: 'Approved Sealed Sample & Measurement Sheet',
          description:
            'Signed physical reference, key dimensions and tolerance record kept in triplicate.',
        },
        {
          number: '02',
          title: 'Tech Pack & Bill of Materials',
          description:
            'Final construction, material, hardware, logo and packaging specification with approved swatches.',
        },
        {
          number: '03',
          title: 'Sample Comment Log & Revision Record',
          description:
            'Numbered comments, factory responses and the sample round in which each item was closed.',
        },
        {
          number: '04',
          title: 'PP Sample Approval & Production Schedule',
          description:
            'Signed PP sample record, bulk quantity, production start and the 30–55 working day schedule.',
        },
        {
          number: '05',
          title: 'AQL 2.5 Inspection Report & Carton Data',
          description:
            'Final inspection result, sampling record, carton dimensions, quantity and shipping marks.',
        },
      ],
    },
    endorsement: {
      eyebrow: 'PRODUCTION LEADERSHIP',
      quote:
        'A sealed sample is a promise. If the paper pattern, the strap curve or the laptop compartment is off by two millimetres, the bulk line will repeat that error thousands of times. Our job is to catch it in Jiangmen before the order moves to Indonesia.',
      name: 'Han Yuquan',
      role: 'General Manager · 28 Years in Bag Manufacturing (China & Indonesia)',
      linkLabel: 'View Han Yuquan’s full profile →',
      href: '/authors/han-yuquan/',
    },
    faq: {
      eyebrow: 'OEM/ODM FAQ',
      title: 'Buyer Questions on Development & Handover',
      items: [
        {
          question: 'What is the difference between OEM and ODM at Royalbudd?',
          answer:
            'OEM starts from your tech pack, brand requirements and approved specification; ODM starts from an existing Royalbudd style that is modified for your logo, colorway, material, lining or packaging. Both routes use the same Jiangmen sample room, sealed sample and Indonesia bulk handover.',
        },
        {
          question: 'How long do sampling and bulk production take?',
          answer:
            'Physical samples take 7–15 working days after sample fee and artwork confirmation; custom hardware or logo tooling takes 15–20 working days. Bulk production takes 30–55 working days after PP sample approval and deposit at 500+ pcs per style.',
        },
        {
          question: 'What is the MOQ in Jiangmen and Indonesia?',
          answer:
            'Jiangmen supports small-batch runs from 200 pcs per style for pilots, color tests and launch orders. Indonesia mass production starts from 500 pcs per style at our licensed Kawasan Berikat bonded facility.',
        },
        {
          question: 'How do you control quality across two countries?',
          answer:
            'The sealed sample is kept in triplicate in Jiangmen, Indonesia and with the buyer. Indonesia cuts a PP sample on the bulk line using bulk materials, and final inspection follows AQL 2.5 with records archived for traceability.',
        },
      ],
    },
  },

  backpackManufacturer: {
    seo: {
      title: 'Custom Backpack Manufacturer — China R&D & Indonesia Factory | Royalbudd',
      description:
        'Custom backpack manufacturer and OEM backpack manufacturer with a private label backpack manufacturer workflow across a China backpack factory and an Indonesia backpack manufacturer base. Small batch backpack manufacturer runs from 200 pcs, 7–15 working day samples, and laptop, business, commuter, travel, daypack and RPET backpack programs with fabric from GRS-compliant suppliers.',
      keywords:
        'backpack manufacturer, backpack manufacturers, custom backpack manufacturer, oem backpack manufacturer, private label backpack manufacturer, backpack factory, backpack manufacturer china, indonesia backpack manufacturer, small batch backpack manufacturer, laptop backpack manufacturer, business backpack manufacturer, commuter backpack manufacturer, travel backpack manufacturer, daypack manufacturer, rpet backpack manufacturer',
    },
    schema: {
      serviceName: 'Custom Backpack Manufacturing',
      serviceType: 'OEM/ODM custom backpack manufacturing',
      description:
        'Custom backpack development and manufacturing for brands, retailers and distributors, from Jiangmen R&D sampling in China to bonded bulk production at PT Playworks Industry Indonesia.',
    },
    breadcrumb: { home: 'Home', current: 'Backpack Manufacturer' },
    hero: {
      eyebrow: 'CUSTOM BACKPACK MANUFACTURER · CHINA + INDONESIA',
      titleLead: 'Custom Backpack Manufacturer',
      titleAccent: 'China R&D & Indonesia Factory',
      intro: [
        'Royalbudd is a custom backpack manufacturer and OEM backpack manufacturer working with brands, retailers and distributors that need a reliable private label backpack manufacturer. As a backpack manufacturer China buyers use for development and a small batch backpack manufacturer for launches, we connect a Jiangmen backpack factory sample room with an Indonesia backpack manufacturer base in Central Java.',
        'Our range covers laptop backpack manufacturer programs, business backpack manufacturer lines, commuter backpack manufacturer styles, travel backpack manufacturer collections, daypack manufacturer ranges and RPET backpack manufacturer options using fabric from GRS-compliant suppliers. For brands comparing backpack manufacturers, one sealed sample governs both bases.',
      ],
      primaryCta: 'Request a Quote →',
      secondaryCta: 'Get a Sample',
      trust: [
        'amfori BSCI Grade B (Unannounced)',
        'Kawasan Berikat Bonded Zone',
        'AQL 2.5 Final Inspection',
        'Jiangmen R&D · Indonesia Bulk',
      ],
      image: {
        ...OEM_MEDIA.backpackHero,
        alt: 'Royalbudd backpack production workshop with finished backpacks on inspection tables',
        badge: 'Backpack Production Workshop · China + Indonesia',
        fit: 'cover',
      },
    },
    stats: {
      eyebrow: 'CAPACITY & MOQ AT A GLANCE',
      title: 'Two Bases, One Production Standard',
      intro:
        'A China backpack factory for agile development and small batches, paired with a bonded Indonesia backpack manufacturer base for scaled programs.',
      items: [
        { value: '200 pcs', label: 'MOQ per style · Jiangmen small-batch line' },
        { value: '500 pcs', label: 'MOQ per style · Indonesia bonded mass production' },
        { value: '7–15', label: 'Working days · physical sample after fee and artwork confirmation' },
        { value: '30–55', label: 'Working days · bulk after PP approval and deposit' },
        { value: '100,000+', label: 'pcs monthly capacity · Central Java facility' },
        { value: '10,580 m²', label: 'PT Playworks Industry Indonesia · 390+ employees' },
      ],
    },
    categories: {
      eyebrow: 'BACKPACK CATEGORIES',
      title: 'Four Backpack Programs We Build Every Week',
      intro:
        'From structured business packs to recycled RPET roll-tops, each program is developed by the same sample room and transferred to the same bonded line.',
      items: [
        {
          tag: 'Business',
          title: 'Business & Laptop Backpacks',
          description:
            'As a business backpack manufacturer and laptop backpack manufacturer, we build structured business packs with padded 15.6" and 17" laptop compartments, anti-theft pockets and clean front panels for logo application.',
          linkLabel: 'Explore business backpacks →',
          href: '/products/business-backpacks/',
        },
        {
          tag: 'Commuter',
          title: 'Commuter & Everyday Daypacks',
          description:
            'As a commuter backpack manufacturer and daypack manufacturer, we develop lightweight daypacks, roll-tops and multi-compartment packs with water-resistant shells, organizer pockets and luggage straps.',
          linkLabel: 'Explore everyday & travel backpacks →',
          href: '/products/everyday-travel-backpacks/',
        },
        {
          tag: 'Travel',
          title: 'Travel & Rolling Backpacks',
          description:
            'As a travel backpack manufacturer, we build large-capacity travel packs, carry-on rolling backpacks and duffels with reinforced bases, lockable zippers and trolley sleeves.',
          linkLabel: 'Explore everyday & travel backpacks →',
          href: '/products/everyday-travel-backpacks/',
        },
        {
          tag: 'RPET',
          title: 'Recycled RPET Backpacks',
          description:
            'As an rpet backpack manufacturer, we produce roll-top and commuter packs in recycled RPET fabric from GRS-compliant suppliers, with recycled content and transaction documentation confirmed at PP approval.',
          linkLabel: 'Explore RPET styles →',
          href: '/products/everyday-travel-backpacks/',
        },
      ],
      note: 'School and student backpack programs are covered on our dedicated school backpack manufacturer page.',
      noteLinkLabel: 'School backpack manufacturer →',
      noteLinkHref: '/school-backpack-manufacturer/',
    },
    customization: {
      eyebrow: 'MATERIALS, HARDWARE & BRANDING',
      title: 'Built to Your Bill of Materials',
      intro:
        'Every shell, lining, zipper, logo method and packaging detail is confirmed on a virtual proof and a sealed sample before bulk materials are ordered.',
      groups: [
        {
          title: 'Shell Fabrics',
          description:
            'Waterproof polyester, 210D / 420D / 600D / 1680D nylon, Oxford cloth, canvas, vegan PU leather and recycled RPET from GRS-compliant suppliers.',
          options: ['Waterproof polyester', 'Nylon 210D–1680D', 'Oxford & canvas', 'RPET from GRS-compliant suppliers'],
        },
        {
          title: 'Lining & Padding',
          description:
            '210D polyester or RPET lining, EVA and PE foam, mesh back panels, padded laptop sleeves and base boards matched to the load of the bag.',
          options: ['210D polyester lining', 'RPET lining', 'EVA / PE foam', 'Padded laptop sleeve'],
        },
        {
          title: 'Hardware & Zippers',
          description:
            'YKK or SBS zipper chains, custom pulls, buckles, D-rings, snap hooks, magnetic snaps and luggage straps selected for target price and durability.',
          options: ['YKK / SBS zippers', 'Custom zipper pulls', 'Buckles & D-rings', 'Luggage strap'],
        },
        {
          title: 'Logo & Branding',
          description:
            'Metal plate, silkscreen, embroidery, rubber patch, woven label, heat transfer, embossing and custom lining print, confirmed on a virtual proof before the sample.',
          options: ['Metal plate', 'Silkscreen / heat transfer', 'Embroidery', 'Rubber patch / woven label'],
        },
        {
          title: 'Size & Fit',
          description:
            'Custom dimensions, laptop sleeve tolerance, strap geometry and compartment layout tuned to your device and target market.',
          options: ['Custom dimensions', '15.6" / 17" laptop fit', 'Strap geometry', 'Compartment layout'],
        },
        {
          title: 'Packaging',
          description:
            'Polybag, hangtag, woven care label, gift box, retail carton and shipping marks prepared to your retail or e-commerce requirement.',
          options: ['Polybag / hangtag', 'Care label', 'Gift box', 'Retail carton'],
        },
      ],
    },
    dualBase: {
      eyebrow: 'JIANGMEN VS INDONESIA',
      title: 'Choose the Base That Fits Your Order',
      intro:
        'Both bases work to one sealed sample, one bill of materials and one quality standard. The order profile decides where production runs.',
      columns: ['Dimension', 'Jiangmen, China', 'Central Java, Indonesia'],
      rows: [
        {
          dimension: 'Role',
          china: 'Original R&D, design and high-end small-batch production',
          indonesia: 'Scaled OEM/ODM mass production at PT Playworks Industry Indonesia',
        },
        {
          dimension: 'MOQ',
          china: '200 pcs per style',
          indonesia: '500 pcs per style',
        },
        {
          dimension: 'Sampling',
          china: 'Physical samples in 7–15 working days after sample fee and artwork confirmation',
          indonesia: 'PP sample cut on the bulk line from bulk materials',
        },
        {
          dimension: 'Bulk lead time',
          china: 'Small-batch runs confirmed per order',
          indonesia: '30–55 working days after PP approval and deposit',
        },
        {
          dimension: 'Trade status',
          china: 'China-origin goods at standard MFN rates',
          indonesia: 'Licensed Kawasan Berikat bonded facility; US Section 301-exempt production',
        },
        {
          dimension: 'Best for',
          china: 'Pilot runs, color tests, launch orders and custom development',
          indonesia: 'Volume programs for US, EU and global retail',
        },
      ],
      note: 'Your customs broker should confirm HS classification and current duty treatment for each destination market before shipment.',
    },
    qc: {
      eyebrow: 'FOUR-LAYER QUALITY CONTROL',
      title: 'IQC · IPQC · FQC · OQC',
      intro:
        'Quality is checked at four gates from incoming materials to packed cartons, with records linked back to the sealed sample.',
      stages: [
        {
          code: 'IQC',
          title: 'Incoming Material Inspection',
          description:
            'Fabric width, weight, color, coating, zipper and hardware lots are checked against approved swatches before cutting.',
        },
        {
          code: 'IPQC',
          title: 'In-Process Inspection',
          description:
            'Cut panels, stitch density, seam strength, strap anchoring, logo placement and hardware riveting are checked on the line.',
        },
        {
          code: 'FQC',
          title: 'Final Quality Control',
          description:
            'Finished bags are checked for appearance, dimensions, function, labels and packing before final sampling.',
        },
        {
          code: 'OQC',
          title: 'Outgoing Quality Control',
          description:
            'AQL 2.5 final inspection is performed on packed cartons; results, carton data and sealed sample references are archived.',
        },
      ],
    },
    products: {
      eyebrow: 'FEATURED ACTIVE STYLES',
      title: 'Backpack Models Ready for Customization',
      intro:
        'These four active styles are developed for OEM/ODM programs and can be customized in material, color, logo, lining and packaging.',
      linkLabel: 'View style details →',
      items: [
        {
          sku: 'RB-BP-004',
          title: 'RB-BP-004 Multi-Compartment Commuter Laptop Backpack',
          description:
            'Waterproof polyester, raised 3D front zip pocket, dual side pockets and a wide-opening main compartment. Five colors and custom size.',
          image: OEM_MEDIA.products['RB-BP-004'].image,
          imageAlt: 'RB-BP-004 black multi-compartment commuter laptop backpack on a white background',
          width: OEM_MEDIA.products['RB-BP-004'].width,
          height: OEM_MEDIA.products['RB-BP-004'].height,
          href: '/products/p/waterproof-business-laptop-backpack-rb-bp-004/',
          tags: ['Business', 'Laptop'],
        },
        {
          sku: 'RB-BP-001',
          title: 'RB-BP-001 Waterproof Business Laptop Backpack',
          description:
            'Minimalist black business pack with side carry handle, rear luggage strap and a large-opening main compartment with multi-compartment organization.',
          image: OEM_MEDIA.products['RB-BP-001'].image,
          imageAlt: 'RB-BP-001 black waterproof business laptop backpack on a white background',
          width: OEM_MEDIA.products['RB-BP-001'].width,
          height: OEM_MEDIA.products['RB-BP-001'].height,
          href: '/products/p/waterproof-business-laptop-backpack-rb-bp-001/',
          tags: ['Business', 'Commute'],
        },
        {
          sku: 'RB-WM-001',
          title: 'RB-WM-001 Women’s Flap Business Laptop Backpack',
          description:
            'Smooth vegan PU leather, metal clasp flap and a slim commuter silhouette in four colors, with optional lining upgrade.',
          image: OEM_MEDIA.products['RB-WM-001'].image,
          imageAlt: 'RB-WM-001 women’s flap business laptop backpack in brown vegan PU leather',
          width: OEM_MEDIA.products['RB-WM-001'].width,
          height: OEM_MEDIA.products['RB-WM-001'].height,
          href: '/products/p/womens-laptop-backpack-rb-wm-001/',
          tags: ['Business', 'Vegan PU'],
        },
        {
          sku: 'RB-RP-001',
          title: 'RB-RP-001 Large-Capacity Roll-Top RPET Backpack',
          description:
            'Roll-top commuter pack made with RPET from GRS-compliant suppliers, with front bungee drawcord storage and four colorways.',
          image: OEM_MEDIA.products['RB-RP-001'].image,
          imageAlt: 'RB-RP-001 large-capacity roll-top RPET backpack on a white background',
          width: OEM_MEDIA.products['RB-RP-001'].width,
          height: OEM_MEDIA.products['RB-RP-001'].height,
          href: '/products/p/large-capacity-rpet-backpack-rb-rp-001/',
          tags: ['RPET', 'Commute'],
        },
      ],
    },
    faq: {
      eyebrow: 'BACKPACK MANUFACTURING FAQ',
      title: 'Questions Buyers Ask Before Placing an Order',
      items: [
        {
          question: 'What is your MOQ as a custom backpack manufacturer?',
          answer:
            'Jiangmen supports 200 pcs per style for small-batch runs and pilot orders. Indonesia mass production starts at 500 pcs per style after PP sample approval, with 30–55 working days lead time.',
        },
        {
          question: 'Can you produce private label backpacks from our tech pack?',
          answer:
            'Yes. We work as an OEM backpack manufacturer and private label backpack manufacturer from your tech pack, artwork or reference sample. The Jiangmen sample room returns 3D and technical comments within 48 hours and completes physical samples in 7–15 working days after sample fee and artwork confirmation.',
        },
        {
          question: 'Which materials and logos can you customize?',
          answer:
            'Shell fabrics include waterproof polyester, nylon, Oxford, canvas, vegan PU leather and RPET from GRS-compliant suppliers. Logo methods include metal plate, silkscreen, embroidery, rubber patch, woven label and heat transfer; all are confirmed on a virtual proof before sampling.',
        },
        {
          question: 'Do you offer small-batch and low-MOQ backpack production?',
          answer:
            'Yes. As a small batch backpack manufacturer, we support 200 pcs per style in Jiangmen for pilot, color-test and launch orders, then scale to 500+ pcs per style at our bonded facility in Central Java, Indonesia.',
        },
      ],
    },
  },

  schoolBackpackManufacturer: {
    seo: {
      title: 'School Backpack Manufacturer — Ergonomic OEM & ODM Bags | Royalbudd',
      description:
        'Ergonomic school backpack manufacturer and school bag manufacturer offering custom school backpacks with logo for primary, middle school, high school and college programs. As a bookbag manufacturer and kids backpack manufacturer, we serve college backpack supplier requirements from Jiangmen sampling to Indonesia bonded production: 200 pcs MOQ, 7–15 working day samples, 30–55 working day bulk.',
      keywords:
        'school backpack manufacturer, school bag manufacturer, bookbag manufacturer, ergonomic school backpack manufacturer, custom school backpacks with logo, kids backpack manufacturer, college backpack supplier, student backpack OEM, school backpack Indonesia',
    },
    schema: {
      serviceName: 'School & Student Backpack Manufacturing',
      serviceType: 'OEM/ODM school, student and kids backpack manufacturing',
      description:
        'Ergonomic school backpack development and production for primary, middle school, high school and college programs, from Jiangmen sampling to bonded bulk production in Indonesia.',
    },
    breadcrumb: { home: 'Home', current: 'School Backpack Manufacturer' },
    hero: {
      eyebrow: 'SCHOOL & STUDENT BACKPACKS · OEM/ODM',
      titleLead: 'School Backpack Manufacturer',
      titleAccent: 'Ergonomic OEM & ODM Bags',
      intro: [
        'Royalbudd is a school backpack manufacturer and school bag manufacturer developing ergonomic school backpacks for primary, middle school, high school and college programs. As an ergonomic school backpack manufacturer, a bookbag manufacturer and a kids backpack manufacturer, we support custom school backpacks with logo, name tags and age-specific fit.',
        'For education tenders, campus retail and college backpack supplier programs, sampling runs in Jiangmen in 7–15 working days and bulk production runs at our Kawasan Berikat bonded facility in Central Java, Indonesia.',
      ],
      primaryCta: 'Request a Quote →',
      secondaryCta: 'Get a Sample',
      trust: [
        'amfori BSCI Grade B (Unannounced)',
        'Kawasan Berikat Bonded Zone',
        'AQL 2.5 Final Inspection',
        'Jiangmen R&D · Indonesia Bulk',
      ],
      image: {
        ...OEM_MEDIA.schoolHero,
        alt: 'Pink multi-pocket student backpack from Royalbudd shown in full on a light grey background',
        badge: 'BP26001 · Student Backpack Style',
        fit: 'contain',
        bgClass: 'bg-[#f5f5f5]',
      },
    },
    season: {
      eyebrow: 'BACK-TO-SCHOOL PLANNING',
      title: 'MOQ & Production Timing for School Programs',
      intro:
        'Back-to-school orders are tied to a fixed shelf date. Plan sampling, bulk production and sea freight together so the delivery window is protected.',
      items: [
        { value: '200 pcs', label: 'MOQ per style · Jiangmen small-batch line' },
        { value: '500 pcs', label: 'MOQ per style · Indonesia bonded mass production' },
        { value: '7–15', label: 'Working days · physical sample after fee and artwork confirmation' },
        { value: '30–55', label: 'Working days · bulk after PP approval and deposit' },
        { value: '90–120 days', label: 'Recommended planning window before shelf date, including sampling, production and sea freight' },
      ],
      note:
        'Final MOQ and schedule are confirmed against your style, colorway count and artwork scope at PP approval.',
    },
    ageMatrix: {
      eyebrow: 'SCHOOL AGE-STAGE MATRIX',
      title: 'Three Student Segments, One Development Workflow',
      intro:
        'Frame size, strap geometry, laptop sleeve dimensions and compartment layout are tuned to the student age group while the paper pattern, sealing and PP process stay the same.',
      items: [
        {
          stage: 'Primary School',
          title: 'Lightweight & Easy to Handle',
          description:
            'Smaller frames, simple closures, easy-clean fabric and reflective details for younger students.',
          features: ['Lightweight body', 'Reflective strips', 'Easy-clean fabric', 'Simple closures'],
        },
        {
          stage: 'Middle & High School',
          title: 'Laptop Protection & Daily Capacity',
          description:
            'Padded 15.6" laptop sleeve, multi-compartment organizer, reinforced base and a comfortable back panel for daily school loads.',
          features: ['15.6" padded sleeve', 'Multi-compartment organizer', 'Reinforced base', 'Ergonomic back panel'],
        },
        {
          stage: 'College & Campus',
          title: 'Commuter Features & Larger Loads',
          description:
            '15.6"–17" laptop fit, USB pass-through option, luggage strap and a larger main compartment for campus and short travel.',
          features: ['15.6"–17" laptop fit', 'USB pass-through option', 'Luggage strap', 'Large main compartment'],
        },
      ],
      linkLabel: 'Browse school & student backpacks →',
      linkHref: '/products/school-backpacks/',
    },
    features: {
      eyebrow: 'ERGONOMICS & DURABILITY',
      title: 'Built for Daily School Loads',
      intro:
        'Each ergonomic detail is matched to the student age group and confirmed on the sealed sample before bulk production.',
      items: [
        {
          title: 'S-Shaped Shoulder Straps',
          description:
            'Curved straps follow the shoulder contour and distribute load across a wider contact area; anchor points are bar-tack reinforced.',
        },
        {
          title: '3D Breathable Back Panel',
          description:
            'Air-mesh channels and foam padding keep the back cooler; the panel is shaped to sit flat against the student’s back.',
        },
        {
          title: 'Sternum Strap & Load Control',
          description:
            'An adjustable chest strap stabilizes the bag during walking and cycling; compression straps can be added to control the load.',
        },
        {
          title: 'Reflective Safety Details',
          description:
            'Reflective strips or piping can be placed on the front, side panels and shoulder straps for low-light visibility.',
        },
        {
          title: 'Abrasion-Resistant Reinforced Base',
          description:
            'Heavy-duty bottom fabric and reinforced corners protect the bag from desk, floor and pavement wear.',
        },
        {
          title: 'Zipper Life & Colorfastness',
          description:
            'Zipper cycling, pull strength, stitch density and fabric colorfastness are checked against the approved sample before bulk release.',
        },
      ],
      note:
        'Material and finished-product testing for your target market can be arranged with third-party laboratories; test scope is confirmed with your order specification.',
    },
    branding: {
      eyebrow: 'SCHOOL CREST & CUSTOMIZATION',
      title: 'School Identity on Every Detail',
      intro:
        'School crests, house colors and program labels are applied with methods that match the target price and the care requirement of the fabric.',
      groups: [
        {
          title: 'School Crest & Logo',
          description:
            'Embroidery, woven badge, rubber or silicone patch, metal plate and silkscreen on the front panel, shoulder strap or side tab.',
          options: ['Embroidery', 'Woven badge', 'Rubber or silicone patch', 'Metal plate'],
        },
        {
          title: 'Name Tag & Lining',
          description:
            'Printed name-tag panel, subject organizer print, custom lining color and RPET lining from GRS-compliant suppliers.',
          options: ['Name-tag panel', 'Subject organizer print', 'Custom lining color', 'RPET lining from GRS-compliant suppliers'],
        },
        {
          title: 'Colors & Fabric',
          description:
            'Water-resistant polyester and nylon in school colors; color matching is confirmed on fabric swatches before the sample.',
          options: ['Water-resistant polyester', 'Nylon', 'School color matching', 'Fabric swatch approval'],
        },
        {
          title: 'Zippers, Pulls & Accessories',
          description:
            'Branded zipper pulls, YKK or SBS zipper chains, buckles, reflective strips and locks selected to the target price.',
          options: ['Branded zipper pulls', 'YKK / SBS zippers', 'Reflective strips', 'Buckles & locks'],
        },
        {
          title: 'Packaging & Hangtags',
          description:
            'Polybag, hangtag, size sticker, retail carton and shipping marks for school retail or tender delivery.',
          options: ['Polybag', 'Hangtag & size sticker', 'Retail carton', 'Shipping marks'],
        },
      ],
    },
    process: {
      eyebrow: 'JIANGMEN SAMPLING · INDONESIA BULK',
      title: 'From School Brief to Back-to-School Delivery',
      intro:
        'The same sealed sample controls the Jiangmen sample room and the Indonesia bonded line, so a school program scales without re-specifying the bag.',
      steps: [
        {
          number: '01',
          title: 'Tech Pack & Age Brief',
          description:
            'Confirm student age group, target market, laptop size, fabric, logo and compliance scope. Jiangmen returns 3D and technical comments within 48 hours.',
        },
        {
          number: '02',
          title: 'Paper Pattern & Fit Sample',
          description:
            'The sample room opens the paper pattern to ≤ ±2 mm, checks S-shaped straps, back panel and laptop compartment fit, and completes the physical sample in 7–15 working days after sample fee and artwork confirmation.',
        },
        {
          number: '03',
          title: 'Sealed Sample & Small Batch',
          description:
            'The approved sample is sealed in triplicate. Jiangmen supports 200 pcs per style for pilot, grade-level color assortments and tender samples.',
        },
        {
          number: '04',
          title: 'Indonesia PP & Bulk',
          description:
            'PT Playworks Industry Indonesia cuts the PP sample on the bonded bulk line with bulk materials; after written approval and deposit, 500+ pcs per style run in 30–55 working days with AQL 2.5 final inspection.',
        },
        {
          number: '05',
          title: 'Packing & Shipping',
          description:
            'Cartons are marked by size, color and school program; inspection records and carton data are archived for delivery planning.',
        },
      ],
      links: [
        { label: 'See the full OEM/ODM 8-step SOP →', href: '/oem-odm/' },
        { label: 'Explore the Indonesia bonded facility →', href: '/manufacturing/indonesia/' },
      ],
    },
    products: {
      eyebrow: 'FEATURED SCHOOL STYLES',
      title: 'Active Student Backpack Models',
      intro:
        'These three active styles cover USB-charging, multi-pocket and roll-top school programs, and can be customized with school crests, name tags and age-specific fit.',
      linkLabel: 'View style details →',
      items: [
        {
          sku: 'BP26001',
          title: 'BP26001 Multi-Pocket School Backpack',
          description:
            'Water-resistant polyester, multi-pocket layout, padded carry and optional reflective details; a flexible base for school programs.',
          image: OEM_MEDIA.products.BP26001.image,
          imageAlt: 'BP26001 pink multi-pocket school backpack on a white background',
          width: OEM_MEDIA.products.BP26001.width,
          height: OEM_MEDIA.products.BP26001.height,
          href: '/products/p/minimalist-womens-multi-pocket/',
          tags: ['Multi-Pocket', 'School'],
        },
        {
          sku: 'BP26004',
          title: 'BP26004 USB-Charging Student School Backpack',
          description:
            '15.6" padded laptop sleeve, USB charging pass-through, multi-compartment organizer and optional reflective detailing.',
          image: OEM_MEDIA.products.BP26004.image,
          imageAlt: 'BP26004 grey USB-charging student school backpack on a white background',
          width: OEM_MEDIA.products.BP26004.width,
          height: OEM_MEDIA.products.BP26004.height,
          href: '/products/p/minimalist-unisex-usb/',
          tags: ['USB Charging', 'Student'],
        },
        {
          sku: 'BP26006',
          title: 'BP26006 Minimalist Roll-Top School Backpack',
          description:
            'Water-resistant roll-top silhouette with side pockets and a clean front panel for a school crest or logo.',
          image: OEM_MEDIA.products.BP26006.image,
          imageAlt: 'BP26006 pink minimalist roll-top school backpack on a white background',
          width: OEM_MEDIA.products.BP26006.width,
          height: OEM_MEDIA.products.BP26006.height,
          href: '/products/p/minimalist-womens-roll-top/',
          tags: ['Roll-Top', 'Minimalist'],
        },
      ],
    },
    faq: {
      eyebrow: 'SCHOOL BACKPACK FAQ',
      title: 'Questions From School Buyers & Retail Teams',
      items: [
        {
          question: 'Do you customize school backpacks with our logo and school crest?',
          answer:
            'Yes. As a school backpack manufacturer, we apply embroidery, woven badges, rubber or silicone patches, metal plates and silkscreen to the front panel, side tab or shoulder strap. School crest artwork is approved on a virtual proof before sampling.',
        },
        {
          question: 'Which student age groups do you support?',
          answer:
            'We develop ergonomic school backpacks for primary school, middle and high school, and college. As a school bag manufacturer and kids backpack manufacturer, we adjust frame size, strap geometry, back panel padding, laptop sleeve dimensions and compartment layout to the age group.',
        },
        {
          question: 'What are the MOQ and back-to-school lead times?',
          answer:
            'Jiangmen supports 200 pcs per style for small-batch and pilot orders; Indonesia mass production starts at 500 pcs per style. Samples take 7–15 working days after sample fee and artwork confirmation, and bulk takes 30–55 working days after PP approval and deposit; plan 90–120 days before the shelf date including shipping.',
        },
        {
          question: 'Can you support college backpack supplier programs and custom sizes?',
          answer:
            'Yes. As a bookbag manufacturer and college backpack supplier, we build 15.6" and 17" laptop sleeves, USB pass-through options, luggage straps and larger main compartments, with size and logo placement confirmed on the sealed sample.',
        },
      ],
    },
  },
};

export default enContent;
