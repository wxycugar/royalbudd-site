import type { GermanProductOverlay } from '../../../types';

// School & Student Backpacks（学生书包）德语覆盖层：全部 5 款 B2B 产品
// 含 Step 2 试点 BP26004（原样保留）及 Step 3 新增 4 款：BB26003、BB26002、BP26006、BP26001
export const schoolProductOverlays: Record<string, GermanProductOverlay> = {
  BP26004: {
    sku: 'BP26004',
    slug: 'minimalist-unisex-usb',
    title: 'BP26004 USB-Lade-Schulrucksack 15,6″ — Wasserabweisendes Nylon',
    cardTitle: 'USB-Lade-Schulrucksack 15,6″ — Wasserabweisendes Nylon',
    metaTitle: 'BP26004 USB-Lade-Schulrucksack 15,6″ | Royalbudd',
    metaDescription:
      'BP26004 USB-Lade-Schulrucksack: 15,6″ Laptopfach, wasserabweisendes Nylon, optionale Reflektoren, ausgelegt für CPSIA, REACH und EN71. OEM-Muster in 7–15 Werktagen.',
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
      note: 'Referenzspanne für die Standardausführung bei 200–1.000 Stk. Das finale Angebot richtet sich nach bestätigtem Stoff, Logo-Verfahren, Compliance-Prüfungen und Verpackung.',
    },
    samplingLeadTime: '7–15 Werktage',
    moqChina: '200 Stk.',
    moqId: '500 Stk.',
    moqBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen – eigene Entwicklung & schnelle Musterfertigung',
        badge: 'Eigene Entwicklung & schnelle Musterfertigung',
        bestFor:
          'Pilotchargen, Farbaufteilungen nach Klassenstufe und Logoentwicklung für Schulausschreibungen mit 200 Stk. aus Jiangmen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen. Jiangmen eignet sich für kurze Entwicklungszeiten, Kleinserien und Compliance-Prüfungen vor der Serienfertigung.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Back-to-School- und Campus-Handelsvolumen für den US-Markt. Die Fertigung in Indonesien vermeidet den zusätzlichen 25 %-Zuschlag nach US Section 301 bei Großbestellungen.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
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
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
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
          'Prüfung des Tech Packs, 3D-Mock-up und Freigabe der Artwork-Platzierung, gefolgt von einem physischen Muster in 7–15 Werktagen aus Jiangmen vor dem Zuschnitt der Serie.',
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
          'China: 200 Stk., Muster in 7–15 Werktagen; Indonesien: 500 Stk., Serienfertigung in 30–55 Werktagen nach Musterfreigabe & Anzahlung; Bangladesch: 3.000+ Stk., Serienfertigung in 30–55 Werktagen nach Musterfreigabe & Anzahlung',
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
          'Die Produktion in China beginnt bei 200 Stk. pro Modell mit einem Muster in 7–15 Werktagen aus Jiangmen. Für Großmengen produziert Indonesien ab 500 Stk. pro Modell und Bangladesch ab 3.000 Stk. pro Modell in 30–55 Werktagen nach Musterfreigabe & Anzahlung: Indonesien vermeidet die zusätzlichen 25 % US Section 301-Zölle, Bangladesch bietet 0 % EU/UK-Zoll im Rahmen von EU EBA.',
      },
      {
        question: 'Welche Leistungen umfasst die FOB-Referenz für BP26004?',
        answer:
          'Die Referenzspanne von 5,60–8,40 USD pro Stück umfasst die Standardausführung mit gepolstertem 15,6-Zoll-Laptopfach, USB-Ladeanschluss, 210D-Polyesterfutter und Mehrfach-Organizer. Logo-Verfahren, Reißverschlussmarke, Reflektordetails, Compliance-Prüfungen, Verpackung und Bestellmenge beeinflussen das finale Angebot.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Nylon',
      lining: '210D Polyester',
      capacity: '20 L',
      size: '29 × 13 × 43 cm',
      weight: '0,62 kg',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BB26003: {
    sku: 'BB26003',
    slug: 'casual-womens-multi-pocket',
    title: 'BB26003 Lässiger Damen-Schulrucksack mit mehreren Fächern 15″-Laptop — Oxford-Gewebe & PU-Besatz',
    cardTitle: 'Lässiger Damen-Schulrucksack mit mehreren Fächern 15″-Laptop — Oxford-Gewebe & PU-Besatz',
    metaTitle: 'BB26003 Damen-Schulrucksack 15″ OEM/ODM | Royalbudd',
    metaDescription:
      'BB26003 Damen-Schulrucksack aus Oxford-Gewebe mit PU-Akzenten, passend für 15-Zoll-Laptops, gepolstertes atmungsaktives Rückenpanel. Muster in 7–15 Werktagen; FOB 6,80–9,60 USD.',
    metaKeywords:
      'Damen-Schulrucksack OEM, Oxford-Gewebe Rucksack Hersteller, 15-Zoll-Laptop-Rucksack Private Label, Schulrucksack Lieferant, Schulrucksack mit PU-Besatz individuelles Logo',
    b2bDescription:
      'BB26003 ist ein lässiger Damen-Schulrucksack mit mehreren Fächern für den Campus-Alltag, der Oxford-Gewebe mit PU-Leder-Akzenten kombiniert und für tägliche Utensilien sowie Laptops bis 15 Zoll ausgelegt ist. Das gepolsterte, atmungsaktive Rückenpanel, das vordere Reißverschlussfach und die Seitenfächer mit Kontrastkanten geben Einkäufern im Back-to-School- und Campus-Handel eine praxisnahe Private-Label-Option. Prüfungen nach CPSIA, REACH und EN71 können Sie für US- und EU-Programme über uns veranlassen.',
    bodyParagraphs: [
      'BB26003 ist ein lässiger Damen-Schulrucksack aus Oxford-Gewebe mit PU-Besatz für Schule und Campus. Das mittlere Fassungsvermögen reicht für den täglichen Bedarf und Laptops bis 15 Zoll; ein vorderes Reißverschlussfach und Seitenfächer mit Kontrastkanten halten Flasche, Etui und Kleinigkeiten geordnet.',
      'Das gepolsterte, atmungsaktive Rückenpanel ist Standard; für Schulvorgaben können Sie Air-Mesh-Polsterung, Reflektorstreifen oder einen Brustgurt ergänzen. Der Oxford-Oberstoff ist in Beige, Blau und Schwarz verfügbar, das Futter aus Polyester optional als GRS-zertifiziertes Recycling-RPET. Faserzusammensetzung und PU-Anteil werden mit einer Stoffkarte beim Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 6.8,
      max: 9.6,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung aus Oxford-Gewebe und PU bei 200–1.000 Stk. Das finale Angebot richtet sich nach bestätigter Oberstofffaser, PU-Besatzanteil, Polsterung, Logo-Verfahren und Verpackung.',
    },
    samplingLeadTime: '7–15 Werktage',
    moqChina: '200 Stk.',
    moqId: '500 Stk.',
    moqBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen – eigene Entwicklung & schnelle Musterfertigung',
        badge: 'Eigene Entwicklung & schnelle Musterfertigung',
        bestFor:
          'Back-to-School-Pilotprogramme sowie Farb- und Logotests für diesen Damen-Rucksack aus Oxford-Gewebe mit 200 Stk. aus Jiangmen vor der Hochsaison.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für kleine Schul-Testbestellungen und kurzfristige Farbänderungen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Back-to-School- und Campus-Handelsprogramme für den US-Markt, die diesen 15-Zoll-Schulrucksack auf 500 Stk. skalieren und den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code und Zollbehandlung bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Back-to-School-Handel und Uniformprogramme in der EU/UK mit 3.000+ Stk. dieses Schulrucksacks und 0 % Zoll im Rahmen von EU EBA.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Compliance- und Versanddokumente werden pro Auftrag erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Stickerei, Webetikett oder Gummipatch am vorderen Oxford-Panel oder am PU-Akzent; die Platzierung prüfen Sie vor der Musterfertigung an einem virtuellen Mock-up.',
        options: ['Stickerei', 'Webetikett', 'Gummipatch'],
      },
      {
        title: 'Oxford- & PU-Besatz-Farbpalette',
        description:
          'Ältere Muster zeigen Off-White mit orangefarbenen und braunen Details; aktuelle Muster sind Beige, Blau und Schwarz. Passend zu Ihrer Schulfarbpalette stellen wir Oberstoff und PU-Besatz nach Stoffkarten zusammen.',
        options: ['Farbe Oxford-Oberstoff', 'Farbe PU-Besatz', 'Kontrastnähte'],
      },
      {
        title: 'Schulsicherheit & Rückenpolsterung',
        description:
          'Das gepolsterte, atmungsaktive Rückenpanel ist Standard; für Schulsicherheitsvorgaben rüsten Sie mit Air-Mesh-Polsterung, Reflektorstreifen oder Brustgurt auf.',
        options: ['Air-Mesh-Rückenpanel', 'Reflektorstreifen', 'Brustgurt'],
      },
      {
        title: 'Laptopfach & Aufteilung',
        description:
          'Passen Sie das 15-Zoll-Laptopfach, das vordere Reißverschlussfach und die Seitenfächer an; für Schulprogramme ergänzen wir ein Namensschild-Panel oder eine größere Tiefe der Flaschenfächer.',
        options: ['15″-Laptopfach', 'Namensschild-Panel', 'Taschenaufteilung'],
      },
      {
        title: 'Compliance & RPET-Option',
        description:
          'Veranlassen Sie Prüfungen nach CPSIA, REACH und EN71 für Ihren Zielmarkt und stellen Sie das Polyesterfutter ohne Schnittänderung auf GRS-zertifiziertes Recycling-RPET um.',
        options: ['CPSIA-Prüfung', 'REACH-Prüfung', 'EN71-Prüfung', 'GRS-RPET-Futter'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BB26003' },
      {
        label: 'Oberstoff',
        value:
          'Oxford-Gewebe mit PU-Leder-Akzenten; genaue Faser beim PPS bestätigen',
      },
      { label: 'Futter', value: 'Polyester' },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Mittleres Fassungsvermögen; geeignet für den täglichen Bedarf und Laptops bis 15 Zoll (exakte Abmessungen Bestätigung mit PPS)',
      },
      { label: 'Fächer', value: 'Vorderes Reißverschlussfach, Seitenfächer mit Kontrastkante' },
      { label: 'Rückenpanel', value: 'Gepolstertes, atmungsaktives Rückenpanel' },
      { label: 'Beschläge', value: 'Silberfarbene Reißverschlüsse mit Zuglasche' },
      {
        label: 'Farben',
        value:
          'Beige, Blau und Schwarz (aktuelle Muster); ältere Muster zeigen Off-White mit orangefarbenen und braunen Details – Sonderfarben verfügbar',
      },
      { label: 'Gewicht', value: 'Bestätigung mit PPS' },
      {
        label: 'Compliance & Prüfung',
        value:
          'Prüfungen nach CPSIA (US), REACH (EU) und EN71 je Auftrag verfügbar; GRS-zertifiziertes RPET-Futter als Option; nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; Schätzwerte stellen wir Ihnen mit dem Angebot bereit.',
    },
    compliance: [
      'Prüfung nach CPSIA (US) verfügbar',
      'Prüfung nach REACH (EU) verfügbar',
      'Prüfung nach EN71 verfügbar',
      'GRS-zertifiziertes RPET-Futter als Option',
      'Nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
    ],
    faqs: [
      {
        question: 'Ist der BB26003 für Schule und Campus-Programme geeignet?',
        answer:
          'Ja. Die Aufteilung mit mittlerem Fassungsvermögen bietet Platz für den täglichen Bedarf und Laptops bis 15 Zoll, ergänzt durch ein gepolstertes, atmungsaktives Rückenpanel sowie Vorder- und Seitenfächer für Flaschen und Etuis. Teilen Sie uns Ihre Anforderungen für Schulausschreibungen mit; wir ergänzen dann Namensschild-Panels und Reflektorbesatz.',
      },
      {
        question: 'Besteht der BB26003 aus Oxford-Gewebe oder aus Polyester?',
        answer:
          'Der Rucksack kombiniert Oxford-Gewebe mit PU-Leder-Akzenten. Die genaue Faser für Ihre Bestellung bestätigen wir mit einer Stoffkarte beim Vorserienmuster (PPS).',
      },
      {
        question: 'Kann der BB26003 nach CPSIA, REACH und EN71 geprüft werden?',
        answer:
          'Ja. Prüfungen nach CPSIA (US), REACH (EU) und EN71 lassen wir für Schulprodukte in akkreditierten Laboren durchführen und stellen Ihnen die Berichte gemäß Bestellvorgabe aus. Ein GRS-zertifiziertes RPET-Futter ist als Option verfügbar.',
      },
      {
        question: 'Welche Mindestbestellmenge (MOQ) gilt für Back-to-School-Bestellungen des BB26003?',
        answer:
          'Die MOQ beträgt 200 Stk. pro Modell in Jiangmen, China, 500 Stk. pro Modell in Zentraljava, Indonesien, und 3.000+ Stk. pro Modell in Bangladesch. Muster entstehen in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe; die Serienfertigung aus Indonesien vermeidet den zusätzlichen 25 %-Zuschlag nach US Section 301, Bangladesch profitiert von 0 % EU/UK-Zoll im Rahmen von EU EBA. Die FOB-Referenz liegt bei 6,80–9,60 USD pro Stück.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Oxford-Gewebe + PU-Besatz',
      lining: 'Polyester',
      capacity: 'Passend für 15″-Laptop',
      size: 'Mittelgroß',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BB26002: {
    sku: 'BB26002',
    slug: 'minimalist-unisex-backpack',
    title: 'BB26002 Minimalistischer Rolltop-Schulrucksack — Hochdichtes Polyester',
    cardTitle: 'Minimalistischer Rolltop-Schulrucksack — Hochdichtes Polyester',
    metaTitle: 'BB26002 Minimalistischer Rolltop-Schulrucksack | Royalbudd',
    metaDescription:
      'BB26002 minimalistischer Rolltop-Schulrucksack aus hochdichtem Polyester mit schwarzem Meshfutter. Keine Außentaschen. Muster in 7–15 Werktagen; FOB 5,90–8,20 USD.',
    metaKeywords:
      'minimalistischer Rolltop-Rucksack OEM, Schulrucksack Hersteller, Rucksack ohne Außentaschen Private Label, hochdichtes Polyester Schulrucksack, Rolltop-Campus-Rucksack Lieferant',
    b2bDescription:
      'BB26002 ist ein reduzierter Rolltop-Schulrucksack aus hochdichtem Polyester mit schwarzem, atmungsaktivem Meshfutter und einer klaren Silhouette ohne Außentaschen. Der Rolltop-Verschluss sichert Bücher und den täglichen Campus-Bedarf, während die aufgeräumte Frontfläche Marken im Schul- und Lifestyle-Segment Raum für großflächige Logodrucke oder Webetiketten bietet. Sicherheits- und Compliance-Upgrades können Sie für Back-to-School-Programme ergänzen.',
    bodyParagraphs: [
      'BB26002 ist ein bewusst reduzierter Rolltop-Schulrucksack aus hochdichtem Polyester mit schwarzem, atmungsaktivem Meshfutter. Die Silhouette kommt ohne Außentaschen aus; der Rolltop-Verschluss hält Bücher, Ordner und Campus-Zubehör sicher und lässt die Frontfläche für Logodrucke, Webetiketten oder einen geprägten Patch frei.',
      'Das aktuelle Muster ist Grau; weitere Farbtöne einschließlich Schwarz sind auf Anfrage möglich. Für Schulprogramme können Sie ein gepolstertes Laptopfach, ein Namensschild-Panel, Reflektorstreifen und eine Air-Mesh-Rückenpolsterung ergänzen; das Futter ist optional als GRS-zertifiziertes Recycling-RPET erhältlich und wird beim Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 5.9,
      max: 8.2,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung des minimalistischen Rolltop-Rucksacks bei 200–1.000 Stk.; das finale Angebot richtet sich nach Stoffqualität, Futter, Logo-Verfahren und Verpackung.',
    },
    samplingLeadTime: '7–15 Werktage',
    moqChina: '200 Stk.',
    moqId: '500 Stk.',
    moqBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen – eigene Entwicklung & schnelle Musterfertigung',
        badge: 'Eigene Entwicklung & schnelle Musterfertigung',
        bestFor:
          'Pilotchargen im Zuschnitt und in der Näherei für Rolltop-Schulrucksäcke, bei denen Logoplatzierung, Rolltop-Höhe und Futter schnelle Muster in Startmengen von 200 Stk. erfordern.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für die Entwicklung von Private-Label-Rolltop-Modellen mit schnellen Anpassungen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Back-to-School- und Campus-Handelsprogramme für den US-Markt mit 500 Stk. dieses Rolltop-Schulrucksacks ohne den zusätzlichen 25 %-Zuschlag nach US Section 301.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code und Zollbehandlung bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Schulhandel und Back-to-School-Ausschreibungen in der EU/UK mit 3.000+ Stk. dieses minimalistischen Rolltop-Modells und zollfreier Einfuhr im Rahmen von EU EBA.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versand- und Compliance-Dokumente werden pro Auftrag erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck, Webetikett oder geprägter Patch auf dem aufgeräumten Frontpanel; die glatte Fläche eignet sich für markante typografische oder großflächige Markenauftritte.',
        options: ['Logodruck', 'Webetikett', 'Geprägter Patch'],
      },
      {
        title: 'Rolltop-Silhouette',
        description:
          'Behalten Sie das minimalistische Design ohne Außentaschen und den Rolltop-Verschluss bei oder passen Sie Rolltop-Höhe und Verschlussgurt nach Ihrem Tech Pack an.',
        options: ['Rolltop-Höhe', 'Verschlussgurt', 'Minimalistische Silhouette'],
      },
      {
        title: 'Mesh-Innenraum & Futter',
        description:
          'Das schwarze, atmungsaktive Meshfutter ist Standard; individualisieren Sie die Futterfarbe und ergänzen Sie für Schulprogramme ein gepolstertes Laptopfach oder ein Namensschild-Panel.',
        options: ['Schwarzes Meshfutter', 'Laptopfach', 'Namensschild-Panel'],
      },
      {
        title: 'Stoff & RPET-Umstellung',
        description:
          'Behalten Sie hochdichtes Polyester bei oder stellen Sie Oberstoff oder Meshfutter auf GRS-zertifiziertes Recycling-RPET um; Sonderfarben sind über den aktuellen grauen Farbton hinaus verfügbar.',
        options: ['Hochdichtes Polyester', 'GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Schulsicherheit & Zusatzausstattung',
        description:
          'Ergänzen Sie Reflektorstreifen, ein gepolstertes Air-Mesh-Rückenpanel oder einen Brustgurt für Back-to-School-Vorgaben; Prüfungen nach CPSIA, REACH und EN71 veranlassen wir nach Bedarf.',
        options: ['Reflektorstreifen', 'Air-Mesh-Rückenpanel', 'Brustgurt'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BB26002' },
      {
        label: 'Oberstoff',
        value:
          'Hochdichtes Polyester mit strapazierfähiger Oberfläche',
      },
      {
        label: 'Innenraum / Futter',
        value: 'Schwarzes Meshfutter für Atmungsaktivität und Formstabilität',
      },
      { label: 'Design', value: 'Minimalistische Rolltop-Silhouette ohne Außentaschen' },
      {
        label: 'Abmessungen & Gewicht',
        value: 'Messung und Bestätigung am PPS-Muster',
      },
      {
        label: 'Farben',
        value: 'Grau (aktuelles Muster); weitere Farbtöne auf Anfrage',
      },
      {
        label: 'Beschläge & Reißverschluss',
        value: 'Bestätigung mit PPS; YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'Prüfungen nach CPSIA (US), REACH (EU) und EN71 je Auftrag verfügbar; GRS-zertifiziertes RPET als Option; nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; Schätzwerte stellen wir Ihnen auf Anfrage bereit.',
    },
    compliance: [
      'Prüfung nach CPSIA (US) verfügbar',
      'Prüfung nach REACH (EU) verfügbar',
      'Prüfung nach EN71 verfügbar',
      'GRS-zertifiziertes RPET als Option',
      'Nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
    ],
    faqs: [
      {
        question: 'Hat der BB26002 Außentaschen?',
        answer:
          'Nein. Das Design verzichtet bewusst auf Außentaschen, damit die Frontfläche für Ihren Logodruck, ein Webetikett oder einen geprägten Patch frei bleibt. Im Innenraum sorgt ein Meshfutter für Atmungsaktivität und Struktur.',
      },
      {
        question: 'Eignet sich der BB26002 für Schulprogramme?',
        answer:
          'Ja. Der Rolltop-Verschluss und der Oberstoff aus hochdichtem Polyester eignen sich für Bücher, Ordner und den täglichen Campus-Bedarf. Für Ihre Schulvorgaben ergänzen wir ein gepolstertes Laptopfach, ein Namensschild-Panel, Reflektorstreifen und eine Air-Mesh-Rückenpolsterung.',
      },
      {
        question: 'Welche Farboptionen sind für den BB26002 verfügbar?',
        answer:
          'Das aktuelle Muster ist Grau; weitere Farbtöne sind auf Anfrage möglich. Ihren finalen Farbton stimmen wir anhand von Stoffmustern ab und legen ihn beim PPS fest.',
      },
      {
        question: 'Welche Compliance- und MOQ-Bedingungen gelten für diesen Rolltop-Schulrucksack?',
        answer:
          'Die MOQ für Ihre Bestellung liegt bei 200 Stk. mit Mustern in 7–15 Werktagen aus Jiangmen. Prüfungen nach CPSIA, REACH und EN71 veranlassen wir für US-/EU-Schulaufträge; Mengen ab 3.000 Stk. fertigen wir in Indonesien (ohne US-Section-301-Zuschlag) oder in Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA). Die FOB-Referenz für den BB26002 liegt bei 5,90–8,20 USD pro Stück.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Hochdichtes Polyester',
      lining: 'Schwarzes Meshfutter',
      capacity: '–',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BP26006: {
    sku: 'BP26006',
    slug: 'minimalist-womens-roll-top',
    title: 'BP26006 Minimalistischer Damen-Rolltop-Schulrucksack 45 × 30 × 15 cm — Wasserabweisendes Polyester',
    cardTitle: 'Minimalistischer Damen-Rolltop-Schulrucksack 45 × 30 × 15 cm — Wasserabweisendes Polyester',
    metaTitle: 'BP26006 Rolltop-Schulrucksack 45 × 30 × 15 cm | Royalbudd',
    metaDescription:
      'BP26006 Damen-Rolltop-Schulrucksack, ca. 45 × 30 × 15 cm, wasserabweisendes Polyester, seitliche Reißverschlussfächer. Muster in 7–15 Werktagen; FOB 6,40–9,20 USD.',
    metaKeywords:
      'Damen-Rolltop-Schulrucksack OEM, minimalistischer Schulrucksack Hersteller, wasserabweisender Polyester-Rucksack Private Label, Rucksack mit seitlichen Reißverschlussfächern Lieferant, Rolltop-Campus-Rucksack individuell',
    b2bDescription:
      'BP26006 ist ein leichter Damen-Rolltop-Schulrucksack aus wasserabweisendem, hochdichtem Polyester mit verstellbarem Rolltop-Verschlussgurt, zwei seitlichen Reißverschlussfächern und gepolsterten Schultergurten. Mit rund 45 × 30 × 15 cm bietet er Einkäufern im Back-to-School- und Campus-Handel eine geräumige und dennoch leichte Silhouette, die Sie mit GRS-RPET, individuellem Futter und Schulsicherheitsdetails anpassen können.',
    bodyParagraphs: [
      'BP26006 ist ein minimalistischer Damen-Rolltop-Schulrucksack aus wasserabweisendem, hochdichtem Polyester für Schule, Campus und den täglichen Arbeitsweg. Der verstellbare Rolltop-Verschlussgurt passt das Volumen an, zwei seitliche Reißverschlussfächer nehmen Flasche, Etui oder Kleinigkeiten auf, und gepolsterte Schultergurte entlasten den Rücken.',
      'Die Abmessungen liegen bei rund 45 × 30 × 15 cm; das genaue Maß bestätigen wir am Vorserienmuster (PPS). Aktuelle Stoffmuster sind in Apricot, Rosa, Blau und Schwarz verfügbar; das 210D-Polyesterfutter ist Standard, und der Oberstoff kann optional auf GRS-zertifiziertes Recycling-RPET umgestellt werden. Für Schulprogramme ergänzen Sie ein gepolstertes Laptopfach, Reflektorstreifen und ein Namensschild-Panel.',
    ],
    fobRange: {
      min: 6.4,
      max: 9.2,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung aus wasserabweisendem Polyester bei 200–1.000 Stk.; das finale Angebot richtet sich nach Stoffqualität, Futter, Polsterung, Logo-Verfahren und Verpackung.',
    },
    samplingLeadTime: '7–15 Werktage',
    moqChina: '200 Stk.',
    moqId: '500 Stk.',
    moqBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen – eigene Entwicklung & schnelle Musterfertigung',
        badge: 'Eigene Entwicklung & schnelle Musterfertigung',
        bestFor:
          'Schulprogramme mit Damen-Rolltop-Rucksack, die schnelle Nähmuster, Garnfarbänderungen und Anpassungen der Polsterung in Testchargen von 200 Stk. erfordern.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für schnelle Kleinserien-Einführungen von Rolltop-Modellen und Farbtests.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Back-to-School- und Campus-Handelsprogramme für den US-Markt, die diesen Damen-Rolltop-Rucksack auf 500 Stk. skalieren und den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code und Zollbehandlung bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Schulhandel und Back-to-School-Einkäufer in der EU/UK mit 3.000+ Stk. dieses Damen-Rolltop-Rucksacks und 0 % Zoll im Rahmen von EU EBA.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Compliance- und Versanddokumente werden pro Auftrag erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck, Webetikett oder Gummipatch auf dem Rolltop-Panel; die Garnfarbe kann auf Futter oder Besatz abgestimmt werden, um einen tonigen Schullook zu erzielen.',
        options: ['Logodruck', 'Webetikett', 'Gummipatch'],
      },
      {
        title: 'Rolltop & Seitenfächer',
        description:
          'Der verstellbare Rolltop-Verschlussgurt und die zwei seitlichen Reißverschlussfächer sind Standard; Taschenposition und Reißverschlussfarbe passen Sie an Ihr Sortiment an.',
        options: ['Rolltop-Gurt', 'Zwei seitliche Reißverschlüsse', 'Reißverschlussfarbe'],
      },
      {
        title: 'Wasserabweisender Stoff & RPET',
        description:
          'Behalten Sie hochdichtes, wasserabweisendes Polyester bei oder wechseln Sie ohne Schnittänderung auf GRS-zertifiziertes Recycling-RPET; Sonderfarben sind auf Basis der Muster Apricot, Rosa, Blau und Schwarz möglich.',
        options: ['Hochdichtes Polyester', 'GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Futter & Schülerpolsterung',
        description:
          'Das 210D-Polyesterfutter ist Standard; bestimmen Sie die Futterfarbe neu und ergänzen Sie für Schulvorgaben ein gepolstertes Laptopfach, ein Air-Mesh-Rückenpanel oder gepolsterte Gurte.',
        options: ['210D-Polyesterfutter', 'Laptopfach', 'Air-Mesh-Rückenpanel'],
      },
      {
        title: 'Sicherheit & Compliance-Prüfung',
        description:
          'Ergänzen Sie Reflektorstreifen und Namensschild-Panels für Schulausschreibungen; Prüfungen nach CPSIA, REACH und EN71 veranlassen wir je Zielmarkt.',
        options: ['Reflektorstreifen', 'Namensschild-Panel', 'Prüfung nach CPSIA / REACH / EN71'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BP26006' },
      { label: 'Oberstoff', value: 'Hochdichtes Polyester mit wasserabweisender Ausrüstung' },
      { label: 'Futter', value: '210D Polyester' },
      {
        label: 'Abmessungen',
        value: 'Ca. 45 × 30 × 15 cm (geschätzt; endgültige Maße Bestätigung mit PPS)',
      },
      {
        label: 'Gewicht',
        value: 'Leichte Konstruktion (exaktes Gewicht nicht angegeben – Bestätigung mit PPS)',
      },
      {
        label: 'Verschluss & Fächer',
        value: 'Rolltop-Verschluss mit verstellbarem Gurt, zwei seitliche Reißverschlussfächer',
      },
      { label: 'Gurte', value: 'Gepolsterte Schultergurte' },
      {
        label: 'Farben',
        value: 'Apricot, Rosa, Blau, Schwarz (aktuelle Muster); Sonderfarben verfügbar',
      },
      {
        label: 'Beschläge & Reißverschluss',
        value: 'YKK-/SBS-Optionen auf Anfrage angeboten; Bestätigung mit PPS',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'Prüfungen nach CPSIA (US), REACH (EU) und EN71 je Auftrag verfügbar; GRS-zertifiziertes RPET als Option; nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; Schätzwerte stellen wir Ihnen mit dem Angebot bereit.',
    },
    compliance: [
      'Prüfung nach CPSIA (US) verfügbar',
      'Prüfung nach REACH (EU) verfügbar',
      'Prüfung nach EN71 verfügbar',
      'GRS-zertifiziertes RPET als Option für Oberstoff oder Futter',
      'Nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
    ],
    faqs: [
      {
        question: 'Wie groß ist der BP26006 Rolltop-Rucksack?',
        answer:
          'Der Rucksack misst rund 45 × 30 × 15 cm (geschätzt). Wir messen Ihr finales Muster und bestätigen Ihnen Abmessungen sowie Nahtzugaben beim PPS.',
      },
      {
        question: 'Kann der BP26006 für Schul- und Campus-Sortimente eingesetzt werden?',
        answer:
          'Ja. Der geräumige Rolltop-Korpus fasst Bücher, Ordner und den täglichen Bedarf. Für Ihre Schulprogramme ergänzen wir ein gepolstertes Laptopfach, Reflektorstreifen, ein Namensschild-Panel und eine Air-Mesh-Rückenpolsterung.',
      },
      {
        question: 'Verwendet der BP26006 wasserabweisendes Material?',
        answer:
          'Er verwendet hochdichtes Polyester mit wasserabweisender Ausrüstung und ein Futter aus 210D Polyester. Für nachhaltige Sortimente können Sie Oberstoff oder Futter auf GRS-zertifiziertes Recycling-RPET umstellen; das Stoffmuster bestätigen wir beim PPS.',
      },
      {
        question: 'Welche Mindestbestellmenge (MOQ) und Compliance-Optionen gelten für diesen Rolltop-Rucksack?',
        answer:
          'Die MOQ liegt bei 200 Stk., Muster liefern wir Ihnen in 7–15 Werktagen aus Jiangmen. Prüfungen nach CPSIA, REACH und EN71 veranlassen wir für US-/EU-Schulaufträge; Mengen ab 3.000 Stk. fertigen wir in Indonesien (ohne US-Section-301-Zuschlag) oder in Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA). Die FOB-Referenz für den BP26006 liegt bei 6,40–9,20 USD pro Stück.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes hochdichtes Polyester',
      lining: '210D Polyester',
      capacity: '–',
      size: '45 × 30 × 15 cm (ca.)',
      weight: 'Leichtgewicht',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BP26001: {
    sku: 'BP26001',
    slug: 'minimalist-womens-multi-pocket',
    title: 'BP26001 Damen-Schulrucksack mit mehreren Fächern 18 × 12 × 7″ — Wasserabweisendes Polyester',
    cardTitle: 'Damen-Schulrucksack mit mehreren Fächern 18 × 12 × 7″ — Wasserabweisendes Polyester',
    metaTitle: 'BP26001 Damen-Schulrucksack mit mehreren Fächern | Royalbudd',
    metaDescription:
      'BP26001 Damen-Schulrucksack mit mehreren Fächern, ca. 18 × 12 × 7″, wasserabweisendes Polyester, vorderes Reißverschlussfach und Meshfächer. Muster in 7–15 Werktagen; FOB 5,80–8,60 USD.',
    metaKeywords:
      'Damen-Schulrucksack mit mehreren Fächern OEM, wasserabweisender Polyester-Rucksack Hersteller, Back-to-School-Rucksack Private Label, Rucksack mit seitlichen Meshfächern Lieferant, Schulrucksack individuelles Logo',
    b2bDescription:
      'BP26001 ist ein Damen-Schulrucksack mit mehreren Fächern aus wasserabweisendem, hochdichtem Polyester, rund 18 × 12 × 7 Zoll groß, mit vorderem Reißverschlussfach, seitlichen Meshfächern, dreieckigen Reißverschlussziehern, gepolsterten Schultergurten und Tragegriff oben. Die praxisnahe Fächeranordnung macht ihn zu einem starken Private-Label-Kandidaten für Back-to-School-Kollektionen und Campus-Handelsprogramme, die Sie mit Logo, Farben und Schulsicherheitsdetails individualisieren können.',
    bodyParagraphs: [
      'BP26001 ist ein Damen-Schulrucksack mit mehreren Fächern aus wasserabweisendem, hochdichtem Polyester und einem Format von rund 18 × 12 × 7 Zoll (ca. 45,7 × 30,5 × 17,8 cm). Ein vorderes Reißverschlussfach und seitliche Meshfächer bieten Platz für Trinkflasche, Etui und den täglichen Bedarf; dreieckige Reißverschlusszieher, gepolsterte Schultergurte und ein Tragegriff oben erleichtern die Handhabung.',
      'Aktuelle Stoffmuster sind in Apricot, Grau, Creme und Schwarz verfügbar; Sonderfarben einschließlich Zartrosa sind möglich. Der Oberstoff behält seine wasserabweisende Ausrüstung auch bei individuellen Farben; für nachhaltige Schulprogramme stellen Sie Oberstoff oder Futter optional auf GRS-zertifiziertes Recycling-RPET um. Endgültige Maße und Futterstoff werden am Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 5.8,
      max: 8.6,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung aus wasserabweisendem Polyester bei 200–1.000 Stk.; das finale Angebot richtet sich nach Stoffqualität, Futter, Logo-Verfahren und Verpackung.',
    },
    samplingLeadTime: '7–15 Werktage',
    moqChina: '200 Stk.',
    moqId: '500 Stk.',
    moqBd: '3.000+ Stk.',
    originOptions: [
      {
        code: 'CN',
        label: 'China · Jiangmen – eigene Entwicklung & schnelle Musterfertigung',
        badge: 'Eigene Entwicklung & schnelle Musterfertigung',
        bestFor:
          'Back-to-School-Pilotchargen und Farbabstimmung für diesen Damen-Rucksack mit mehreren Fächern, gefertigt in 200 Stk. kurzfristig in Jiangmen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für Änderungen der Taschenaufteilung und kleinere Schul-Testbestellungen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Back-to-School- und Campus-Handelsprogramme für den US-Markt, die diesen Schulrucksack mit mehreren Fächern auf 500 Stk. skalieren und den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code und Zollbehandlung bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Schulhandel- und Ausschreibungsprogramme in der EU/UK mit 3.000+ Stk. dieses Schulrucksacks und 0 % Zoll im Rahmen von EU EBA.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Compliance- und Versanddokumente werden pro Auftrag erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck, Webetikett oder Patch am vorderen Fach; die Farbmuster Zartrosa, Apricot, Creme, Grau und Schwarz stimmen wir auf Ihre Schulfarbpalette ab.',
        options: ['Logodruck', 'Webetikett', 'Patch'],
      },
      {
        title: 'Aufteilung mit mehreren Fächern',
        description:
          'Passen Sie Tiefe des vorderen Fachs und Höhe der seitlichen Meshfächer für Flaschen, Etuis oder Brotboxen an; die Positionen geben wir an einem 3D-Proof frei.',
        options: ['Vorderes Reißverschlussfach', 'Seitliche Meshfächer', 'Fachabmessungen'],
      },
      {
        title: 'Gepolsterter Transport & Sicherheit',
        description:
          'Gepolsterte Schultergurte und Tragegriff oben sind Standard; für Schulsicherheitsvorgaben ergänzen Sie ein Air-Mesh-Rückenpanel, Reflektorstreifen oder einen Brustgurt.',
        options: ['Gepolsterte Gurte', 'Air-Mesh-Rückenpanel', 'Reflektorstreifen'],
      },
      {
        title: 'Stoff, Farben & RPET',
        description:
          'Hochdichtes, wasserabweisendes Polyester in Sonderfarben; für nachhaltige Schulprogramme stellen Sie Oberstoff oder Futter auf GRS-zertifiziertes Recycling-RPET um.',
        options: ['Hochdichtes Polyester', 'GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Innenraum & Compliance',
        description:
          'Ergänzen Sie ein gepolstertes Laptop-/Tabletfach und ein Namensschild-Panel; Prüfungen nach CPSIA, REACH und EN71 veranlassen wir je Zielmarkt.',
        options: ['Laptopfach', 'Namensschild-Panel', 'Prüfung nach CPSIA / REACH / EN71'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BP26001' },
      {
        label: 'Oberstoff',
        value:
          'Hochdichtes Polyester mit wasserabweisender Ausrüstung',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      {
        label: 'Abmessungen',
        value: 'Ca. 18 × 12 × 7 Zoll (H × B × T), ≈ 45,7 × 30,5 × 17,8 cm',
      },
      { label: 'Fächer', value: 'Vorderes Reißverschlussfach, seitliche Meshfächer' },
      {
        label: 'Tragefunktionen',
        value: 'Dreieckige Reißverschlusszieher, gepolsterte Schultergurte, Tragegriff oben',
      },
      { label: 'Gewicht', value: 'Bestätigung mit PPS' },
      {
        label: 'Farben',
        value: 'Apricot, Grau, Creme, Schwarz (aktuelle Muster); Zartrosa und weitere Sonderfarben verfügbar',
      },
      {
        label: 'Beschläge & Reißverschluss',
        value: 'Dreieckige Reißverschlusszieher; Reißverschlussmarke nach PPS-Freigabe, Optionen auf Anfrage angeboten',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'Prüfungen nach CPSIA (US), REACH (EU) und EN71 je Auftrag verfügbar; GRS-zertifiziertes RPET als Option; nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; Schätzwerte stellen wir Ihnen auf Anfrage bereit.',
    },
    compliance: [
      'Prüfung nach CPSIA (US) verfügbar',
      'Prüfung nach REACH (EU) verfügbar',
      'Prüfung nach EN71 verfügbar',
      'GRS-zertifiziertes RPET als Option',
      'Nach BSCI, SEDEX und ISO 9001:2015 auditierte Werke',
    ],
    faqs: [
      {
        question: 'Welche Größe hat der BP26001 Damenrucksack?',
        answer:
          'Der Rucksack misst rund 18 Zoll Höhe × 12 Zoll Breite × 7 Zoll Tiefe (etwa 45,7 × 30,5 × 17,8 cm). Die endgültigen Maße und Toleranzen der Fächer bestätigen wir Ihnen am PPS-Muster.',
      },
      {
        question: 'Welche Fächer und Tragefunktionen umfasst der BP26001?',
        answer:
          'Er verfügt über ein vorderes Reißverschlussfach, seitliche Meshfächer, dreieckige Reißverschlusszieher, gepolsterte Schultergurte und einen Tragegriff oben. Die Fächeranordnung ist auf Trinkflaschen, Etuis und den täglichen Bedarf ausgelegt und lässt sich für Ihr Sortiment anpassen.',
      },
      {
        question: 'Kann der BP26001 mit Schulsicherheitsfunktionen bestellt werden?',
        answer:
          'Ja. Für Schul- und Campusprogramme ergänzen wir Reflektorstreifen, ein gepolstertes Air-Mesh-Rückenpanel, einen Brustgurt und ein Namensschild-Panel und veranlassen Prüfungen nach CPSIA, REACH und EN71 für Ihren Zielmarkt.',
      },
      {
        question: 'Welche Mindestbestellmenge (MOQ) und FOB-Referenz gelten für den BP26001?',
        answer:
          'Die MOQ für Ihre Bestellung liegt bei 200 Stk. pro Farbe/Design, Muster liefern wir Ihnen in 7–15 Werktagen aus Jiangmen, die Serienfertigung dauert 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz für den BP26001 liegt bei 5,80–8,60 USD pro Stück; Schulmengen ab 3.000 Stk. fertigen wir in Indonesien (ohne US-Section-301-Zuschlag) oder in Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA).',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes hochdichtes Polyester',
      lining: '–',
      capacity: '–',
      size: '18 × 12 × 7″ (ca.)',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },
};

export default schoolProductOverlays;
