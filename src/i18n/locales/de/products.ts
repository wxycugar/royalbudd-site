import type { GermanProductOverlay } from '../../types';

// Step 2 试点：3 大核心类目各 1 款（覆盖 Custom Quote 与固定 FOB 两种形态）
export const DE_PRODUCT_OVERLAYS: Record<string, GermanProductOverlay> = {
  'RB-BP-001': {
    sku: 'RB-BP-001',
    slug: 'waterproof-business-laptop-backpack-rb-bp-001',
    title: 'RB-BP-001 Wasserabweisender Business-Laptop-Rucksack Größe nach Kundenspezifikation — Wasserabweisendes Polyester',
    cardTitle: 'Wasserabweisender Business-Laptop-Rucksack',
    metaTitle: 'RB-BP-001 Wasserabweisender Business-Laptop-Rucksack | Royalbudd',
    metaDescription:
      'RB-BP-001: wasserabweisender Business-Laptop-Rucksack mit Seitengriff, Trolley-Schlaufe und großem Hauptfach. Größe nach Kundenspezifikation; OEM/ODM.',
    metaKeywords:
      'wasserabweisender Business-Laptop-Rucksack OEM, minimalistischer Business-Rucksack Hersteller, Laptop-Rucksack Größe nach Kundenspezifikation, Rucksack mit Seitengriff, Rucksack mit Trolley-Schlaufe',
    b2bDescription:
      'RB-BP-001 ist ein minimalistischer schwarzer, wasserabweisender Business-Laptop-Rucksack für den täglichen Arbeitsweg und Geschäftsreisen. Er kombiniert einen Seitengriff für den horizontalen Transport oder die Nutzung als Rucksack, eine Trolley-Schlaufe zum Aufschieben auf einen Rollkoffer sowie ein weit öffnendes Hauptfach mit Laptopfach und mehreren Organisationsfächern. Wasserabweisendes Polyester ist der Standard-Oberstoff; ein optionales Nylon-Upgrade und GRS-zertifiziertes Recycling-RPET sind als Individualisierung verfügbar. Größe und Laptop-Passform werden nach Ihren Vorgaben und den Abmessungen Ihres Ziel-Laptops angepasst.',
    bodyParagraphs: [
      'RB-BP-001 ist ein reduzierter schwarzer Business-Laptop-Rucksack aus wasserabweisendem Polyester für den Arbeitsweg und Geschäftsreisen. Der Seitengriff ermöglicht den horizontalen Transport, die Trolley-Schlaufe befestigt den Rucksack am Rollkoffergriff, und das weit öffnende Hauptfach bietet ein Laptopfach sowie mehrere Organisationsfächer.',
      'Der Standard-Oberstoff ist wasserabweisendes Polyester; optional sind ein Nylon-Upgrade und GRS-zertifiziertes Recycling-RPET verfügbar. Größe und Laptopfach werden nach Kundenspezifikation und Ziel-Laptop angepasst und mit einem Materialmuster sowie am Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: null,
    samplingLeadTime: '7–10 Tage',
    moqChina: '300–500 Stk.',
    moqIdBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · F&E-Zentrum Jiangmen',
        badge: 'Schnelle Musterfertigung',
        bestFor:
          'Musterfertigung und Kleinserien für RB-BP-001 (Wasserabweisender Business-Laptop-Rucksack) aus Jiangmen mit 300–500 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
        moq: '300–500 Stk.',
        sampling: '7–10 Tage (F&E Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für schnelle Kleinserien und Musteriterationen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Standort Zentraljava',
        badge: 'US Section 301-Strategie',
        bestFor:
          'Volumenprogramme für den US-Markt mit RB-BP-001, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
        moq: '3.000+ Stk.',
        sampling: '7–10 Tage (Muster aus Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code und Zollbehandlung bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Volumenprogramme für EU/UK mit RB-BP-001 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–10 Tage (Muster aus Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Upgrade des Standard-Oberstoffs aus wasserabweisendem Polyester auf ein individuelles Nylon mit abweichender Haptik und Oberflächenfinish; Stoffgewicht, Farbe und Beschichtung werden mit einem Materialmuster beim PPS bestätigt.',
        options: ['Wasserabweisendes Polyester (Standard)', 'Optionales Nylon-Upgrade'],
      },
      {
        title: 'GRS-RPET-Stoffoption',
        description:
          'Wechsel von Oberstoff oder Futter auf GRS-zertifiziertes Recycling-RPET bei gleichbleibender Business-Silhouette; die GRS-Dokumentation wird für den Umfang Ihrer Bestellung ausgestellt.',
        options: ['GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Logo-Applikation',
        description:
          'Metallplakette, Siebdruck, Stickerei oder Gummipatch am reduzierten Frontpanel oder seitlichen Tab; Platzierung und Artwork werden vor der Musterfertigung auf einem virtuellen Proof bestätigt.',
        options: ['Metallplakette', 'Siebdruck', 'Stickerei', 'Gummipatch'],
      },
      {
        title: 'Individuelles Futter & Organizer',
        description:
          'Legen Sie Futterfarbe, Abmessungen der Laptoptasche und Aufteilung des Mehrfach-Organizers passend zu Ihrer Ziel-Laptopgröße und Ihren Vorgaben fest.',
        options: ['Individuelles Futter', 'Laptopfach-Abmessungen', 'Organizer-Aufteilung'],
      },
      {
        title: 'Seitengriff & Reisedetails',
        description:
          'Farbe des Seitengriffs, Trolley-Schlaufe, Reißverschlusszieher und Finish der Beschläge lassen sich an Ihr Sortiment anpassen; Details werden im 3D-Mock-up bestätigt.',
        options: ['Seitengriff', 'Trolley-Schlaufe', 'Reißverschlusszieher & Beschläge'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Prüfung des Tech Packs, 3D-Mock-up und Artwork-Freigabe vor der physischen Musterfertigung in Jiangmen; Größe, Struktur und Logoplatzierung werden am PPS festgelegt.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-BP-001' },
      {
        label: 'Oberstoff',
        value:
          'Wasserabweisendes Polyester (Standard); Optionales Nylon-Upgrade oder GRS-zertifiziertes Recycling-RPET über die Individualisierungsoptionen verfügbar',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisender Polyester-Oberstoff gemäß Quellmaterial; Beschichtungsgewicht und Prüfwert Bestätigung mit PPS',
      },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Nach Kundenspezifikation und Ziel-Laptop anpassbar; endgültige Abmessungen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Tragefunktion',
        value:
          'Reduzierte schwarze Silhouette; Seitengriff für horizontalen Transport oder Rucksacknutzung; Trolley-Schlaufe; weit öffnendes Hauptfach mit Laptopfach und mehreren Organisationsfächern',
      },
      { label: 'Fassungsvermögen & Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Schwarz' },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes Recycling-RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'China: 300–500 Stk., Muster in 7–10 Tagen; Indonesien / Bangladesch: 3.000+ Stk., Serienfertigung 25–30 Tage nach PPS',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Nach PPS-Freigabe',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes Recycling-RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Aus welchem Material besteht der RB-BP-001?',
        answer:
          'Der Standard-Oberstoff ist wasserabweisendes Polyester. Für OEM/ODM-Aufträge kann der Oberstoff auf individuelles Nylon (Optionales Nylon-Upgrade) oder auf GRS-zertifiziertes Recycling-RPET umgestellt werden. Stoffgewicht, Beschichtung und Farbe werden mit einem Materialmuster beim PPS bestätigt.',
      },
      {
        question: 'Kann RB-BP-001 auf unseren Ziel-Laptop abgestimmt werden?',
        answer:
          'Ja. Größe und Abmessungen des Laptopfachs werden nach Kundenspezifikation und Ziel-Laptop angepasst. Teilen Sie uns Ihr Tech Pack oder die Geräteabmessungen mit; die endgültigen Maße bestätigen wir am PPS-Muster. Für dieses Modell sind keine festen Abmessungen voreingestellt.',
      },
      {
        question: 'Welche Trage- und Reisefunktionen bietet RB-BP-001?',
        answer:
          'RB-BP-001 verfügt über einen Seitengriff für den horizontalen Transport oder die Nutzung als Rucksack, eine Trolley-Schlaufe zum Aufschieben auf einen Rollkoffergriff sowie ein weit öffnendes Hauptfach mit Laptopfach und mehreren Organisationsfächern.',
      },
      {
        question: 'Wie wird RB-BP-001 kalkuliert?',
        answer:
          'Dieses Modell wird nach BOM kalkuliert (Individuelles Angebot nach BOM) und nicht mit einer festen FOB-Spanne angeboten, da Oberstoffwahl (wasserabweisendes Polyester, Optionales Nylon-Upgrade oder GRS-RPET), Größenanpassung und Markierung die Kosten beeinflussen. Teilen Sie uns Ihre Zielmenge und Ihr Tech Pack für ein Angebot und einen Musterplan mit.',
      },
    ],
    quickSpecs: {
      moq: '300 Stk.',
      fabric: 'Wasserabweisendes Polyester',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–10 Tage',
      leadTime: '25–30 Tage',
    },
  },

  BP26004: {
    sku: 'BP26004',
    slug: 'minimalist-unisex-usb',
    title: 'BP26004 USB-Lade-Schulrucksack 15,6″ — Wasserabweisendes Nylon',
    cardTitle: 'USB-Lade-Schulrucksack 15,6″ — Wasserabweisendes Nylon',
    metaTitle: 'BP26004 USB-Lade-Schulrucksack 15,6″ | Royalbudd',
    metaDescription:
      'BP26004 USB-Lade-Schulrucksack: 15,6″ Laptopfach, wasserabweisendes Nylon, optionale Reflektoren, ausgelegt für CPSIA, REACH und EN71. OEM-Muster in 7 Tagen.',
    metaKeywords:
      'Schulrucksack OEM Hersteller, Studentenrucksack Lieferant, Schulrucksack mit USB-Ladeanschluss, CPSIA EN71 Schulrucksack, individueller Schulrucksack China',
    b2bDescription:
      'Ein leichter Schulrucksack für Back-to-School-Programme, Campus-Handel und Werbeaktionen. Er kombiniert ein gepolstertes 15,6-Zoll-Laptopfach, einen USB-Ladeanschluss, einen Mehrfach-Organizer und optionale Reflektordetails; ergonomische Rückenpanel-Upgrades sind für Schulvorgaben verfügbar.',
    bodyParagraphs: [
      'BP26004 ist ein leichter Schulrucksack für Back-to-School-Programme, den Campus-Handel und Werbeaktionen. Er kombiniert ein gepolstertes Laptopfach für 15,6-Zoll-Geräte, einen seitlichen USB-Ladeanschluss, einen Mehrfach-Organizer und optionale Reflektorstreifen.',
      'Der Oberstoff besteht aus wasserabweisendem Nylon mit PU-Beschichtung; optional sind GRS-zertifiziertes Recycling-RPET, ergonomische Rückenpolster, Brustgurt und 360°-Reflektoren verfügbar. Alle Spezifikationen werden am Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 5.6,
      max: 8.4,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung bei 300–1.000 Stk. Das finale Angebot richtet sich nach bestätigtem Stoff, Logo-Verfahren, Compliance-Prüfungen und Verpackung.',
    },
    samplingLeadTime: '7 Tage',
    moqChina: '300–500 Stk.',
    moqIdBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · F&E-Zentrum Jiangmen',
        badge: 'Schnelle Musterfertigung',
        bestFor:
          'Pilotchargen, Farbaufteilungen nach Klassenstufe und Logoentwicklung für Schulausschreibungen mit 300–500 Stk. aus Jiangmen.',
        moq: '300–500 Stk.',
        sampling: '7 Tage (F&E Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen. Jiangmen eignet sich für kurze Entwicklungszeiten, Kleinserien und Compliance-Prüfungen vor der Serienfertigung.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Standort Zentraljava',
        badge: 'US Section 301-Strategie',
        bestFor:
          'Back-to-School- und Campus-Handelsvolumen für den US-Markt. Die Fertigung in Indonesien vermeidet den zusätzlichen 25 %-Zuschlag nach US Section 301 bei Großbestellungen.',
        moq: '3.000+ Stk.',
        sampling: '7 Tage (Muster aus Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301. HS-Code und aktuelle Zollbehandlung bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Schulhandel, Uniformprogramme und Ausschreibungen in der EU/UK. Die Fertigung in Bangladesch ist im Rahmen von EU EBA zollfrei in die EU und das Vereinigte Königreich.',
        moq: '3.000+ Stk.',
        sampling: '7 Tage (Muster aus Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln. Die Dokumentation wird pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Metallplakette, Siebdruck, Stickerei oder Gummipatch am Frontpanel, seitlichen Tab oder Zuggurt; Platzierung wird auf einem virtuellen Proof freigegeben.',
        options: ['Metallplakette', 'Siebdruck', 'Stickerei', 'Gummipatch'],
      },
      {
        title: 'Individuelle Reißverschlusszieher',
        description:
          'Markenzieher aus Kunststoff oder gewebte Kordelzieher mit YKK- oder SBS-Reißverschlussketten, ausgewählt für Ihren Markt und Zielpreis.',
        options: ['Markenzieher', 'YKK-Reißverschluss', 'SBS-Reißverschluss'],
      },
      {
        title: 'Individuelles Futter',
        description:
          'Futter aus 210D Polyester oder Recycling-RPET; ergänzen Sie ein bedrucktes Namensschild-Panel oder einen Fachorganizer-Druck für Schulprogramme.',
        options: ['210D Polyester', 'RPET-Futter', 'Namensschild-Panel'],
      },
      {
        title: 'GRS-RPET-Stoffwechsel',
        description:
          'Umstellung von Oberstoff und Futter aus wasserabweisendem Nylon auf GRS-zertifiziertes Recycling-RPET bei gleichem Schnitt und gleicher Ausstattung.',
        options: ['GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Prüfung des Tech Packs, 3D-Mock-up und Freigabe der Artwork-Platzierung, gefolgt von einem physischen Muster in 7 Tagen aus Jiangmen vor dem Zuschnitt der Serie.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
      {
        title: 'Schülersicherheit & Ergonomie',
        description:
          'Reflektorstreifen, gepolstertes Air-Mesh-Rückenpanel, ergonomisch geformte Schultergurte und Brustgurtoption passend zu Schulsicherheitsvorgaben.',
        options: ['Reflektorstreifen', 'Air-Mesh-Rückenpanel', 'Brustgurt'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BP26004' },
      { label: 'Oberstoff', value: 'Wasserabweisendes Nylon mit PU-Beschichtung; GRS-zertifiziertes Recycling-RPET als Option' },
      { label: 'Futter', value: '210D Polyester (Recycling-RPET oder bedrucktes Schulfutter optional)' },
      { label: 'Reißverschlüsse', value: 'SBS Standard; YKK-Upgrade optional' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisende Ausrüstung für leichten Regen; Spritztest Klasse 3–4, Bericht zum hydrostatischen Druck auf Anfrage verfügbar',
      },
      { label: 'Laptopfach', value: 'Gepolsterte Innentasche für Laptops bis 15,6 Zoll; Tablet-Einschubfach innen' },
      {
        label: 'Ergonomie & Sicherheit',
        value:
          'Gepolstertes Rückenpanel und ergonomisch geformte Schultergurte; Reflektorstreifen und Brustgurt für Schulvorgaben verfügbar',
      },
      {
        label: 'USB & Organisation',
        value:
          'Seitlicher USB-Ladeanschluss (Powerbank nicht enthalten), Mehrfach-Organizer und seitliche Flaschenfächer',
      },
      { label: 'Fassungsvermögen', value: '20 L' },
      { label: 'Abmessungen & Gewicht', value: '29 × 13 × 43 cm; 0,62 kg netto (Standardausführung)' },
      {
        label: 'Compliance & Prüfung',
        value:
          'Materialien ausgelegt auf CPSIA (US), REACH (EU) und EN71; GRS-zertifiziertes Recycling-RPET als Option; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'China: 300–500 Stk., Muster in 7 Tagen; Indonesien / Bangladesch: 3.000+ Stk., 25–30 Tage nach PPS',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 Stk. / Karton',
      cartonSize: '52 × 38 × 45 cm (Platzhalter – Bestätigung nach PPS)',
      grossWeight: '14,5 kg (geschätzt)',
      netWeight: '13,8 kg (geschätzt)',
      cartonsPer20GP: '≈ 560 Kartons (geschätzt)',
      note: 'Kartonanzahl, Kartonabmessungen und Gewichte sind Platzhalter für die Kalkulation. Die endgültigen Verpackungsdaten werden nach dem Vorserienmuster und der Verpackungsfreigabe festgelegt.',
    },
    compliance: [
      'CPSIA (US)',
      'REACH (EU)',
      'Materialien ausgelegt auf EN71',
      'GRS-zertifiziertes Recycling-RPET als Option',
      'Nach BSCI und ISO 9001:2015 audiertes Werk',
    ],
    faqs: [
      {
        question: 'Entsprechen Ihre Schulrucksäcke den Anforderungen von CPSIA, REACH und EN71?',
        answer:
          'Ja. Dieser Schülerrucksack ist für die Anforderungen von CPSIA (US), REACH (EU) und EN71 ausgelegt. Drittprüfungen und Compliance-Dokumentationen können für Ihren Zielmarkt gemäß Bestellvorgabe organisiert werden.',
      },
      {
        question: 'Kann dieses Modell mit GRS-zertifiziertem Recyclingstoff gefertigt werden?',
        answer:
          'Ja. Oberstoff und Futter können mit demselben Schnitt und derselben Ausstattung auf GRS-zertifiziertes RPET umgestellt werden. Das GRS-Transaktionszertifikat wird für den Umfang Ihrer Bestellung ausgestellt.',
      },
      {
        question: 'Wie hoch ist die MOQ und wie funktioniert die Produktion an zwei Standorten?',
        answer:
          'Die Produktion in China beginnt bei 300–500 Stk. mit einem Muster in 7 Tagen aus Jiangmen. Für Großmengen produzieren Indonesien und Bangladesch 3.000+ Stk. in 25–30 Tagen nach PPS-Freigabe: Indonesien vermeidet die zusätzlichen 25 % US Section 301-Zölle, Bangladesch bietet 0 % EU/UK-Zoll im Rahmen von EU EBA.',
      },
      {
        question: 'Welche Leistungen umfasst die FOB-Referenz für BP26004?',
        answer:
          'Die Referenzspanne von 5,60–8,40 USD pro Stück umfasst die Standardausführung mit gepolstertem 15,6-Zoll-Laptopfach, USB-Ladeanschluss, 210D-Polyesterfutter und Mehrfach-Organizer. Logo-Verfahren, Reißverschlussmarke, Reflektordetails, Compliance-Prüfungen, Verpackung und Bestellmenge beeinflussen das finale Angebot.',
      },
    ],
    quickSpecs: {
      moq: '300–500 Stk. (China)',
      fabric: 'Wasserabweisendes Nylon',
      lining: '210D Polyester',
      capacity: '20 L',
      size: '29 × 13 × 43 cm',
      weight: '0,62 kg',
      sampleTime: '7 Tage',
      leadTime: '25–30 Tage',
    },
  },

  'RB-RP-001': {
    sku: 'RB-RP-001',
    slug: 'large-capacity-rpet-backpack-rb-rp-001',
    title: 'RB-RP-001 Großvolumiger Rolltop-Rucksack aus RPET Größe nach Kundenspezifikation — GRS-zertifiziertes Recycling-RPET',
    cardTitle: 'Großvolumiger Rolltop-Rucksack aus RPET',
    metaTitle: 'RB-RP-001 GRS-RPET-Rolltop-Rucksack | Royalbudd',
    metaDescription:
      'RB-RP-001 großvolumiger Rolltop-Rucksack aus GRS-zertifiziertem Recycling-RPET mit elastischem Kordelzug vorne. Größe nach Kundenspezifikation; 4 Farben; OEM/ODM.',
    metaKeywords:
      'GRS RPET Rolltop-Rucksack OEM, Recycling-Rucksack Hersteller, großvolumiger Pendler-Rucksack Private Label, Rucksack mit elastischem Kordelzug, wasserabweisender RPET-Rucksack individuell',
    b2bDescription:
      'RB-RP-001 ist ein großvolumiger Rolltop-Rucksack aus GRS-zertifiziertem Recycling-RPET für urbane Pendler und Kurzreisen. Ein elastisches Kordelzugsystem an der Front bietet schnellen externen Stauraum; der Rolltop-Verschluss lässt sich für größere Volumen erweitern. Erhältlich in Anthrazitgrau, Petrol, Olivgrün und Blau, mit umweltfreundlicher wasserabweisender Beschichtung und hochdichtem, wasserabweisendem Nylon (Optionales Nylon-Upgrade) sowie anpassbarer Größe.',
    bodyParagraphs: [
      'RB-RP-001 ist ein großvolumiger Rolltop-Rucksack aus GRS-zertifiziertem Recycling-RPET für Marken im Bereich urbaner Pendler, Campus und Kurzreisen.',
      'Das elastische Kordelzugsystem an der Front bietet schnellen externen Stauraum für eine Jacke oder eine Flasche; die Rolltop-Öffnung lässt sich für größere Volumen erweitern. Vier Farbvarianten stehen zur Auswahl – Anthrazitgrau, Petrol, Olivgrün und Blau –, ergänzt um eine umweltfreundliche wasserabweisende Beschichtung und hochdichtes, wasserabweisendes Nylon (Optionales Nylon-Upgrade). Die Größe wird nach Kundenspezifikation angepasst.',
    ],
    fobRange: null,
    samplingLeadTime: '7–10 Tage',
    moqChina: '300–500 Stk.',
    moqIdBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · F&E-Zentrum Jiangmen',
        badge: 'Schnelle Musterfertigung',
        bestFor:
          'Musterfertigung und Kleinserien für RB-RP-001 (Großvolumiger Rolltop-Rucksack aus RPET) aus Jiangmen mit 300–500 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
        moq: '300–500 Stk.',
        sampling: '7–10 Tage (F&E Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für schnelle Kleinserien und Musteriterationen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Standort Zentraljava',
        badge: 'US Section 301-Strategie',
        bestFor:
          'Volumenprogramme für den US-Markt mit RB-RP-001, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
        moq: '3.000+ Stk.',
        sampling: '7–10 Tage (Muster aus Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code und Zollbehandlung bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Volumenprogramme für EU/UK mit RB-RP-001 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–10 Tage (Muster aus Jiangmen)',
        production: '25–30 Tage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'GRS-RPET-Stoffe & Farbvarianten',
        description:
          'RB-RP-001 wird standardmäßig aus GRS-zertifiziertem Recycling-RPET gefertigt; die Farben Anthrazitgrau, Petrol, Olivgrün und Blau sind verfügbar. GRS-Transaktionszertifikate werden für den bestätigten Auftragsumfang ausgestellt.',
        options: ['Anthrazitgrau', 'Petrol', 'Olivgrün', 'Blau', 'Individuelle RPET-Farbe'],
      },
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Upgrade des Oberstoffs auf hochdichtes, wasserabweisendes Nylon für höhere Wasserabweisung und Abriebfestigkeit; Schnitt und Kordelzugsystem bleiben erhalten.',
        options: ['GRS-zertifiziertes Recycling-RPET (Standard)', 'Hochdichtes, wasserabweisendes Nylon (Optionales Nylon-Upgrade)'],
      },
      {
        title: 'Umweltfreundliche wasserabweisende Beschichtung',
        description:
          'Spezifizieren Sie eine umweltfreundliche wasserabweisende Beschichtung auf dem RPET-Stoff für verbesserten Regenschutz; Beschichtungsart, Gewicht und Prüfziel werden an Stoffmustern beim PPS bestätigt.',
        options: ['Umweltfreundliche wasserabweisende Beschichtung', 'Standardfinish'],
      },
      {
        title: 'Front-Kordelzugsystem',
        description:
          'Farbe der Kordel, Kordelstärke und Position der Gurtbandanker am Frontpanel können angepasst werden; Spannung und Layout werden am Muster geprüft.',
        options: ['Kordelfarbe', 'Kordelstärke', 'Position der Anker'],
      },
      {
        title: 'Rolltop-Verschluss & Schnallendetails',
        description:
          'Höhe des Rolltop-Verschlusses, Farbe des Gurtbands und Finish der Steckschnalle lassen sich an Ihre Marke anpassen; das Rolltop-Volumen wird im 3D-Mock-up geprüft.',
        options: ['Höhe des Rolltop-Verschlusses', 'Gurtbandfarbe', 'Schnallenfinish'],
      },
      {
        title: 'Logo & Bestätigung im virtuellen Sampling',
        description:
          'Siebdruck, Webetikett, Gummipatch oder Stickerei am Rolltop-Panel; Artwork und Platzierung für RB-RP-001 werden vor dem Muster in Jiangmen digital freigegeben.',
        options: ['Siebdruck', 'Webetikett', 'Gummipatch', 'Stickerei'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-RP-001' },
      {
        label: 'Oberstoff',
        value:
          'GRS-zertifiziertes Recycling-RPET (Standard); Optionales Nylon-Upgrade (hochdichtes, wasserabweisendes Nylon) verfügbar; umweltfreundliche wasserabweisende Beschichtung als Option',
      },
      {
        label: 'Recyclinganteil',
        value:
          'GRS-zertifiziertes Recycling-RPET gemäß Quellmaterial; Recyclinganteil und Umfang des GRS-Transaktionszertifikats werden pro Auftrag bestätigt',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Umweltfreundliche wasserabweisende Beschichtung als Option; Beschichtungsgewicht und Prüfwert Bestätigung mit PPS',
      },
      {
        label: 'Größe & Fassungsvermögen',
        value:
          'Nach Kundenspezifikation anpassbar; großvolumiger Rolltop-Körper; endgültige Abmessungen und Literfassungsvermögen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Fächer',
        value:
          'Rolltop-Hauptverschluss mit Schnalle; elastisches Kordelzugsystem vorne; gepolsterte Schultergurte',
      },
      { label: 'Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Anthrazitgrau, Petrol, Olivgrün, Blau' },
      {
        label: 'Compliance & Prüfung',
        value:
          'GRS-Zertifikat gemäß Auftragsumfang; REACH-Prüfung beim PPS; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'China: 300–500 Stk., Muster in 7–10 Tagen; Indonesien / Bangladesch: 3.000+ Stk., 25–30 Tage nach PPS',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Nach PPS-Freigabe',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt.',
    },
    compliance: [
      'GRS-Zertifikat gemäß Auftragsumfang',
      'REACH-konforme Materialprüfung beim PPS',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Wird RB-RP-001 aus Recyclingmaterial gefertigt?',
        answer:
          'Ja. RB-RP-001 wird standardmäßig aus GRS-zertifiziertem Recycling-RPET gefertigt und nicht aus Neuware-Polyester. Recyclinganteil und Umfang des GRS-Transaktionszertifikats werden pro Auftrag beim PPS bestätigt.',
      },
      {
        question: 'Welche Funktion hat der Front-Kordelzug bei RB-RP-001?',
        answer:
          'Das elastische Kordelzugsystem am Frontpanel bietet schnellen externen Stauraum für leichte Gegenstände wie eine Regenjacke oder eine Flasche. Farbe, Stärke und Position der Anker können angepasst und am Muster bestätigt werden.',
      },
      {
        question: 'Welche Farben und wasserabweisenden Optionen werden angeboten?',
        answer:
          'Erhältlich sind Anthrazitgrau, Petrol, Olivgrün und Blau. Eine umweltfreundliche wasserabweisende Beschichtung ist verfügbar; der Oberstoff kann über das Optionale Nylon-Upgrade auf hochdichtes, wasserabweisendes Nylon umgestellt werden. Finish und Beschichtung werden mit Stoffmustern beim PPS bestätigt.',
      },
      {
        question: 'Kann RB-RP-001 in Größe und Markierung angepasst werden?',
        answer:
          'Ja. Größe und Fassungsvermögen werden nach Kundenspezifikation angepasst; Logos können per Siebdruck, Webetikett, Gummipatch oder Stickerei angebracht werden. Endgültige Abmessungen und Logoplatzierung werden am PPS-Muster festgelegt; die Kalkulation erfolgt als Individuelles Angebot nach BOM.',
      },
    ],
    quickSpecs: {
      moq: '300 Stk.',
      fabric: 'GRS-zertifiziertes Recycling-RPET',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–10 Tage',
      leadTime: '25–30 Tage',
    },
  },
};

export default DE_PRODUCT_OVERLAYS;
