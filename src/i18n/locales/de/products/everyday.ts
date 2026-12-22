import type { GermanProductOverlay } from '../../../types';

// C 组：Everyday & Travel Backpacks（通用/旅行包）德语覆盖层，共 6 款
// 含 Step 2 试点 RB-RP-001（原样复用）与 5 款 Step 3 新增本地化产品
export const everydayProductOverlays: Record<string, GermanProductOverlay> = {
  BP26005: {
    sku: 'BP26005',
    slug: 'professional-unisex-water-resistant',
    title: 'BP26005 Professioneller wasserabweisender Unisex-Rucksack 25 L — PU-beschichtetes Polyester',
    cardTitle: 'Professioneller wasserabweisender Unisex-Rucksack 25 L — PU-beschichtetes Polyester',
    metaTitle: 'BP26005 Professioneller wasserabweisender Rucksack 25 L | Royalbudd',
    metaDescription:
      'BP26005 professioneller wasserabweisender Unisex-Pendlerrucksack, ca. 25 L, PU-beschichtetes Polyester, gepolstertes Rückenpanel. Muster in 7–15 Werktagen; FOB 6,60–9,40 USD.',
    metaKeywords:
      'wasserabweisender Pendlerrucksack OEM, 25-L-Laptop-Rucksack Hersteller, professioneller Unisex-Rucksack Private Label, PU-beschichteter Polyester-Rucksack Lieferant, leichter Pendlerrucksack individuelles Logo',
    b2bDescription:
      'BP26005 ist ein leichter Pendlerrucksack mit rund 25 L Fassungsvermögen für Laptop und tägliche Utensilien, gefertigt aus wasserabweisendem, PU-beschichtetem Polyester. Eine vordere Reißverschlusstasche, seitliche Staufächer, ein gepolstertes Rückenpanel sowie silberfarbene Metallnieten und Reißverschlüsse machen ihn zu einer praktischen OEM-Basis für den täglichen Bedarf und Serien für den modernen Büroalltag.',
    bodyParagraphs: [
      'BP26005 ist ein leichter Pendlerrucksack für den Arbeitsweg und den täglichen Bedarf. Das Fassungsvermögen von rund 25 L bietet Platz für einen Laptop und persönliche Utensilien; eine vordere Reißverschlusstasche und seitliche Staufächer halten kleinere Gegenstände griffbereit. Das gepolsterte Rückenpanel sowie silberfarbene Metallnieten und Reißverschlüsse prägen die reduzierte, professionelle Optik.',
      'Der Oberstoff besteht aus wasserabweisendem, PU-beschichtetem Polyester; optional sind GRS-zertifiziertes Recycling-RPET für Oberstoff oder Futter verfügbar. Beschichtungsgewicht, Futterfarbe, passende Laptophülle und Beschläge werden mit Stoffmustern und am Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 6.6,
      max: 9.4,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung aus PU-beschichtetem Polyester bei 200–1.000 Stk.; das finale Angebot richtet sich nach Beschichtungsgewicht, Futter, Reißverschlussmarke, Logo-Verfahren und Verpackung.',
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
          'Tests dieses 25-L-Pendlerrucksacks mit individueller Beschichtung, Nietenfarbe oder Laptophüllen-Abmessungen in Pilotmengen von 200 Stk. vor einer saisonalen Markteinführung.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für Kleinserien im Pendlersegment und Änderungen am Taschenlayout.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Programme im Pendler- und Elektronikhandel, die diesen 25-L-Rucksack ab 3.000 Stk. nachbestellen und dabei den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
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
          'EU/UK-Programme für Firmenkunden und Handel, die 3.000+ Stk. dieses wasserabweisenden Rucksacks mit 0 % Zoll im Rahmen von EU EBA beziehen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; die Dokumentation wird pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck oder Metallplakette an der vorderen Tasche, positioniert mit Abstand zu den silberfarbenen Nieten; die Platzierung wird vor der Musterfertigung auf einem virtuellen Proof geprüft.',
        options: ['Siebdruck', 'Metallplakette', 'Thermotransfer'],
      },
      {
        title: 'Beschichtung & GRS-RPET-Wechsel',
        description:
          'Der Oberstoff aus PU-beschichtetem Polyester kann auf GRS-zertifiziertes RPET mit passender wasserabweisender Ausrüstung umgestellt werden; Beschichtungsgewicht und Farbe werden mit einem Stoffmuster beim PPS festgelegt.',
        options: ['PU-beschichtetes Polyester', 'GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Taschen & Laptophülle',
        description:
          'Passen Sie die vordere Reißverschlusstasche und die seitlichen Staufächer an; ergänzen Sie eine gepolsterte Laptophülle, deren Maße am PPS an Ihrem Referenzgerät geprüft werden.',
        options: ['Vordere Reißverschlusstasche', 'Seitliche Staufächer', 'Gepolsterte Laptophülle'],
      },
      {
        title: 'Beschläge & Verarbeitung',
        description:
          'Silberfarbene Metallnieten und Reißverschlüsse mit haltbarer Nahtverarbeitung gehören zur Standardausführung; Farbe der Beschläge und Reißverschlussmarke (YKK oder SBS) lassen sich je Markt festlegen.',
        options: ['Silberfarbene Beschläge', 'YKK-Reißverschluss', 'SBS-Reißverschluss'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Schnitt, Taschenlayout und Beschläge werden an einem 3D-Mock-up geprüft, bevor das physische Muster in 7–15 Werktagen in Jiangmen gefertigt wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BP26005' },
      {
        label: 'Oberstoff',
        value:
          'Polyester mit wasserabweisender PU-Beschichtung',
      },
      { label: 'Futter', value: 'Polyester' },
      {
        label: 'Fassungsvermögen',
        value:
          'Ca. 25 L, geeignet für einen Laptop und tägliche Utensilien (maximale Laptopgröße Bestätigung mit PPS)',
      },
      { label: 'Taschen', value: 'Vordere Reißverschlusstasche, seitliche Staufächer' },
      { label: 'Rückenpanel', value: 'Gepolstertes Rückenpanel' },
      { label: 'Beschläge', value: 'Silberfarbene Metallnieten und Reißverschlüsse, haltbare Nahtverarbeitung' },
      {
        label: 'Abmessungen & Gewicht',
        value: 'Messung und Bestätigung am PPS-Muster',
      },
      {
        label: 'Farben',
        value:
          'Grau und Schwarz laut aktuellen Farbmustern; weitere Farbvarianten auf Anfrage',
      },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisende PU-Beschichtung; genaues Beschichtungsgewicht und Prüfniveau Bestätigung mit PPS',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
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
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; Schätzwerte sind mit dem Angebot erhältlich.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Über welches Fassungsvermögen und welche Laptop-Passform verfügt der BP26005?',
        answer:
          'Der Rucksack bietet rund 25 L Stauraum für einen Laptop und tägliche Utensilien. Teilen Sie uns die Abmessungen Ihres Zielgeräts mit; wir prüfen die Passform der gepolsterten Laptophülle am Muster.',
      },
      {
        question: 'Wie wasserabweisend ist der Pendlerrucksack BP26005?',
        answer:
          'Er besteht aus Polyester mit wasserabweisender PU-Beschichtung. Das genaue Beschichtungsgewicht und das Prüfniveau der Wasserabweisung bestätigen wir mit einem Stoffmuster beim PPS.',
      },
      {
        question: 'Kann der BP26005 aus Recyclingmaterial gefertigt werden?',
        answer:
          'Ja. Der Oberstoff aus PU-beschichtetem Polyester oder das Polyesterfutter lässt sich auf GRS-zertifiziertes RPET umstellen, während die wasserabweisende Ausrüstung und der Schnitt erhalten bleiben; die GRS-Dokumentation wird für den Umfang Ihrer Bestellung ausgestellt.',
      },
      {
        question: 'Was macht den BP26005 für den leichten Arbeitsweg geeignet?',
        answer:
          'Sein Fassungsvermögen von rund 25 L, das gepolsterte Rückenpanel, die seitlichen Staufächer und die vordere Reißverschlusstasche decken den täglichen Bedarf ohne zusätzliches Volumen ab. Silberfarbene Metallnieten und Reißverschlüsse sind mit haltbarer Nahtverarbeitung kombiniert; die MOQ liegt bei 200 Stk. mit einer FOB-Referenz von 6,60–9,40 USD pro Stk.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'PU-beschichtetes wasserabweisendes Polyester',
      lining: 'Polyester',
      capacity: '25 L (ca.)',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  RB26008: {
    sku: 'RB26008',
    slug: 'wholesale-nylon-rolling',
    title: 'RB26008 Handgepäck-Rollrucksack — Polyester',
    cardTitle: 'Handgepäck-Rollrucksack — Polyester',
    metaTitle: 'RB26008 Handgepäck-Rollrucksack OEM | Royalbudd',
    metaDescription:
      'RB26008 Handgepäck-Rollrucksack aus Polyester mit 210D-Futter, drei Farbvarianten. OEM-Muster in 7–15 Werktagen; FOB 13,50–19,80 USD.',
    metaKeywords:
      'Handgepäck-Rollrucksack OEM, Rollrucksack Hersteller, Handgepäck-Rucksack für Flugreisen Private Label, Polyester-Rollrucksack Lieferant, Reise-Rolltasche individuelles Logo',
    b2bDescription:
      'RB26008 ist ein auf Handgepäck ausgerichteter Rollrucksack mit Polyester-Oberstoff und 210D-Polyesterfutter, konzipiert für leichte Pendelstrecken und Kurzreisen. Das Rollformat und die Positionierung als Handgepäck eignen sich für Sortimente im Flugreise- und Reisehandel; genaue Abmessungen, Rollen, Trolleygriff und Fassungsvermögen werden anhand Ihres Tech Packs beim PPS bestätigt.',
    bodyParagraphs: [
      'RB26008 ist ein Handgepäck-Rollrucksack mit Polyester-Oberstoff und 210D-Polyesterfutter für Pendler und Kurzreisen. Das Rollformat erlaubt den Wechsel zwischen Tragen und Ziehen; die Ausrichtung als Handgepäck macht ihn für Flugreise- und Reisehandelssortimente interessant.',
      'Abmessungen, Fassungsvermögen, Rollensatz und Trolleygriff werden aus Ihrem Tech Pack abgeleitet und am Vorserienmuster (PPS) bestätigt. Oberstoff und Futter können optional auf GRS-zertifiziertes Recycling-RPET umgestellt werden; die Farben Schwarz, Grau und Marineblau sind laut aktuellen Farbmustern verfügbar.',
    ],
    fobRange: {
      min: 13.5,
      max: 19.8,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für einen Rollrucksack mit Rad- und Trolley-Komponenten bei 200–1.000 Stk.; das finale Angebot richtet sich nach bestätigten Abmessungen, Rollensatz, Griffsystem und Stoff.',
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
          'Pilotchargen für Handgepäck-Rucksäcke, bei denen Abmessungen, Rollengehäuse und Teleskopgriff eng aufeinander abgestimmt werden müssen, mit Startmengen von 200 Stk. aus Jiangmen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für technisch aufwendige Musterfertigung von Rollrucksäcken.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Programme im Reisehandel und E-Commerce, die 500 Stk. dieses Handgepäck-Rollrucksacks bestellen und dabei den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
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
          'EU/UK-Einkäufer von Reiseartikeln, die Rollrucksack-Programme ab 3.000 Stk. mit zollfreier Einfuhr im Rahmen von EU EBA planen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; die Dokumentation wird pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck oder Gummipatch am Frontpanel; die Platzierung wird auf dem virtuellen Proof mit dem Layout der Rollen- und Trolley-Komponenten abgeglichen.',
        options: ['Logodruck', 'Gummipatch', 'Webetikett'],
      },
      {
        title: 'Rollen- & Trolleysystem',
        description:
          'Rollensatz, Trolleygriff und Tragegriff werden aus Ihrem Tech Pack festgelegt; Farbe der Bauteile und Rollentyp werden vor der Musterfertigung an einem 3D-Mock-up bestätigt.',
        options: ['Rollensatz', 'Trolleygriff', 'Tragegriff'],
      },
      {
        title: 'Stoff & RPET-Wechsel',
        description:
          'Der Rucksack besteht aus Polyester mit 210D-Polyesterfutter. Wählen Sie Polyester, Nylon oder GRS-zertifiziertes RPET und legen Sie den Stoff mit einem Muster beim PPS fest.',
        options: ['Polyester-Oberstoff', 'Nylon-Oberstoff', 'GRS-RPET-Oberstoff'],
      },
      {
        title: 'Handgepäck-Abmessungen',
        description:
          'Nennen Sie uns Ihre Zielgröße für Fluggesellschaften oder Ihr Handels-Briefing; die finalen Maße bestätigen wir am PPS.',
        options: ['Handgepäckgröße für Fluggesellschaften', 'Individuelle Abmessungen', 'Volumenprüfung'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Maße, Rollen- und Trolley-Komponenten sowie Logoposition werden an einem 3D-Proof freigegeben, bevor das Muster in 7–15 Werktagen in Jiangmen gefertigt wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB26008' },
      {
        label: 'Oberstoff',
        value: 'Polyester; finale Oberstofffaser beim PPS bestätigen',
      },
      { label: 'Futter', value: '210D Polyester' },
      { label: 'Format', value: 'Rollrucksack; als Handgepäck vorgesehen' },
      {
        label: 'Abmessungen & Fassungsvermögen',
        value:
          'Aus dem Handgepäck-Briefing festgelegt und am PPS-Muster bestätigt',
      },
      { label: 'Farben', value: 'Schwarz, Grau, Marineblau laut aktuellen Farbmustern' },
      {
        label: 'Rollen, Trolley & Gewicht',
        value:
          'Rollensatz, Trolleygriff und Gewicht aus dem Tech Pack definiert und am PPS bestätigt',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '10 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; die Verpackungsabmessungen der Rollen- und Trolley-Komponenten sind in der Schätzung berücksichtigt.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Ist der RB26008 auf die Nutzung als Flug-Handgepäck ausgelegt?',
        answer:
          'Der Rucksack ist als Handgepäck vorgesehen. Teilen Sie uns Ihre Ziel-Fluggesellschaft oder Handgepäckgröße mit; Abmessungen und Fassungsvermögen legen wir am PPS-Muster fest.',
      },
      {
        question: 'Besteht der Oberstoff des RB26008 aus Nylon oder Polyester?',
        answer:
          'Der Rucksack besteht aus Polyester mit 210D-Polyesterfutter. Polyester, Nylon oder GRS-zertifiziertes RPET bestätigen wir mit einem Stoffmuster beim PPS.',
      },
      {
        question: 'Welche Rollen und welches Trolleysystem verwendet dieser Rollrucksack?',
        answer:
          'Rollensatz, Trolleygriff und Tragegriff werden aus Ihrem Tech Pack definiert und vor der Musterfertigung an einem 3D-Mock-up bestätigt. Ersatzteile können für Ihren Markt spezifiziert werden.',
      },
      {
        question: 'Wie lauten MOQ, Musterzeit und FOB-Referenz für den RB26008?',
        answer:
          'Die MOQ liegt bei 200 Stk., die Musterfertigung in Jiangmen dauert 7–15 Werktage, und die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz beträgt 13,50–19,80 USD pro Stk.; Mengen ab 3.000 Stk. können in Indonesien (US Section 301-befreit) oder Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA) gefertigt werden.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Polyester',
      lining: '210D Polyester',
      capacity: '–',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  RB26004: {
    sku: 'RB26004',
    slug: 'wholesale-nylon-rolling-travel-duffel-bag-custom',
    title: 'RB26004 Reise-Duffelbag mit Rollen — Polyester',
    cardTitle: 'Reise-Duffelbag mit Rollen — Polyester',
    metaTitle: 'RB26004 Reise-Duffelbag mit Rollen OEM | Royalbudd',
    metaDescription:
      'RB26004 Reise-Duffelbag mit Rollen aus Polyester mit 210D-Futter, sechs Farbvarianten. OEM-Muster in 7–15 Werktagen; FOB 16,50–24,00 USD.',
    metaKeywords:
      'Reise-Duffelbag mit Rollen OEM, Roll-Duffelbag Hersteller, Nylon-Roll-Duffelbag Private Label, Polyester-Reisetasche Lieferant, individueller Reise-Duffelbag China',
    b2bDescription:
      'RB26004 ist ein Reise-Duffelbag mit Rollen für Sortimente im Gepäck- und Reisezubehörbereich, mit Polyester-Oberstoff und 210D-Polyesterfutter in sechs aktuellen Farbvarianten. Das Rollformat gibt Reisemarken eine praktische OEM-Großform; Fassungsvermögen, Abmessungen, Rollensatz und Trolleygriff werden anhand Ihres Tech Packs beim PPS bestätigt.',
    bodyParagraphs: [
      'RB26004 ist ein rollbarer Reise-Duffelbag mit Polyester-Oberstoff und 210D-Polyesterfutter, erhältlich in den sechs aktuellen Farbvarianten Schwarz, Blau, Grau, Rot, Braun und Grün. Die Kombination aus Duffel-Volumen und Rollensystem richtet sich an Gepäck- und Reisezubehörprogramme.',
      'Fassungsvermögen, Abmessungen, Teleskopgriff und Rollensatz werden aus Ihrem Tech Pack abgeleitet und am Vorserienmuster (PPS) bestätigt. Für den Oberstoff stehen Polyester, Nylon oder GRS-zertifiziertes Recycling-RPET zur Wahl; das 210D-Polyesterfutter kann um Packfächer, Schuhfach oder Markenetiketten ergänzt werden.',
    ],
    fobRange: {
      min: 16.5,
      max: 24.0,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für einen Reise-Duffelbag mit Rollen bei 200–1.000 Stk.; das finale Angebot richtet sich nach bestätigtem Fassungsvermögen, Rollensatz, Teleskopgriff, Stoff und Verpackung.',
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
          'Entwicklung von Roll-Duffelbags, bei denen Fassungsvermögen, Rollenbasis und Trolley-Ausrichtung schnell geprüft werden müssen, mit Startmengen von 200 Stk. in Jiangmen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für technisch geprägte Musterfertigung von Gepäck mit Rollen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Programme im Reisehandel und E-Commerce, die 500 Stk. dieses Reise-Duffelbags mit Rollen ohne den zusätzlichen 25 %-Zuschlag nach US Section 301 bestellen.',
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
          'EU/UK-Importeure von Gepäck und Reiseartikeln, die Duffelbag-Programme ab 3.000 Stk. planen und für zollfreie Einfuhr im Rahmen von EU EBA in Frage kommen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; die Dokumentation wird pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Druck oder gestickter Aufnäher am Frontpanel oder Deckel; das Artwork wird auf dem Proof mit Abstand zu Reißverschlussnähten und Rollengehäuse platziert.',
        options: ['Siebdruck', 'Gestickter Aufnäher', 'Gummipatch'],
      },
      {
        title: 'Rollen- & Griffkomponenten',
        description:
          'Teleskopgriff, Rollen und Tragegriffe werden aus Ihrem Tech Pack festgelegt; Farbe der Bauteile und Rollentyp werden am 3D-Mock-up bestätigt.',
        options: ['Teleskopgriff', 'Rollensatz', 'Tragegriffe'],
      },
      {
        title: 'Stoff & Farbvarianten',
        description:
          'Aktuelle Farbmuster umfassen Schwarz, Blau, Grau, Rot, Braun und Grün. Als Oberstoff stehen Polyester, Nylon oder GRS-zertifiziertes RPET zur Wahl; den Stoff bestätigen Sie beim PPS.',
        options: ['Polyester-Oberstoff', 'Nylon-Oberstoff', 'GRS-RPET-Oberstoff'],
      },
      {
        title: 'Fassungsvermögen & Abmessungen',
        description:
          'Legen Sie Zielliter und lineare Maße anhand Ihres Reise-Briefings fest; beides bestätigen wir am PPS-Muster.',
        options: ['Zielliter', 'Lineare Abmessungen', 'Fächerlayout'],
      },
      {
        title: 'Innenraum & Packorganisation',
        description:
          '210D-Polyesterfutter ist Standard; ergänzen Sie Packfächer, ein Schuhfach oder bedrucktes Futter sowie Markenetiketten für Ihr Sortiment.',
        options: ['Innentrenner', 'Schuhfach', 'Markenfutter'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB26004' },
      {
        label: 'Oberstoff',
        value: 'Polyester; finale Oberstofffaser beim PPS bestätigen',
      },
      { label: 'Futter', value: '210D Polyester' },
      { label: 'Format', value: 'Reise-Duffelbag mit Rollen' },
      {
        label: 'Abmessungen & Fassungsvermögen',
        value: 'Aus dem Reise-Briefing festgelegt und am PPS-Muster bestätigt',
      },
      { label: 'Farben', value: 'Schwarz, Blau, Grau, Rot, Braun, Grün laut aktuellen Farbmustern' },
      {
        label: 'Rollen, Teleskopgriff & Gewicht',
        value:
          'Rollensatz, Teleskopgriff und Gewicht aus dem Tech Pack definiert und am PPS bestätigt',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '8 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; die Kartonbemessung für Roll-Duffelbags ist in der Schätzung berücksichtigt.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Über welches Fassungsvermögen verfügt der Reise-Duffelbag RB26004?',
        answer:
          'Wir dimensionieren den Duffelbag anhand Ihres Zielliters oder Ihres Fluglinien- und Handels-Briefings und legen die Maße am PPS-Muster fest.',
      },
      {
        question: 'Welche Farben sind für den RB26004 verfügbar?',
        answer:
          'Aktuelle Farbmuster umfassen Schwarz, Blau, Grau, Rot, Braun und Grün. Individuelle Farben und tonale Besätze können anhand von Stoffmustern für Ihre Kollektion abgestimmt werden.',
      },
      {
        question: 'Besteht der Oberstoff des RB26004 aus Nylon oder Polyester?',
        answer:
          'Der Duffelbag besteht aus Polyester. Die finale Oberstofffaser und Beschichtung bestätigen wir mit einer Stoffmusterkarte beim PPS; GRS-zertifiziertes RPET ist ebenfalls als Option verfügbar.',
      },
      {
        question: 'Wie lauten MOQ und FOB-Referenz für diesen Roll-Duffelbag?',
        answer:
          'Die MOQ liegt bei 200 Stk., Muster sind in 7–15 Werktagen aus Jiangmen verfügbar, und die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz beträgt 16,50–24,00 USD pro Stk.; Mengen ab 3.000 Stk. können in Indonesien (US Section 301-befreit) oder Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA) gefertigt werden.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Polyester',
      lining: '210D Polyester',
      capacity: '–',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  RB26003: {
    sku: 'RB26003',
    slug: 'custom-nylon-travel',
    title: 'RB26003 Reise-Duffelbag 40 L — Polyester',
    cardTitle: 'Reise-Duffelbag 40 L — Polyester',
    metaTitle: 'RB26003 40-L-Reise-Duffelbag OEM-Hersteller | Royalbudd',
    metaDescription:
      'RB26003 40-L-Reise-Duffelbag aus Polyester mit 210D-Futter, Farbmuster Schwarz und Rot. OEM-Muster in 7–15 Werktagen; FOB 5,80–8,90 USD.',
    metaKeywords:
      '40-L-Reise-Duffelbag OEM, leichter Reise-Duffelbag Hersteller, Nylon-Duffelbag Private Label, Polyester-Reisetasche Lieferant, individueller Reise-Duffelbag China',
    b2bDescription:
      'RB26003 ist ein Reise-Duffelbag mit 40 L Fassungsvermögen, Polyester-Oberstoff und 210D-Polyesterfutter, ausgelegt für kompaktes Reisegepäck und Wochenendtrips. Die 40 L bieten Reise- und Sportmarken eine praktische mittlere Duffelbag-Größe; die Oberstofffaser lässt sich als Polyester oder Nylon bestätigen und beim PPS auf GRS-zertifiziertes Recycling-RPET umstellen.',
    bodyParagraphs: [
      'RB26003 ist ein Reise-Duffelbag mit 40 L Fassungsvermögen für kompaktes Packen auf Kurzreisen und Wochenendtrips. Der Polyester-Oberstoff und das 210D-Polyesterfutter bilden die Basis; aktuelle Farbmuster liegen in Schwarz und Rot vor.',
      'Außenmaße, Gewicht sowie Griff- und Gurtausstattung werden aus Ihrem Tech Pack abgeleitet und am Vorserienmuster (PPS) bestätigt. Der Oberstoff kann optional auf Nylon oder GRS-zertifiziertes Recycling-RPET umgestellt werden; CPSIA-, REACH- und EN71-Prüfungen sind für Jugend- und Sportprogramme auf Anfrage verfügbar.',
    ],
    fobRange: {
      min: 5.8,
      max: 8.9,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung des 40-L-Duffelbags aus Polyester bei 200–1.000 Stk.; das finale Angebot richtet sich nach bestätigtem Stoff, Futter, Griff- und Gurtausstattung, Logo-Verfahren und Verpackung.',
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
          'Tests leichter 40-L-Duffelbags, bei denen Farbe, Griffausstattung und Verpackung vor einer Startmenge von 200 Stk. schnell geprüft werden müssen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für Duffelbag-Kleinserien und schnelle Farbwechsel.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Reise- und Werbeprogramme, die diesen 40-L-Duffelbag auf 500 Stk. skalieren und dabei den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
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
          'EU/UK-Einkäufer im Reise- und Einzelhandel, die Bestellungen über 3.000 Stk. dieses 40-L-Duffelbags mit zollfreier Einfuhr im Rahmen von EU EBA aufgeben.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Bestellung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck, Stickerei oder Webetikett an der Duffelbag-Front oder am Endpanel; das Artwork wird mit Abstand zu Reißverschlusslauf und Griffnähten platziert.',
        options: ['Siebdruck', 'Stickerei', 'Webetikett'],
      },
      {
        title: 'Griff- & Gurtoptionen',
        description:
          'Ergänzen Sie einen abnehmbaren Schultergurt, eine Klett-Griffwicklung oder eine individuelle Gurtbandfarbe gemäß Ihrem Tech Pack.',
        options: ['Griffanordnung', 'Abnehmbarer Schultergurt', 'Gurtbandfarbe'],
      },
      {
        title: 'Stoff & RPET-Wechsel',
        description:
          'Polyester-Oberstoff und 210D-Polyesterfutter bilden die Standardausführung. Wählen Sie Polyester, Nylon oder GRS-zertifiziertes RPET und bestätigen Sie den Stoff mit einem Muster beim PPS.',
        options: ['Polyester-Oberstoff', 'Nylon-Oberstoff', 'GRS-RPET-Oberstoff/Futter'],
      },
      {
        title: '40-L-Layout & Farbvarianten',
        description:
          'Behalten Sie die vorgegebenen 40 L bei oder skalieren Sie auf eine benachbarte Größe; aktuelle Farbmuster sind Schwarz und Rot, individuelle Farben werden anhand von Mustern abgestimmt.',
        options: ['40-L-Fassungsvermögen', 'Schwarz / Rot', 'Individuelle Farbe'],
      },
      {
        title: 'Compliance & Verpackung',
        description:
          'Ergänzen Sie CPSIA-, REACH- oder EN71-Prüfungen für Jugend- und Sportprogramme und legen Sie Polybeutel, Anhänger oder Kartonverpackung fest.',
        options: ['CPSIA-/REACH-/EN71-Prüfung', 'Handelsverpackung', 'Anhänger'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB26003' },
      {
        label: 'Oberstoff',
        value: 'Polyester; finale Oberstofffaser beim PPS bestätigen',
      },
      { label: 'Futter', value: '210D Polyester' },
      { label: 'Fassungsvermögen', value: '40 L' },
      {
        label: 'Abmessungen & Gewicht',
        value: 'Messung und Bestätigung am PPS-Muster',
      },
      { label: 'Farben', value: 'Schwarz, Rot laut aktuellen Farbmustern' },
      {
        label: 'Griffe, Gurte & Beschläge',
        value:
          'Aus dem Tech Pack definiert; YKK-/SBS-Reißverschluss- und Gurtoptionen auf Anfrage kalkuliert',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; Schätzwerte sind mit dem Angebot erhältlich.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Über welches Fassungsvermögen verfügt der Reise-Duffelbag RB26003?',
        answer:
          'Der Duffelbag bietet 40 L für kompaktes Reisegepäck. Genaue Außenmaße und Gewicht messen und bestätigen wir am PPS-Muster.',
      },
      {
        question: 'Besteht der RB26003 aus Nylon oder Polyester?',
        answer:
          'Der Duffelbag besteht aus Polyester mit 210D-Polyesterfutter. Die Oberstofffaser bestätigen wir beim PPS und bieten GRS-zertifiziertes RPET als nachhaltige Option an.',
      },
      {
        question: 'Welche Tragegriffe oder Gurte gehören zum RB26003?',
        answer:
          'Griffanordnung, Gurtbandfarbe und abnehmbarer Schultergurt werden anhand Ihres Tech Packs bestätigt und im Muster umgesetzt.',
      },
      {
        question: 'Wie lauten MOQ und FOB-Referenz für diesen 40-L-Duffelbag?',
        answer:
          'Die MOQ liegt bei 200 Stk., die Musterfertigung in Jiangmen dauert 7–15 Werktage, und die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz beträgt 5,80–8,90 USD pro Stk.; Mengen ab 3.000 Stk. können in Indonesien (US Section 301-befreit) oder Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA) gefertigt werden.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Polyester',
      lining: '210D Polyester',
      capacity: '40 L',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  D26001: {
    sku: 'D26001',
    slug: 'gym-bag-duffle',
    title: 'D26001 Fitness-Duffelbag 28 L — Polyester',
    cardTitle: 'Fitness-Duffelbag 28 L — Polyester',
    metaTitle: 'D26001 28-L-Fitness-Duffelbag OEM-Hersteller | Royalbudd',
    metaDescription:
      'D26001 28-L-Fitness-Duffelbag aus Polyester mit 210D-Futter, Orange/Himmelblau/Hellrosa. MOQ 200 Stk.; Muster in 7–15 Werktagen; FOB 3,00–5,00 USD.',
    metaKeywords:
      'Fitness-Duffelbag OEM, 28-L-Sporttasche Hersteller, Polyester-Fitnessbag Private Label, Werbe-Duffelbag Lieferant, Fitnesstasche individuelles Logo China',
    b2bDescription:
      'D26001 ist ein Fitness-Duffelbag mit 28 L Fassungsvermögen aus Polyester mit 210D-Polyesterfutter, erhältlich in den Farben Orange, Himmelblau und Hellrosa. Mit einer MOQ von 200 Stk. pro Modell in Jiangmen und einer Referenzpreisspanne von 3,00–5,00 USD ist er für Fitnessketten, Werbeprogramme und mittlere Stückzahlen im Sporteinzelhandel positioniert; Logo, Farbe und Verpackung werden über unser F&E-Zentrum in Jiangmen individualisiert, eine GRS-RPET-Futteroption ist verfügbar.',
    bodyParagraphs: [
      'D26001 ist ein Fitness-Duffelbag mit 28 L Fassungsvermögen für den Sportbereich, Werbeaktionen und den mittleren Sporteinzelhandel. Der Polyester-Oberstoff und das 210D-Polyesterfutter sind in Orange, Himmelblau und Hellrosa erhältlich und lassen sich mit Logo, Farbvarianten und Verpackung an Ihr Programm anpassen.',
      'Die MOQ beträgt 200 Stk. pro Modell in Jiangmen, China, 500 Stk. pro Modell in Zentraljava, Indonesien, und 3.000+ Stk. pro Modell in Bangladesch; die Referenzpreisspanne von 3,00–5,00 USD pro Stk. gilt für Pilotchargen im F&E-Zentrum Jiangmen. Oberstoff und Futter können optional auf GRS-zertifiziertes Recycling-RPET umgestellt werden; alle Details werden am Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 3.0,
      max: 5.0,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung (3,00–5,00 USD / Stk.); das finale Angebot richtet sich nach BOM, Futter, Logo-Verfahren, Verpackung und Bestellmenge.',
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
          'Fitness- und Werbepilotchargen ab einer MOQ von 200 Stk. mit schneller Farb- und Logoentwicklung für 28-L-Fitness-Duffelbags in Jiangmen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für Werbetests ab 200 Stk. und mehrfarbige Sortimente.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Fitnessketten und Werbeeinkäufer, die diesen 28-L-Fitness-Duffelbag auf 500 Stk. skalieren und dabei den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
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
          'EU/UK-Fitnessketten und Werbeprogramme, die 3.000+ Stk. dieses Fitness-Duffelbags mit 0 % Zoll im Rahmen von EU EBA bestellen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; die Dokumentation wird pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck, Thermotransfer oder Gummipatch an der Duffelbag-Front oder am Endpanel; die Platzierung wird vor der Musterfertigung am Nahtlayout geprüft.',
        options: ['Siebdruck', 'Thermotransfer', 'Gummipatch'],
      },
      {
        title: 'Farbvarianten & Besatz',
        description:
          'Aktuelle Farbmuster sind Orange, Himmelblau und Hellrosa; stimmen Sie Ihre Markenfarben mit individuellen Polyesterfarben sowie kontrastierenden Reißverschluss- oder Gurtbandbesätzen ab.',
        options: ['Orange', 'Himmelblau', 'Hellrosa', 'Individuelle Farbe'],
      },
      {
        title: 'Griff- & Gurtoptionen',
        description:
          'Legen Sie Griffart, abnehmbaren Schultergurt und Beschlagfarbe gemäß Ihrem Tech Pack fest.',
        options: ['Griffanordnung', 'Abnehmbarer Schultergurt', 'Beschlagfarbe'],
      },
      {
        title: 'Futter & GRS-RPET-Wechsel',
        description:
          '210D-Polyesterfutter ist Standard; stellen Sie Oberstoff oder Futter für nachhaltige Fitness- und Werbeprogramme auf GRS-zertifiziertes RPET um.',
        options: ['210D-Polyesterfutter', 'GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Verpackung & Compliance',
        description:
          'Legen Sie Polybeutel, Anhänger oder Kartonverpackung fest; CPSIA-, REACH- und EN71-Prüfungen können für Jugendsport und Werbegeschenke organisiert werden.',
        options: ['Polybeutel / Anhänger', 'CPSIA-/REACH-/EN71-Prüfung', 'Kartonverpackung'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'D26001' },
      { label: 'Oberstoff', value: 'Polyester' },
      { label: 'Futter', value: '210D Polyester' },
      { label: 'Fassungsvermögen', value: '28 L' },
      { label: 'MOQ', value: '200 Stk. (China) / 500 Stk. (Indonesien) / 3.000+ Stk. (Bangladesch)' },
      {
        label: 'Abmessungen & Gewicht',
        value: 'Messung und Bestätigung am PPS-Muster',
      },
      { label: 'Farben', value: 'Orange, Himmelblau, Hellrosa laut aktuellen Farbmustern' },
      {
        label: 'Griffe, Gurte & Beschläge',
        value:
          'Aus dem Tech Pack definiert und am PPS bestätigt; Reißverschlussoptionen auf Anfrage kalkuliert',
      },
      {
        label: 'FOB-Referenz',
        value: '3,00–5,00 USD / Stk. (FOB-Referenz für die Standardausführung)',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'China: 200 Stk. MOQ; Indonesien: 500 Stk. MOQ; Bangladesch: 3.000+ Stk. MOQ; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '40 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach PPS und Verpackungsfreigabe bestätigt; Schätzwerte sind auf Anfrage erhältlich.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Über welches Fassungsvermögen und welche MOQ verfügt der Fitness-Duffelbag D26001?',
        answer:
          'Der Duffelbag hat ein Fassungsvermögen von 28 L und eine China-MOQ von 200 Stück pro Modell (Indonesien 500 Stück; Bangladesch 3.000+ Stück). Muster sind in 7–15 Werktagen aus unserem Standort Jiangmen verfügbar, die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung.',
      },
      {
        question: 'Welche Preisspanne und Farben sind für den D26001 verfügbar?',
        answer:
          'Die FOB-Referenzspanne liegt bei 3,00–5,00 USD pro Stück für die Standardausführung; aktuelle Farbmuster sind Orange, Himmelblau und Hellrosa. Individuelle Farben und Besätze können abgestimmt werden; der finale Preis wird anhand der BOM bestätigt.',
      },
      {
        question: 'Kann der D26001 aus GRS-zertifiziertem Recyclingstoff gefertigt werden?',
        answer:
          'Ja. Der Standard-Oberstoff aus Polyester und das 210D-Polyesterfutter können auf GRS-zertifiziertes RPET umgestellt werden, während Schnitt und Farboptionen mit 28 L erhalten bleiben; die GRS-Dokumentation richtet sich nach dem Auftragsumfang.',
      },
      {
        question: 'Welche Individualisierungsoptionen stehen für diesen Fitness-Duffelbag zur Verfügung?',
        answer:
          'Logodruck, Thermotransfer oder Gummipatches, individuelle Farbvarianten, Futter und Verpackung werden unterstützt. Griff-, Gurt- und Beschlagsdetails werden aus Ihrem Tech Pack spezifiziert und am PPS-Muster bestätigt; CPSIA-, REACH- und EN71-Prüfungen können auf Anfrage organisiert werden.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Polyester',
      lining: '210D Polyester',
      capacity: '28 L',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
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
          'Musterfertigung und Kleinserien für RB-RP-001 (Großvolumiger Rolltop-Rucksack aus RPET) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für schnelle Kleinserien und Musteriterationen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Volumenprogramme für den US-Markt mit RB-RP-001, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-RP-001 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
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
          'GRS-zertifiziertes Recycling-RPET laut Spezifikation; Recyclinganteil und Umfang des GRS-Transaktionszertifikats werden pro Auftrag bestätigt',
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
          'China: 200 Stk., Muster in 7–15 Werktagen; Indonesien: 500 Stk., Serienfertigung in 30–55 Werktagen nach Musterfreigabe & Anzahlung; Bangladesch: 3.000+ Stk., Serienfertigung in 30–55 Werktagen nach Musterfreigabe & Anzahlung',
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
      moq: '200 Stk.',
      fabric: 'GRS-zertifiziertes Recycling-RPET',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },
};

export default everydayProductOverlays;
