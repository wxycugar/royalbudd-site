import type { GermanProductOverlay } from '../../../types';

// Business Backpacks（商务背包）：18 款德语产品覆盖层
// 含 Step 2 验收试点 RB-BP-001（逐字沿用）与 17 款 Step 3 完整本地化内容（按 SKU 键控）
export const businessProductOverlays: Record<string, GermanProductOverlay> = {
  ATSB26001: {
    sku: 'ATSB26001',
    slug: 'business-mens-laptop',
    title: 'ATSB26001 Anti-Diebstahl-Business-Laptop-Rucksack 15 Zoll — Wasserabweisendes Polyester',
    cardTitle: 'Anti-Diebstahl-Business-Laptop-Rucksack 15 Zoll — Wasserabweisendes Polyester',
    metaTitle: 'ATSB26001 Anti-Diebstahl-Business-Laptop-Rucksack 15 Zoll | Royalbudd',
    metaDescription:
      'ATSB26001 Anti-Diebstahl-Business-Laptop-Rucksack: gepolstertes 15-Zoll-Laptopfach, wasserabweisendes Polyester, USB-Anschluss und Reflektorstreifen. OEM-Muster in 7–15 Werktagen; FOB 7,80–11,50 USD.',
    metaKeywords:
      'Anti-Diebstahl-Business-Rucksack OEM, 15-Zoll-Laptop-Rucksack Hersteller, individueller Business-Rucksack, USB-Lade-Rucksack Fabrik, Laptop-Rucksack mit Reflektorstreifen',
    b2bDescription:
      'Ein pendlertauglicher Anti-Diebstahl-Business-Rucksack für Firmengeschenke, Business-Handelslinien und den täglichen Arbeitsweg. Ein gepolstertes 15-Zoll-Laptopfach, Reflektorbesatz und ein seitlicher USB-Ladedurchlass gehören zur Standardausstattung; Logo, Reißverschlusszieher und Futterdetails werden über unser F&E-Zentrum in Jiangmen individualisiert.',
    bodyParagraphs: [
      'ATSB26001 ist für den täglichen Arbeitsweg und Firmengeschenk-Programme konzipiert. Das gepolsterte Laptopfach mit EVA-Schaumstoffboden nimmt Geräte bis 15 Zoll auf; eine Anti-Diebstahl-Rückentasche, Reflektorstreifen und ein seitlicher USB-Ladedurchlass ergänzen die Ausstattung. Gepolstertes Rückenpanel und Trolley-Schlaufe erleichtern den Transport auf Dienstreisen.',
      'Der Oberstoff aus 600D wasserabweisendem Polyester mit PU-Beschichtung kann optional auf 1680D Ballistic-Nylon oder GRS-zertifiziertes RPET umgestellt werden; auch das 210D-Polyesterfutter ist in Recycling-RPET oder als bedrucktes Markenfutter lieferbar. Logo-Platzierung, Reißverschlüsse von YKK oder SBS sowie das Futter werden am Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 7.8,
      max: 11.5,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung bei 200–1.000 Stk. Das finale Angebot richtet sich nach der freigegebenen BOM, dem Logo-Verfahren, der Verpackung und der Bestellmenge.',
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
          'Pilotchargen, Mehrfarben-Launches und schnelle Musteriterationen bei Änderungen an Logo oder Beschlägen. Geeignet, wenn Sie 200 Stk. kurzfristig benötigen, bevor Sie sich auf ein Volumenprogramm festlegen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen. Jiangmen eignet sich, wenn Geschwindigkeit, Kleinserienflexibilität und technische Iterationen wichtiger sind als Zolloptimierung.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Volumenprogramme für den US-Markt. Die Fertigung dieses Modells in Indonesien vermeidet den zusätzlichen 25 %-Zuschlag nach US Section 301 und sichert die Marge bei großen Handels- und Firmenaufträgen.',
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
          'Volumenprogramme für die EU und das Vereinigte Königreich. Die Fertigung in Bangladesch ist im Rahmen von EU EBA zollfrei in die EU und das Vereinigte Königreich und nimmt rund 9 % Regelzoll aus den Einstandskosten großer Business-Linien.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Metallplakette, Siebdruck, Stickerei oder Gummipatch — platziert auf dem Frontpanel, oberen Tab oder Schultergurt und vor der Musterfertigung auf einem virtuellen Proof bestätigt.',
        options: ['Metallplakette', 'Siebdruck', 'Stickerei', 'Gummipatch'],
      },
      {
        title: 'Individuelle Reißverschlusszieher',
        description:
          'Markenzieher aus Kunststoff, Metallanhänger oder gewebte Kordelzieher mit YKK- oder SBS-Reißverschlussketten, ausgelegt auf Zielmarkt und Preisniveau.',
        options: ['Markenzieher', 'YKK-Reißverschluss', 'SBS-Reißverschluss'],
      },
      {
        title: 'Individuelles Futter',
        description:
          '210D Polyester, Ripstop oder Recycling-RPET-Futter mit optionalem Wiederholungsdruck des Logos, Kontrast-Paspelierung und individuellem Pflegeetikett-Set.',
        options: ['210D Polyester', 'RPET-Futter', 'Bedrucktes Markenfutter'],
      },
      {
        title: 'GRS-RPET-Stoffwechsel',
        description:
          'Tauschen Sie den Standard-Oberstoff aus wasserabweisendem Polyester gegen GRS-zertifiziertes Recycling-RPET mit vergleichbarer Haptik, Beschichtung und Farbstandards.',
        options: ['GRS RPET 600D', 'GRS RPET 1680D'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Prüfung des Tech Packs für ATSB26001, 3D-Mock-up und Freigabe der Artwork-Platzierung am Anti-Diebstahl-Rucksack; anschließend physisches Muster in 7–15 Werktagen aus Jiangmen vor dem Zuschnitt der Serie.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'ATSB26001' },
      {
        label: 'Oberstoff',
        value:
          '600D wasserabweisendes Polyester mit PU-Beschichtung; 1680D Ballistic-Nylon-Upgrade optional',
      },
      { label: 'Futter', value: '210D Polyester (Recycling-RPET oder bedrucktes Markenfutter optional)' },
      { label: 'Reißverschlüsse', value: 'YKK oder SBS — Hauptfach #8, Front- und Seitentaschen #5' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisende Ausrüstung mit PU-Beschichtung; hydrostatischer Druck bis 1.500 mm getestet (Laborbericht verfügbar)',
      },
      {
        label: 'Laptopfach',
        value:
          'Gepolsterte Tasche mit EVA-Schaumstoffboden, passend für Laptops bis 15 Zoll; Tablet-Einschubfach innen',
      },
      {
        label: 'Hauptmerkmale',
        value:
          'Anti-Diebstahl-Rückentasche, Reflektorstreifen, seitlicher USB-Ladedurchlass, gepolstertes Rückenpanel und Trolley-Schlaufe',
      },
      { label: 'Fassungsvermögen', value: '22 L' },
      { label: 'Abmessungen & Gewicht', value: '30 × 13 × 45 cm; 0,88 kg netto (Standardausführung)' },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialien, GRS-zertifiziertes RPET als Option; CPSIA- und EN71-Prüfung für US-/EU-Geschenk- und Jugendprogramme verfügbar; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value:
          'China: 200 Stk., Muster in 7–15 Werktagen; Indonesien: 500 Stk., Serienfertigung in 30–55 Werktagen nach Musterfreigabe & Anzahlung; Bangladesch: 3.000+ Stk., Serienfertigung in 30–55 Werktagen nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 Stk. / Karton',
      cartonSize: '58 × 42 × 48 cm (Platzhalter – Bestätigung nach PPS)',
      grossWeight: '18,5 kg (geschätzt)',
      netWeight: '17,6 kg (geschätzt)',
      cartonsPer20GP: '≈ 430 Kartons (geschätzt)',
      note: 'Kartonanzahl, Kartonabmessungen und Gewichte sind Platzhalter für die Kalkulation. Die endgültigen Verpackungsdaten werden nach dem Vorserienmuster und der Verpackungsfreigabe festgelegt.',
    },
    compliance: [
      'REACH (EU)',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI und ISO 9001:2015 auditiertes Werk',
    ],
    faqs: [
      {
        question: 'Können Sie unser Logo auf diesem Anti-Diebstahl-Business-Rucksack anbringen?',
        answer:
          'Ja. Wir bieten Metallplakette, Siebdruck, Stickerei und Gummipatch an. Die Artwork-Platzierung wird auf einem virtuellen Mock-up bestätigt, bevor ein physisches Muster in 7–15 Werktagen in Jiangmen entsteht.',
      },
      {
        question: 'Wie funktioniert die MOQ im Zwei-Standorte-Modell für dieses Modell?',
        answer:
          'Die Kleinserienfertigung in China beginnt bei 200 Stk. pro Modell für Pilot- oder Mehrfarbenaufträge. Für US-Volumen fertigen wir ab 500 Stk. pro Modell in Indonesien, um den zusätzlichen 25 %-Zuschlag nach US Section 301 zu vermeiden; für EU/UK-Volumen fertigen wir ab 3.000 Stk. pro Modell in Bangladesch mit 0 % Zoll im Rahmen von EU EBA.',
      },
      {
        question: 'Was ist in der FOB-Referenz für ATSB26001 enthalten?',
        answer:
          'Die Referenzspanne von 7,80–11,50 USD pro Stück umfasst die Standardausführung mit gepolstertem 15-Zoll-Laptopfach, Anti-Diebstahl-Rückentasche, Reflektorstreifen und USB-Ladedurchlass. Das finale Angebot hängt von Oberstoff, Reißverschlussmarke, Futter, Logo-Verfahren, Verpackung und Bestellmenge ab.',
      },
      {
        question: 'Welche Compliance-Dokumente sind für diesen Rucksack verfügbar?',
        answer:
          'Die Materialien sind REACH-konform, GRS-zertifiziertes RPET ist als Option erhältlich, und CPSIA- oder EN71-Prüfungen können für US-/EU-Geschenk- und Jugendprogramme organisiert werden. Unsere Werke sind nach BSCI, SEDEX und ISO 9001:2015 auditiert; Prüfberichte werden gemäß Bestellvorgabe ausgestellt.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: '600D wasserabweisendes Polyester',
      lining: '210D Polyester',
      capacity: '22 L',
      size: '30 × 13 × 45 cm',
      weight: '0,88 kg',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  ATSB26002: {
    sku: 'ATSB26002',
    slug: 'fashion-womens-backpack',
    title: 'ATSB26002 Modischer Anti-Diebstahl-Klappenrucksack für Damen — Polyester mit PU-Besatz',
    cardTitle: 'Modischer Anti-Diebstahl-Klappenrucksack für Damen — Polyester mit PU-Besatz',
    metaTitle: 'ATSB26002 Anti-Diebstahl-Klappenrucksack für Damen | Royalbudd',
    metaDescription:
      'ATSB26002 Damen-Anti-Diebstahl-Rucksack aus Polyester mit PU-Besatz, Magnetklappe, goldfarbenen Beschlägen und abnehmbarem Umhängegurt. Muster in 7–15 Werktagen; FOB 9,80–14,20 USD.',
    metaKeywords:
      'Anti-Diebstahl-Rucksack Damen OEM, Polyester-Rucksack mit PU-Besatz, Klappenrucksack mit Magnetverschluss Private Label, Umhängetasche mit abnehmbarem Gurt, Rucksack mit Goldbeschlägen Lieferant',
    b2bDescription:
      'Ein modischer Anti-Diebstahl-Rucksack für Damen, der einen Polyester-Korpus mit PU-Leder-Akzenten, goldfarbenen Schnallen und D-Ringen, einer Frontklappe mit Magnet-Druckknopf und einem abnehmbaren Umhängegurt kombiniert. Der abnehmbare weiße Fell-Pompon-Schlüsselanhänger mit Perlen liefert Private-Label-Einkäufern ein verkaufsfertiges Statement-Stück für saisonale Kollektionen.',
    bodyParagraphs: [
      'ATSB26002 richtet sich an Mode- und Accessoire-Sortimente, die einen kompakten Rucksack mit klarer Klappenlinie suchen. Die Frontklappe schließt mit einem Magnet-Druckknopf; goldfarbene Schnallen und D-Ringe setzen Akzente, während ein abnehmbarer Umhängegurt den Wechsel zwischen Rucksack- und Umhängetaschen-Nutzung ermöglicht.',
      'Der weiße Fell-Pompon-Anhänger mit Perlen ist abnehmbar und lässt sich gegen ein eigenes Markenzeichen, eine andere Farbe oder eine Variante ohne Anhänger tauschen. Materialkombination aus Polyester und PU, Beschläge-Finish und Futter werden mit Stoffmustern beim Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 9.8,
      max: 14.2,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung bei 200–1.000 Stk.; das finale Angebot hängt vom PU-Anteil, dem Anhänger-Detail, dem Beschläge-Finish und der Verpackung ab.',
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
          'Saisonale Mode-Launches, bei denen Pompon-Anhänger, goldfarbene Beschläge und Klappenausrichtung in Kleinserien von 200 Stk. schnell iteriert werden müssen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für kleinere, schnell getaktete Modeprogramme.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Nachbestellungen für US-Boutiquen und Kaufhäuser in Mengen ab 3.000 Stk., die außerhalb des zusätzlichen 25 %-Zuschlags nach US Section 301 bleiben.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien vermeiden den zusätzlichen 25 %-Zuschlag nach US Section 301, unterliegen jedoch weiterhin dem regulären MFN-Grundzollsatz; HS-Code bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'EU/UK-Modeaccessoire-Einkäufer, die saisonale Programme ab 3.000 Stk. mit zollfreier Einfuhr im Rahmen von EU EBA planen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Unterlagen werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Stickerei, Metallplakette oder Thermotransfer auf der Frontklappe oder dem PU-Besatz, um den Magnet-Druckknopf herum platziert, damit die Klappe flach schließt.',
        options: ['Stickerei', 'Metallplakette', 'Thermotransfer'],
      },
      {
        title: 'Pompon-Schlüsselanhänger',
        description:
          'Der weiße Fell-Pompon-Schlüsselanhänger mit Perlen ist abnehmbar; Sie können ihn durch Ihr eigenes Markenzeichen oder eine andere Farbe ersetzen oder für eine klarere Saison-SKU ganz weglassen.',
        options: ['Weißes Fell + Perlen', 'Markenzeichen', 'Ohne Anhänger'],
      },
      {
        title: 'PU-Besatz & Farbblock-Layout',
        description:
          'Korpus- und Akzentfarben lassen sich aus unserer PU-Musterbibliothek zu einem Zwei- oder Dreifarben-Layout passend zu Ihrer Saisonpalette kombinieren.',
        options: ['PU-Akzentfarbe', 'Korpusfarbe', 'Farbblock-Layout'],
      },
      {
        title: 'Goldfarbene Beschläge & Klappe',
        description:
          'Goldfarbene Metallschnallen und D-Ringe sind Standard; Schnallenprofil, Stärke des Magnetverschlusses oder die Befestigung des abnehmbaren Gurts lassen sich anpassen.',
        options: ['Goldfarbenes Finish', 'Schnallenstil', 'Magnetverschluss'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Klappenschnitt, Anhänger-Befestigung und Stickplatzierung werden als 3D-Mock-up freigegeben, bevor ein physisches Muster in Jiangmen zugeschnitten wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'ATSB26002' },
      {
        label: 'Obermaterial',
        value:
          'Polyester-Korpus mit PU-Leder-Akzenten; genaue Materialzusammensetzung Bestätigung mit PPS',
      },
      { label: 'Futter', value: 'Polyester' },
      {
        label: 'Abmessungen',
        value:
          'Endgültige Maße werden am PPS-Muster bestätigt',
      },
      {
        label: 'Verschluss & Trageweise',
        value: 'Frontklappe mit Magnet-Druckknopf; verstellbare Schultergurte und abnehmbarer Umhängegurt',
      },
      { label: 'Beschläge', value: 'Goldfarbene Metallschnallen und D-Ringe' },
      { label: 'Dekoratives Detail', value: 'Weißer Fell-Pompon-Schlüsselanhänger mit Perlen (abnehmbar)' },
      { label: 'Sicherheit', value: 'Anti-Diebstahl-Konstruktion laut Spezifikation' },
      {
        label: 'Reißverschlüsse & Gewicht',
        value:
          'Reißverschlussmarke und Gewicht Bestätigung am PPS-Muster; YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Farben',
        value:
          'Schwarz und Beige laut aktuellen Mustern; Sonderfarben verfügbar',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung von PU-Akzenten und Futter beim PPS; GRS-zertifiziertes RPET-Futter als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt. Schätzangaben können auf Anfrage mit dem Angebot ausgestellt werden.',
    },
    compliance: [
      'REACH-Prüfung von PU-Akzenten und Futter beim PPS',
      'GRS-zertifiziertes RPET-Futter als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Aus welchem Material besteht der ATSB26002?',
        answer:
          'Der Rucksack kombiniert einen Polyester-Korpus mit PU-Leder-Akzenten. Die genaue Zusammensetzung von Korpus und Besatz bestätigen wir anhand Ihres Tech Packs und fixieren sie am PPS mit einer Materialmusterkarte.',
      },
      {
        question: 'Ist der weiße Pompon-Schlüsselanhänger bereits befestigt?',
        answer:
          'Ja, der weiße Fell-Pompon-Schlüsselanhänger mit Perlen gehört als abnehmbares Dekorationselement zum Lieferumfang. Für OEM-Aufträge kann er gegen Ihr eigenes Markenzeichen getauscht, farblich angepasst oder weggelassen werden.',
      },
      {
        question: 'Welche Verschlussart und Beschläge verwendet dieser Mode-Rucksack?',
        answer:
          'Er besitzt eine Frontklappe mit Magnet-Druckknopf, goldfarbene Metallschnallen und D-Ringe, verstellbare Schultergurte sowie einen abnehmbaren Umhängegurt. Das Beschläge-Finish kann passend zu Ihrem Sortiment geändert werden.',
      },
      {
        question: 'Wie bestelle ich den ATSB26002 als Private-Label-Modell?',
        answer:
          'Die MOQ liegt bei 200 Stk. pro Modell. Muster entstehen in 7–15 Werktagen in unserem F&E-Zentrum in Jiangmen, die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung, und die FOB-Referenzspanne beträgt 9,80–14,20 USD pro Stück.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Polyester mit PU-Besatz',
      lining: 'Polyester',
      capacity: '–',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  ATSB26003: {
    sku: 'ATSB26003',
    slug: 'casual-unisex-laptop',
    title: 'ATSB26003 Casual Unisex-Laptop-Rucksack 16 Zoll — Wasserabweisendes Polyester',
    cardTitle: 'Casual Unisex-Laptop-Rucksack 16 Zoll — Wasserabweisendes Polyester',
    metaTitle: 'ATSB26003 16-Zoll-Laptop-Rucksack OEM-Hersteller | Royalbudd',
    metaDescription:
      'ATSB26003 16-Zoll-Laptop-Rucksack: hochdichtes wasserabweisendes Polyester, Reflektorstreifen, seitliche Mesh-Taschen. Muster in 7–15 Werktagen; FOB 6,90–9,80 USD.',
    metaKeywords:
      '16-Zoll-Laptop-Rucksack OEM, Casual Unisex-Rucksack Hersteller, Rucksack mit Reflektorstreifen Lieferant, hochdichtes Polyester-Rucksack mit individuellem Logo, wasserabweisender Laptop-Rucksack China',
    b2bDescription:
      'Ein lässiger Unisex-Laptop-Rucksack für Geräte bis 16 Zoll, gefertigt aus hochdichtem wasserabweisendem Polyester mit Reflektorstreifen für bessere Sichtbarkeit, einem großen Hauptfach mit Reißverschluss, einer Fronttasche und seitlichen Mesh-Taschen. Eine praktische Alltagsbasis für Marken, die ODM-Geschwindigkeit sowie individuelle Optionen bei Material, Futter und Branding benötigen.',
    bodyParagraphs: [
      'ATSB26003 ist ein schlichter Unisex-Tagesrucksack für Pendler, Campus und Freizeit. Das Hauptfach mit Reißverschluss, eine Fronttasche und zwei seitliche Mesh-Taschen schaffen eine übersichtliche Aufteilung; der Reflektorstreifen verbessert die Sichtbarkeit bei schlechten Lichtverhältnissen.',
      'Der Oberstoff aus hochdichtem wasserabweisendem Polyester kann gegen GRS-zertifiziertes RPET getauscht werden; das Laptopfach für Geräte bis 16 Zoll lässt sich mit Schaumstoff oder Fleece neu auskleiden. Aktuelle Musterfarben sind Schwarz, Grün, Grau und Blau, Sonderfarben sind nach Abgleich möglich.',
    ],
    fobRange: {
      min: 6.9,
      max: 9.8,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung bei 200–1.000 Stk.; das finale Angebot richtet sich nach dem bestätigten Polyester-Denier, dem Futter, dem Reflektorbesatz und dem Logo-Verfahren.',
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
          'Markteinführung eines 16-Zoll-Laptop-Rucksacks mit individuellem Futter oder geändertem Reflektorbesatz; die Pilotfertigung von 200 Stk. hält Muster und Überarbeitungen schnell.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; geeignet, wenn schnelle Iterationen wichtiger sind als Zolloptimierung.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Campus- und Elektronikhandelsprogramme, die Mengen ab 3.000 Stk. dieses 16-Zoll-Laptop-Rucksacks ohne den zusätzlichen 25 %-Zuschlag nach US Section 301 benötigen.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Handels- und Firmenprogramme in der EU/UK, die Chargen ab 3.000 Stk. dieses Laptop-Rucksacks mit zollfreiem Zugang im Rahmen von EU EBA planen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Auftrag erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Siebdruck, Stickerei oder Gummipatch auf der Fronttasche oder dem oberen Panel, abseits des Reflektorstreifens platziert, damit die Sichtbarkeit nicht beeinträchtigt wird.',
        options: ['Siebdruck', 'Stickerei', 'Gummipatch'],
      },
      {
        title: 'Laptopfach & Futter',
        description:
          'Das 16-Zoll-Laptopfach kann mit Schaumstoff oder Fleece neu ausgekleidet werden; wählen Sie Futterfarbe, Taschenunterteilungen und Position des Innenetiketts.',
        options: ['Gepolstertes Laptopfach', 'Fleece-Futter', 'Individuelle Futterfarbe'],
      },
      {
        title: 'Reflektorbesatz-Layout',
        description:
          'Der Standard-Reflektorstreifen kann für Campus- und Pendler-Sicherheitsprogramme auf Schultergurte oder Seitenpanels erweitert werden.',
        options: ['Frontstreifen', 'Reflektorbesatz an Gurten', 'Akzente an Seitenpanels'],
      },
      {
        title: 'Material & Farbvarianten',
        description:
          'Wählen Sie hochdichtes Polyester oder wechseln Sie zu GRS-zertifiziertem RPET; aktuelle Musterfarben sind Schwarz, Grün, Grau und Blau, Sonderfarben können abgeglichen werden.',
        options: ['Hochdichtes Polyester', 'GRS-RPET-Option', 'Sonderfarbe'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Fachaufteilung, Passform des 16-Zoll-Laptopfachs und Logoposition werden auf einem 3D-Mock-up freigegeben, bevor das physische Muster in 7–15 Werktagen in Jiangmen entsteht.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'ATSB26003' },
      {
        label: 'Obermaterial',
        value:
          'Hochdichtes Polyester; genauer Denier Bestätigung mit PPS',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Laptop-Passform', value: 'Ausgelegt für Laptops bis 16 Zoll' },
      { label: 'Taschen', value: 'Hauptfach mit Reißverschluss, Fronttasche, seitliche Mesh-Taschen' },
      { label: 'Sichtbarkeit', value: 'Reflektorstreifen für Sichtbarkeit und Gestaltung' },
      {
        label: 'Wasserabweisung',
        value:
          'Langlebiges, wasserabweisendes Material; genaue Beschichtung und Prüfstufe Bestätigung mit PPS',
      },
      {
        label: 'Abmessungen & Gewicht',
        value:
          'Vermessung und Bestätigung am PPS-Muster',
      },
      {
        label: 'Farben',
        value:
          'Schwarz, Grün, Grau und Blau laut aktuellen Mustern',
      },
      {
        label: 'Reißverschluss & Beschläge',
        value: 'YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialoptionen beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt. Schätzangaben sind auf Anfrage mit dem Angebot erhältlich.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Passt ein 16-Zoll-Laptop in den ATSB26003?',
        answer:
          'Ja, der Rucksack ist für Laptops bis 16 Zoll ausgelegt. Wir prüfen das gepolsterte Laptopfach am PPS-Muster gegen die tatsächlichen Abmessungen Ihres Zielgeräts.',
      },
      {
        question: 'Aus welchem Material besteht der Laptop-Rucksack?',
        answer:
          'Der Rucksack besteht aus hochdichtem, wasserabweisendem Polyester. Den genauen Denier und die Beschichtung bestätigen wir beim PPS mit einem Stoffmuster.',
      },
      {
        question: 'Können Sie Reflektorbesatz für die Sicherheit von Pendlern ergänzen?',
        answer:
          'Ein Reflektorstreifen gehört für Sichtbarkeit und Gestaltung zur Standardausstattung. Für OEM-Programme können wir den Reflektorbesatz zudem auf Schultergurte oder Seitenpanels erweitern, ohne den Hauptschnitt zu verändern.',
      },
      {
        question: 'Welche Farb- und MOQ-Optionen gibt es für den ATSB26003?',
        answer:
          'Aktuelle Musterfarben sind Schwarz, Grün, Grau und Blau; Ihre Farbvariante bestätigen wir anhand physischer Muster. Die MOQ liegt bei 200 Stk., die Musterzeit bei 7–15 Werktagen, die Serienfertigung bei 30–55 Werktagen nach Musterfreigabe & Anzahlung; die FOB-Referenz beträgt 6,90–9,80 USD pro Stück.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Hochdichtes wasserabweisendes Polyester',
      lining: '–',
      capacity: '–',
      size: 'Für 16-Zoll-Laptop',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  ATSB26004: {
    sku: 'ATSB26004',
    slug: 'casual-unisex-multi-pocket',
    title: 'ATSB26004 Gesteppter Anti-Diebstahl-Rucksack mit mehreren Fächern, mittelgroß — PU-Leder',
    cardTitle: 'Gesteppter Anti-Diebstahl-Rucksack mit mehreren Fächern, mittelgroß — PU-Leder',
    metaTitle: 'ATSB26004 Gesteppter Anti-Diebstahl-Rucksack aus PU-Leder | Royalbudd',
    metaDescription:
      'ATSB26004 gesteppter Anti-Diebstahl-Rucksack aus PU-Leder mit Frontklappe, Seitentaschen und abnehmbarem Umhängegurt. Muster in 7–15 Werktagen; FOB 10,20–14,80 USD.',
    metaKeywords:
      'Gesteppter PU-Leder-Rucksack OEM, Anti-Diebstahl-Rucksack mit mehreren Fächern Hersteller, gesteppter Rucksack Private Label, Rucksack mit Silberbeschlägen Lieferant, PU-Leder-Umhängetaschen-Rucksack OEM',
    b2bDescription:
      'Ein mittelgroßer Unisex-Rucksack mit mehreren Fächern aus gestepptem PU-Leder, der zwei Schultergurte mit einem oberen Tragegriff und einem abnehmbaren Umhängegurt verbindet. Frontklappenverschluss, Seitentaschen sowie silberfarbene Schnallen und Verschlüsse richten sich an Travel-Retail- und lässige Unisex-Kollektionen, die eine haptische Steppoberfläche suchen.',
    bodyParagraphs: [
      'ATSB26004 kombiniert eine gesteppte PU-Leder-Optik mit einem durchdachten Taschenaufbau für Reisen und den Alltag. Die Frontklappe schützt den Zugang, Seitentaschen nehmen kleinere Gegenstände auf, und der abnehmbare Umhängegurt erweitert die Trageweise über die Schultergurte und den oberen Griff hinaus.',
      'Silberfarbene Metallverschlüsse und Schnallen prägen die Optik; Steppdichte, Panelfarbe, Taschenaufteilung und Futter lassen sich über die Individualisierung anpassen. Steppbild, Klappenausrichtung und Beschläge werden vor dem physischen Muster in Jiangmen auf einem virtuellen Mock-up freigegeben.',
    ],
    fobRange: {
      min: 10.2,
      max: 14.8,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung aus gestepptem PU bei 200–1.000 Stk.; das finale Angebot richtet sich nach der Steppdichte, dem Beschläge-Finish, dem Futter und der Verpackung.',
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
          'Gesteppte PU-Modelle, bei denen Steppdichte, Klappensymmetrie und silberfarbene Beschläge in Startmengen von 200 Stk. einer genauen Prüfung bedürfen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen. Jiangmen eignet sich für kleinere Chargen gesteppter PU-Modelle mit enger Qualitätskontrolle.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Travel-Retail- und Unisex-Accessoireprogramme, die diesen gesteppten Rucksack auf 500 Stk. skalieren und dabei den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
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
          'Reise- und Lifestyle-Händler in der EU/UK, die Programme ab 3.000 Stk. dieses gesteppten Rucksacks mit 0 % Zoll im Rahmen von EU EBA planen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Metallabzeichen, Thermotransfer oder geprägtes Logo auf der gesteppten Front oder dem Klappenrand; wir prüfen die Markierung vor der Musterfertigung auf der Steppoberfläche.',
        options: ['Metallabzeichen', 'Thermotransfer', 'Geprägtes Logo'],
      },
      {
        title: 'Gestepptes PU & Farbvarianten',
        description:
          'Behalten Sie die gesteppte PU-Textur oder passen Sie Steppdichte und Panelfarbe an; aktuelle Muster sind Grau und Schwarz, Sonderfarben sind verfügbar.',
        options: ['Steppdichte', 'Sonderfarbe', 'PU-Finish'],
      },
      {
        title: 'Beschläge & Gurte',
        description:
          'Silberfarbene Metallschnallen und Verschlüsse sind Standard; Beschläge können umgefärbt, die Gurtlänge abgestimmt oder die Beschläge des abnehmbaren Umhängegurts bestätigt werden.',
        options: ['Beschläge-Finish', 'Gurtlänge', 'Abnehmbarer Umhängegurt'],
      },
      {
        title: 'Taschen- & Innenaufteilung',
        description:
          'Passen Sie Tiefe der Seitentaschen, Innenunterteilungen und Futterfarbe an Reise- oder Alltags-Sortimente an.',
        options: ['Seitentaschen', 'Innenunterteilungen', 'Futterfarbe'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Steppmuster, Klappenausrichtung und Beschläge werden auf einem virtuellen Mock-up freigegeben, bevor das physische Muster in Jiangmen genäht wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'ATSB26004' },
      { label: 'Obermaterial', value: 'PU-Leder mit gesteppter Textur' },
      { label: 'Futter', value: 'Polyester' },
      {
        label: 'Größe / Fassungsvermögen',
        value:
          'Mittleres Fassungsvermögen für den täglichen Bedarf (genaue Maße Bestätigung am PPS-Muster)',
      },
      {
        label: 'Trageweise & Taschen',
        value:
          'Zwei Schultergurte, oberer Tragegriff, abnehmbarer Umhängegurt, Frontklappenverschluss, Seitentaschen',
      },
      { label: 'Beschläge', value: 'Silberfarbene Metallschnallen und Verschlüsse' },
      { label: 'Sicherheit', value: 'Anti-Diebstahl-Konstruktion laut Spezifikation' },
      {
        label: 'Reißverschlussmarke & Gewicht',
        value:
          'Bestätigung am PPS-Muster; YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Farben',
        value:
          'Grau und Schwarz laut aktuellen Mustern; Sonderfarben verfügbar',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung von PU und Futter beim PPS; GRS-zertifiziertes RPET-Futter als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt; Schätzangaben können dem Angebot beigefügt werden.',
    },
    compliance: [
      'REACH-Prüfung von gestepptem PU und Futter beim PPS',
      'GRS-zertifiziertes RPET-Futter als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Wie groß ist der gesteppte Rucksack ATSB26004?',
        answer:
          'Der Rucksack bietet ein mittleres Fassungsvermögen für den täglichen Bedarf; die endgültigen Maße bestätigen wir am PPS-Muster. Er lässt sich als Rucksack oder über den abnehmbaren Umhängegurt tragen.',
      },
      {
        question: 'Kann das Steppmuster für einen OEM-Auftrag geändert werden?',
        answer:
          'Ja. Wir können Steppdichte und Panellayout anhand Ihres Tech Packs anpassen; das überarbeitete Steppmuster wird auf einem virtuellen Mock-up geprüft, bevor das physische Muster entsteht.',
      },
      {
        question: 'Welche Beschläge sind am gesteppten Rucksack verbaut?',
        answer:
          'Silberfarbene Metallschnallen und Verschlüsse gehören zur Standardausstattung. Beschläge-Farbe und Schnallenprofil lassen sich für Ihr Sortiment ändern; der genaue Reißverschlusslieferant wird beim Sampling bestätigt.',
      },
      {
        question: 'Wie sind Musterzeit und MOQ beim ATSB26004?',
        answer:
          'Die MOQ liegt bei 200 Stk. pro Modell/Farbe, die Musterfertigung in unserem F&E-Zentrum in Jiangmen dauert 7–15 Werktage, die Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz beträgt 10,20–14,80 USD pro Stück für die Ausführung aus gestepptem PU.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Gestepptes PU-Leder',
      lining: 'Polyester',
      capacity: 'Mittel für den täglichen Bedarf',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  ATSB26005: {
    sku: 'ATSB26005',
    slug: 'minimalist-womens-backpack',
    title: 'ATSB26005 Minimalistischer Anti-Diebstahl-Rucksack für Damen 28 × 16 × 10 cm — PU-Leder',
    cardTitle: 'Minimalistischer Anti-Diebstahl-Rucksack für Damen 28 × 16 × 10 cm — PU-Leder',
    metaTitle: 'ATSB26005 Minimalistischer Anti-Diebstahl-Rucksack aus PU-Leder | Royalbudd',
    metaDescription:
      'ATSB26005 Damen-Anti-Diebstahl-Rucksack aus PU-Leder, ca. 28 × 16 × 10 cm, mattschwarze Beschläge, abnehmbarer Pompon-Anhänger. Muster in 7–15 Werktagen; FOB 9,50–13,80 USD.',
    metaKeywords:
      'Minimalistischer PU-Leder-Rucksack OEM, Damen-Anti-Diebstahl-Rucksack Hersteller, Rucksack mit Pompon-Anhänger Private Label, Rucksack mit mattschwarzen Beschlägen Lieferant, kleiner PU-Rucksack mit Logo',
    b2bDescription:
      'Ein kompakter minimalistischer Damen-Rucksack aus glattem PU-Leder, rund 28 × 16 × 10 cm groß, mit zwei oberen Tragegriffen, verstellbaren Schultergurten und einem abnehmbaren Pompon-Accessoire. Mattschwarze Reißverschlüsse und Verschlüsse halten die Beschläge zurückhaltend, damit die Anti-Diebstahl-Silhouette im Handel klar wirkt.',
    bodyParagraphs: [
      'ATSB26005 ist ein kleiner Begleitrucksack für Frauen, der auf eine klare, reduzierte Linie setzt. Zwei obere Tragegriffe und verstellbare Schultergurte ermöglichen wechselnde Trageweisen; das abnehmbare Pompon-Accessoire setzt einen saisonalen Akzent, ohne den Schnitt zu verändern.',
      'Das glatte PU-Leder in Kombination mit mattschwarzen Reißverschlüssen und Verschlüssen ergibt ein zurückhaltendes Erscheinungsbild. Gegenwärtige Musterfarben sind Schwarz und Khaki; Futter, Etiketten, Beschläge-Finish und Anhänger lassen sich mit einem virtuellen Mock-up und am Vorserienmuster (PPS) abstimmen.',
    ],
    fobRange: {
      min: 9.5,
      max: 13.8,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung aus glattem PU bei 200–1.000 Stk.; das finale Angebot richtet sich nach dem Beschläge-Finish, dem Anhänger-Detail, dem Futter und der Verpackung.',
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
          'Kompakte PU-Rucksäcke mit bestimmtem Anhänger oder mattschwarzem Beschläge-Finish; Jiangmen fertigt Kleinserien von 200 Stk. und Detailüberarbeitungen zügig.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für kleinere, detailgetriebene Accessoire-Chargen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Boutiqueketten, die diesen minimalistischen Damen-Rucksack auf 500 Stk. für saisonale Nachbestellungen skalieren, ohne den zusätzlichen 25 %-Zuschlag nach US Section 301.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Accessoire-Kollektionen in der EU/UK, die Bestellungen ab 3.000 Stk. dieses kleinen PU-Rucksacks mit zollfreier Einfuhr im Rahmen von EU EBA planen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Auftrag erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logodruck, Prägung oder kleines Metallabzeichen auf der glatten PU-Front; die Platzierung wird auf einem digitalen Proof an der Frontkontur geprüft.',
        options: ['Logodruck', 'Geprägtes Logo', 'Metallabzeichen'],
      },
      {
        title: 'Abnehmbarer Pompon & Anhänger',
        description:
          'Behalten Sie den abnehmbaren Pompon oder ersetzen Sie ihn über die vorhandene Befestigungsschlaufe am Griff durch ein Markenzeichen oder eine Quaste.',
        options: ['Pompon', 'Markenzeichen', 'Quaste'],
      },
      {
        title: 'Beschläge-Finish',
        description:
          'Mattschwarze Metallreißverschlüsse und Verschlüsse sind Standard; Gunmetal, Schwarz-Nickel oder Goldton können für Ihr Sortiment angeboten werden.',
        options: ['Mattschwarz', 'Gunmetal', 'Goldton'],
      },
      {
        title: 'Innenraum & Etikettierung',
        description:
          'Individuelles Futter, Markenetikett und Verpackung; Kartenfächer oder Taschenunterteilungen lassen sich anhand Ihres Tech Packs anpassen.',
        options: ['Innenaufteilung', 'Markenetikett', 'Verpackung'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Glattes PU-Finish, Anhänger-Befestigung und Beschläge-Farbe werden auf einem virtuellen Mock-up freigegeben, bevor das Muster in 7–15 Werktagen in Jiangmen entsteht.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'ATSB26005' },
      { label: 'Obermaterial', value: 'Hochwertiges PU-Leder mit glattem Finish' },
      { label: 'Futter', value: 'Polyester' },
      {
        label: 'Abmessungen',
        value: 'Ca. 28 × 16 × 10 cm (geschätzt; endgültige Maße Bestätigung mit PPS)',
      },
      {
        label: 'Trageweise & Merkmale',
        value:
          'Zwei obere Tragegriffe, verstellbare Schultergurte, abnehmbares Pompon-Accessoire, Anti-Diebstahl-Konstruktion',
      },
      { label: 'Beschläge', value: 'Mattschwarze Metallreißverschlüsse und Verschlüsse' },
      {
        label: 'Reißverschlussmarke & Gewicht',
        value:
          'Bestätigung am PPS-Muster; YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Farben',
        value:
          'Schwarz und Khaki laut aktuellen Mustern; Sonderfarboptionen verfügbar',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung von glattem PU und Futter beim PPS; GRS-zertifiziertes RPET-Futter als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '40 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt; Schätzangaben sind auf Anfrage mit dem Angebot erhältlich.',
    },
    compliance: [
      'REACH-Prüfung von glattem PU und Futter beim PPS',
      'GRS-zertifiziertes RPET-Futter als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Welche Maße und Trageoptionen hat der ATSB26005?',
        answer:
          'Der Rucksack misst etwa 28 × 16 × 10 cm und verfügt über zwei obere Tragegriffe sowie verstellbare Schultergurte. Die Maße sind geschätzt; wir vermessen und fixieren die endgültigen Werte am PPS-Muster.',
      },
      {
        question: 'Können wir das Pompon-Accessoire durch ein eigenes Markenzeichen ersetzen?',
        answer:
          'Ja. Der Pompon ist abnehmbar und lässt sich ohne Änderung am Rucksackschnitt gegen ein Markenzeichen, eine Quaste oder einen Metallschlüsselring tauschen; die Befestigungsschlaufe bleibt am Griff erhalten.',
      },
      {
        question: 'Welches Beschläge-Finish verwendet der minimalistische Rucksack?',
        answer:
          'Die Standardausführung nutzt mattschwarze Metallreißverschlüsse und Verschlüsse. Gunmetal, Schwarz-Nickel oder Goldton können für OEM-Aufträge eingesetzt werden und werden beim Sampling bestätigt.',
      },
      {
        question: 'Welche MOQ, Musterzeit und FOB-Referenz gelten für den ATSB26005?',
        answer:
          'Die MOQ beträgt 200 Stk. pro Modell/Farbe. Muster entstehen in 7–15 Werktagen in Jiangmen, die Serienfertigung dauert 30–55 Werktage nach Musterfreigabe & Anzahlung, und die FOB-Referenzspanne für diese Ausführung aus glattem PU beträgt 9,50–13,80 USD pro Stück.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Glattes PU-Leder',
      lining: 'Polyester',
      capacity: '–',
      size: '28 × 16 × 10 cm (ca.)',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  ATSB26006: {
    sku: 'ATSB26006',
    slug: 'fashion-womens-color-block',
    title: 'ATSB26006 Color-Block-Anti-Diebstahl-Tote-Bag 30 × 25 × 12 cm — PU-Leder',
    cardTitle: 'Color-Block-Anti-Diebstahl-Tote-Bag 30 × 25 × 12 cm — PU-Leder',
    metaTitle: 'ATSB26006 Color-Block-Anti-Diebstahl-Tote-Bag aus PU-Leder | Royalbudd',
    metaDescription:
      'ATSB26006 Color-Block-Tote-Bag aus PU-Leder mit Diebstahlschutz, ca. 30 × 25 × 12 cm, oberem Tragegriff und abnehmbarem Schultergurt. Muster in 7–15 Werktagen; FOB 10,80–15,50 USD.',
    metaKeywords:
      'Color-Block-Tote-Bag OEM, Anti-Diebstahl-Tote-Bag aus PU-Leder Hersteller, Damen-Tote-Bag Private Label, Patchwork-PU-Tote-Bag Lieferant, Tote-Bag mit abnehmbarem Schultergurt individuell',
    b2bDescription:
      'Eine mittelgroße Damen-Tote-Bag mit Color-Block-Patchwork-Front, oberem Tragegriff und abnehmbarem Schultergurt, konstruiert auf einem Anti-Diebstahl-Layout. Sauber vernähte PU-Panels und die Maße von 30 × 25 × 12 cm machen sie zu einem starken Private-Label-Stück für Mode- und Lifestyle-Händler, die abgestimmte Tote-Linien beziehen.',
    bodyParagraphs: [
      'ATSB26006 verbindet die Geräumigkeit einer Tote-Bag mit einer klar gegliederten Patchwork-Front aus PU-Leder. Der obere Tragegriff eignet sich für die Handtragenutzung, der abnehmbare Schultergurt für den Schultertransport; Innenfächer lassen sich nach Tech Pack neu ordnen.',
      'Die Farbaufteilung der Patchwork-Panels wird aus der PU-Musterbibliothek gewählt; aktuelle Muster umfassen Grau, Blau und Schwarz, ältere Muster Beige und Braun. Nahtverlauf, Farbteilung und Logoposition werden vor dem Nähen des Musters in Jiangmen digital freigegeben.',
    ],
    fobRange: {
      min: 10.8,
      max: 15.5,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standard-Tote-Bag aus PU-Patchwork bei 200–1.000 Stk.; das finale Angebot hängt von der Anzahl der Panels, der PU-Qualität, den Gurtbeschlägen und der Verpackung ab.',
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
          'Entwicklung von Color-Block-Tote-Bags, bei denen Farbteilung der Panels und Nahtführung am Tragegriff schnell gemustert werden müssen, beginnend bei 200 Stk.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für Kleinserien-Tests mit Color-Block-Tote-Bags.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Tote-Bag-Programme für US-Kaufhäuser und Boutiquen mit Bestellmengen ab 3.000 Stk., die den zusätzlichen 25 %-Zuschlag nach US Section 301 vermeiden.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Lifestyle-Händler in der EU/UK, die Color-Block-Tote-Bag-Bestellungen ab 3.000 Stk. planen und für zollfreie Einfuhr im Rahmen von EU EBA qualifiziert sind.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo & Branding',
        description:
          'Logodruck, geprägter Patch oder Webetikett auf dem glatten PU-Frontpanel; die Platzierung wird auf einem virtuellen Mock-up rund um die Patchwork-Nähte geprüft.',
        options: ['Logodruck', 'Geprägter Patch', 'Webetikett'],
      },
      {
        title: 'Color-Block-Panels',
        description:
          'Wählen Sie die Farben der Patchwork-Panels aus unserer PU-Musterbibliothek; aktuelle Muster umfassen Grau, Blau und Schwarz, ältere Muster Beige und Braun.',
        options: ['Patchwork-Farben', 'Einfarbige Variante', 'PU-Musterabgleich'],
      },
      {
        title: 'Gurt & Tragekonfiguration',
        description:
          'Oberer Tragegriff und abnehmbarer Schultergurt sind Standard; passen Sie Gurtlänge oder Griffhöhe an oder ergänzen Sie eine Umhängegurt-Option für Ihren Markt.',
        options: ['Oberer Tragegriff', 'Abnehmbarer Schultergurt', 'Individuelle Gurtlänge'],
      },
      {
        title: 'Innenaufteilung & Verpackung',
        description:
          'Ordnen Sie Innentaschen neu, ergänzen Sie Markenfutter oder geschenkfertige Handelsverpackung für Kaufhaus- und Boutiquenprogramme.',
        options: ['Innenaufteilung', 'Markenfutter', 'Handelsverpackung'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Lage der Patchwork-Nähte, Farbteilung und Logoposition werden digital freigegeben, bevor das Muster in 7–15 Werktagen in Jiangmen genäht wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'ATSB26006' },
      {
        label: 'Obermaterial',
        value:
          'PU-Leder mit Color-Block-Patchwork-Panels; aktuelle Muster in Grau, Blau und Schwarz',
      },
      { label: 'Futter', value: 'Polyester' },
      { label: 'Abmessungen', value: 'Ca. 30 × 25 × 12 cm (mittelgroße Tote-Bag)' },
      {
        label: 'Trageweise & Merkmale',
        value:
          'Oberer Tragegriff, abnehmbarer Schultergurt, saubere Nahtführung, Anti-Diebstahl-Konstruktion',
      },
      {
        label: 'Reißverschlussmarke & Beschläge',
        value:
          'Bestätigung am PPS-Muster; YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Gewicht',
        value: 'Bestätigung am PPS-Muster',
      },
      {
        label: 'Farben',
        value:
          'Grau, Blau und Schwarz laut aktuellen Mustern; Sonderfarbvarianten verfügbar',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung von PU-Panels und Futter beim PPS; GRS-zertifiziertes RPET-Futter als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt; Schätzangaben sind auf Anfrage erhältlich.',
    },
    compliance: [
      'REACH-Prüfung von PU-Panels und Futter beim PPS',
      'GRS-zertifiziertes RPET-Futter als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Ist die Tote-Bag ATSB26006 in Beige und Braun erhältlich?',
        answer:
          'Aktuelle Muster umfassen Grau, Blau und Schwarz, ältere Muster ein Beige-Braun-Patchwork. Wir gleichen Ihre Wunschfarben anhand von PU-Mustern ab und fixieren die endgültige Farbvariante am PPS-Muster.',
      },
      {
        question: 'Wie groß ist die Tote-Bag ATSB26006 und wie wird sie getragen?',
        answer:
          'Sie ist eine mittelgroße Tote-Bag mit etwa 30 × 25 × 12 cm sowie einem oberen Tragegriff und einem abnehmbaren Schultergurt für Hand- oder Schultertransport. Die Innenaufteilung lässt sich anhand Ihres Tech Packs anpassen.',
      },
      {
        question: 'Enthält der ATSB26006 Funktionen zum Diebstahlschutz?',
        answer:
          'Ja, die Tote-Bag ist als Anti-Diebstahl-Modell konzipiert. Verschluss und Taschenpositionierung besprechen wir mit Ihnen während des Samplings, damit das endgültige Layout den Anforderungen Ihres Marktes entspricht.',
      },
      {
        question: 'Wie hoch sind MOQ und FOB-Referenz für diese Tote-Bag?',
        answer:
          'Die MOQ beginnt bei 200 Stk. pro Modell/Farbe, Muster entstehen in 7–15 Werktagen in Jiangmen, die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz beträgt 10,80–15,50 USD pro Stück für die Standardausführung aus PU-Patchwork.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Color-Block-PU-Leder',
      lining: 'Polyester',
      capacity: '–',
      size: '30 × 25 × 12 cm (ca.)',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  ATSB26007: {
    sku: 'ATSB26007',
    slug: 'classic-unisex-pu-anti-theft-backpack',
    title: 'ATSB26007 Klassischer Craquelé-PU-Anti-Diebstahl-Klappenrucksack 25 × 30 × 10 cm — PU-Leder',
    cardTitle: 'Klassischer Craquelé-PU-Anti-Diebstahl-Klappenrucksack 25 × 30 × 10 cm — PU-Leder',
    metaTitle: 'ATSB26007 Anti-Diebstahl-Klappenrucksack aus PU-Leder | Royalbudd',
    metaDescription:
      'ATSB26007 Anti-Diebstahl-Klappenrucksack aus Craquelé-PU-Leder, 25 × 30 × 10 cm, Klappe mit Druckknöpfen, abnehmbarer Umhängegurt. Muster in 7–15 Werktagen; FOB 11,50–16,80 USD.',
    metaKeywords:
      'Craquelé-PU-Leder Anti-Diebstahl-Rucksack OEM, klassischer Klappenrucksack Hersteller, Umhängetaschen-Rucksack mit abnehmbarem Gurt Private Label, PU-Rucksack mit individuellem Logo, Klappenrucksack mit Diebstahlschutz Lieferant',
    b2bDescription:
      'Ein strukturierter Unisex-Anti-Diebstahl-Rucksack aus PU-Leder mit Craquelé-Finish, rund 25 × 30 × 10 cm groß, mit Druckknopf-Topklappe, vorderer Reißverschlusstasche und abnehmbarem Umhängegurt. Konzipiert für Private-Label-Accessoiremarken, die eine klassisch anmutende Pendler-Silhouette mit silberfarbenen Reißverschlüssen und D-Ringen sowie volle Kontrolle über Logoprägung, Etikettierung und Verpackung suchen.',
    bodyParagraphs: [
      'ATSB26007 setzt auf eine klare Klappenform mit Druckknöpfen, eine vordere Reißverschlusstasche und einen abnehmbaren Umhängegurt. Silberfarbene Reißverschlüsse und D-Ringe ergänzen die Craquelé-Oberfläche; der Rucksack lässt sich als Rucksack oder als Umhängetasche tragen.',
      'Für OEM-Programme können Reißverschlüsse und D-Ringe auch in Mattschwarz, Antikmessing oder Goldton ausgeführt werden. Größe und Materialstärke lassen sich anhand eines Tech Packs oder einer CAD-Zeichnung anpassen; endgültige Maße, Prägetiefe und Beschläge-Farbe werden am Vorserienmuster (PPS) fixiert.',
    ],
    fobRange: {
      min: 11.5,
      max: 16.8,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung aus Craquelé-PU bei 200–1.000 Stk.; das finale Angebot richtet sich nach der PU-Qualität, dem Craquelé-Finish, dem Beschläge-Finish und der Verpackung.',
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
          'Hochwertige Craquelé-PU-Chargen, bei denen Klappenausrichtung, Prägetiefe und D-Ring-Farbe in Jiangmen genau geprüft werden, bevor von 200 Stk. aus skaliert wird.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen unterstützt kleinere Chargen mit detaillierten Endkontrollen.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Nachbestellungen für den US-Handel mit diesem Unisex-PU-Klappenrucksack ab 3.000 Stk.; die Montage in Indonesien hält den Auftrag außerhalb des zusätzlichen 25 %-Zuschlags nach US Section 301.',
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
          'Modeaccessoire-Programme in der EU/UK, die Chargen ab 3.000 Stk. dieses PU-Klappenrucksacks mit 0 % Zoll im Rahmen von EU EBA benötigen.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Unterlagen werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Stickerei, Thermotransfer oder Webetikett auf der Topklappe oder der Fronttasche; Größe und Position des Emblems werden vor der Musterfertigung auf dem virtuellen Proof markiert.',
        options: ['Stickerei', 'Thermotransfer', 'Webetikett'],
      },
      {
        title: 'Craquelé-PU & Material-Upgrades',
        description:
          'Behalten Sie das Craquelé-PU-Finish oder erhöhen Sie Stärke und Haptik von Obermaterial und Besatz; Sondermaße über 25 × 30 × 10 cm hinaus sind anhand eines Tech Packs möglich.',
        options: ['Craquelé-PU', 'Material-Upgrade', 'Sondermaße'],
      },
      {
        title: 'Beschläge-Finish',
        description:
          'Silberfarbene Reißverschlüsse und D-Ringe sind Standard; für Ihr Sortiment kann auf Mattschwarz, Antikmessing oder Goldton gewechselt werden.',
        options: ['Silberton', 'Mattschwarz', 'Antikmessing'],
      },
      {
        title: 'Innenraum & Etikettierung',
        description:
          'Individuelle Futterfarbe, inneres Markenetikett, Pflegeetikett und Hangtag-Layout werden gemeinsam mit dem Verpackungs-Artwork bestätigt.',
        options: ['Individuelles Futter', 'Markenetikett', 'Hangtag & Verpackung'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Klappenschnitt, Logoplatzierung und Beschläge-Farbe werden auf einem 3D-Mock-up freigegeben, bevor ein physisches Muster in Jiangmen zugeschnitten wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'ATSB26007' },
      {
        label: 'Obermaterial',
        value: 'PU-Leder mit Craquelé-Textur-Finish (individuelle Material-Upgrades verfügbar)',
      },
      { label: 'Futter', value: 'Polyester' },
      { label: 'Abmessungen', value: 'Ca. 25 × 30 × 10 cm (Standardmaß; Sondermaße möglich)' },
      {
        label: 'Verschluss & Taschen',
        value: 'Topklappe mit Druckknöpfen, vordere Reißverschlusstasche, abnehmbarer Umhängegurt',
      },
      { label: 'Beschläge', value: 'Silberfarbene Reißverschlüsse und D-Ringe' },
      { label: 'Anti-Diebstahl-Funktion', value: 'Anti-Diebstahl-Konstruktion laut Spezifikation' },
      {
        label: 'Reißverschlussmarke & Gewicht',
        value:
          'Bestätigung am PPS-Muster; YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Farben',
        value:
          'Schwarz, Braun und Creme laut aktuellen Mustern; Sonderfarben verfügbar',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung von Craquelé-PU und Futter beim PPS; GRS-zertifiziertes RPET-Futter als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt; Schätzangaben können mit dem Angebot geliefert werden.',
    },
    compliance: [
      'REACH-Prüfung von Craquelé-PU und Futter beim PPS',
      'GRS-zertifiziertes RPET-Futter als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Welche Beschläge sind am Klappenrucksack ATSB26007 verbaut?',
        answer:
          'Die Standardausführung nutzt silberfarbene Reißverschlüsse und D-Ringe mit einer Topklappe aus Druckknöpfen. Für OEM-Aufträge können Sie Mattschwarz, Goldton oder Antikmessing anfragen, ohne den Schnitt zu ändern.',
      },
      {
        question: 'Können Sie den ATSB26007 in einer anderen Größe oder aus einem anderen Material fertigen?',
        answer:
          'Ja. Die Maße 25 × 30 × 10 cm sind das Referenzmaß; Sondermaße und Upgrades des PU-Finishs sind anhand eines Tech Packs oder einer CAD-Zeichnung möglich, und die angepassten Maße werden am PPS fixiert.',
      },
      {
        question: 'Wie wird das Logo auf diesem PU-Leder-Rucksack angebracht?',
        answer:
          'Stickerei, Thermotransfer und Webetikett sind auf der Klappe oder der Fronttasche möglich. Die Artwork-Position bestätigen wir auf einem virtuellen Mock-up, bevor das Muster in Jiangmen entsteht.',
      },
      {
        question: 'Wie hoch sind MOQ und Musterzeit beim ATSB26007?',
        answer:
          'Die MOQ beträgt 200 Stk. pro Modell/Farbe, individuelle Muster entstehen in 7–15 Werktagen in Jiangmen, die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenzspanne beträgt 11,50–16,80 USD pro Stück für die Standardausführung aus Craquelé-PU.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Craquelé-PU-Leder',
      lining: 'Polyester',
      capacity: '–',
      size: '25 × 30 × 10 cm (ca.)',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BB26001: {
    sku: 'BB26001',
    slug: 'business-unisex-multi-pocket',
    title: 'BB26001 3-teiliges Business-Rucksack-Set (großer Rucksack + Umhängetasche + Clutch) — Hochdichtes Polyester',
    cardTitle: '3-teiliges Business-Rucksack-Set (großer Rucksack + Umhängetasche + Clutch) — Hochdichtes Polyester',
    metaTitle: 'BB26001 3-teiliges Business-Rucksack-Set OEM | Royalbudd',
    metaDescription:
      'BB26001 3-teiliges Business-Set: großer Rucksack, Umhängetasche und kleine Clutch aus hochdichtem Polyester mit gepolstertem Rückenpanel. Muster in 7–15 Werktagen; FOB 11,50–16,20 USD.',
    metaKeywords:
      '3-teiliges Business-Rucksack-Set OEM, abgestimmtes Set aus Umhängetasche und Clutch Hersteller, Firmengeschenk-Rucksack-Set Private Label, hochdichtes Polyester-Rucksack-Set Lieferant, Business-Rucksack-Set mit mehreren Fächern',
    b2bDescription:
      'Ein aufeinander abgestimmtes dreiteiliges Business-Set — großer Rucksack mit mehreren Fächern, mittelgroße Umhängetasche und kleine Clutch — aus hochdichtem Polyester mit verstärkten Nähten und gepolstertem Rückenpanel. Konzipiert für Private-Label-Firmengeschenke, Travel Retail und Business-Accessoire-Kollektionen, die mehrere Preisstufen aus einer zusammenpassenden Familie anbieten möchten.',
    bodyParagraphs: [
      'BB26001 bündelt drei aufeinander abgestimmte Taschen in einer Farbwelt: einen großen Rucksack mit mehreren Reißverschlussfächern, eine mittelgroße Umhängetasche und eine kleine Clutch. Verstärkte Nähte, schwarze Reißverschlüsse und Schnallen sowie ein gepolstertes Rückenpanel mit verstellbaren Schultergurten richten sich an Firmengeschenk- und Handelsprogramme.',
      'Logo-Druck oder Stickerei lässt sich über alle drei Teile hinweg mit abgestimmter Fadenfarbe anbringen. Die Zusammenstellung des Sets, die Farben von Korpus und Besatz sowie die Geschenkverpackung werden gemeinsam mit dem Etikettensatz entwickelt und am Vorserienmuster (PPS) bestätigt.',
    ],
    fobRange: {
      min: 11.5,
      max: 16.2,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne pro 3-teiligem Set bei 200–1.000 Sets; das finale Angebot richtet sich nach den Teilegrößen, der Materialqualität, dem Logo-Verfahren und der Geschenkverpackung.',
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
          'Abstimmung von drei passenden Teilen in einer Farbwelt für Firmengeschenk-Piloten, mit Testchargen von 200 Sets im Rahmen der MOQ von 200 Stk.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für schnell getaktete Geschenksets und kleinere Farbstaffeln.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Firmengeschenk- und Handelsprogramme in den USA mit Bestellmengen ab 3.000 Sets; die Fertigung in Indonesien vermeidet den zusätzlichen 25 %-Zuschlag nach US Section 301.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Einkäufer für Firmengeschenke und Travel Retail in der EU/UK, die Programme ab 3.000 Sets planen und für zollfreie Einfuhr im Rahmen von EU EBA qualifiziert sind.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Unterlagen werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Logo-Druck oder Stickerei auf Rucksack, Umhängetasche und Clutch, damit alle drei Teile ein gemeinsames Markenzeichen tragen; die Fadenfarbe wird auf den Besatz abgestimmt.',
        options: ['Logo-Druck', 'Stickerei', 'Abgestimmte Fadenfarbe'],
      },
      {
        title: 'Zusammensetzung des 3-teiligen Sets',
        description:
          'Behalten Sie die Kombination aus großem Rucksack, mittelgroßer Umhängetasche und kleiner Clutch oder passen Sie Teilegrößen und Geschenkbox-Verpackung für eine andere Set-Stufe an.',
        options: ['3-teiliges Set', 'Größenmischung der Teile', 'Geschenkbox-Set'],
      },
      {
        title: 'Besatz & Farbvariante',
        description:
          'Schwarze Reißverschlüsse, Schnallen und schwarzer Besatz sind Standard; wählen Sie Korpusfarben, Kontrastfarben für den Besatz oder goldfarbene Branding-Applikationen.',
        options: ['Korpusfarbe', 'Kontrastbesatz', 'Verstärkte Nähte'],
      },
      {
        title: 'Futter & Etiketten',
        description:
          'Individuelles Innenfutter, bedrucktes Etikett und Pflegeetikett für alle drei Teile; das Verpackungs-Artwork wird gemeinsam mit dem Etikettensatz entwickelt.',
        options: ['Individuelles Futter', 'Markenetiketten', 'Verpackungs-Artwork'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Das komplette dreiteilige Set wird digital als Mock-up für Farb- und Besatzabstimmung erstellt, bevor die Muster in Jiangmen genäht werden.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BB26001' },
      {
        label: 'Obermaterial',
        value: 'Hochdichtes Polyester mit strapazierfähiger Webart und verstärkten Nähten',
      },
      { label: 'Futter', value: 'Polyester' },
      { label: 'Set-Inhalt', value: 'Großer Rucksack, mittelgroße Umhängetasche, kleine Clutch' },
      { label: 'Rückenpanel & Gurte', value: 'Gepolstertes Rückenpanel, verstellbare Schultergurte' },
      { label: 'Taschen', value: 'Mehrere Fächer mit Reißverschluss' },
      { label: 'Beschläge', value: 'Schwarze Reißverschlüsse und Schnallen' },
      {
        label: 'Abmessungen & Gewicht',
        value:
          'Bestätigung pro Teil am PPS-Muster',
      },
      {
        label: 'Farben',
        value:
          'Grau, Rot und Schwarz laut aktuellen Mustern; weitere Farben und Branding auf Anfrage',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Sets; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 Sets / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Geschenkverpackungsfreigabe bestätigt; Schätzangaben sind auf Anfrage erhältlich.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Was gehört zum dreiteiligen Set BB26001?',
        answer:
          'Das Set enthält einen großen Rucksack, eine mittelgroße Umhängetasche und eine kleine Clutch aus derselben Materialfamilie mit abgestimmter Besatzsprache. Teilegrößen und Verpackung lassen sich für Firmengeschenk- oder Handelsprogramme anpassen.',
      },
      {
        question: 'Können alle drei Teile dasselbe Logo tragen?',
        answer:
          'Ja. Logo-Druck oder Stickerei lassen sich mit abgestimmter Fadenfarbe auf jedem Teil anbringen; die Platzierung auf Rucksack, Umhängetasche und Clutch wird gemeinsam geprüft.',
      },
      {
        question: 'Welches Material und welche Polsterung verwendet der Rucksack?',
        answer:
          'Der Hauptrucksack besteht aus hochdichtem Polyester mit strapazierfähiger Webart, verstärkten Nähten, schwarzen Reißverschlüssen und Schnallen, einem gepolsterten Rückenpanel und verstellbaren Schultergurten.',
      },
      {
        question: 'Wie hoch sind MOQ und FOB-Referenz für das Set?',
        answer:
          'Die MOQ liegt bei 200 Sets pro Modell. Muster entstehen in 7–15 Werktagen in Jiangmen, die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung, und die FOB-Referenzspanne beträgt 11,50–16,20 USD pro Set.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Hochdichtes Polyester',
      lining: 'Polyester',
      capacity: '3-teiliges Set',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BB26004: {
    sku: 'BB26004',
    slug: 'business-unisex-multi-pocket-backpack',
    title: 'BB26004 Geometrisches 3-teiliges Business-Rucksack-Set 30 × 15 × 45 cm — Wasserabweisendes Polyester',
    cardTitle: 'Geometrisches 3-teiliges Business-Rucksack-Set 30 × 15 × 45 cm — Wasserabweisendes Polyester',
    metaTitle: 'BB26004 Geometrisches 3-teiliges Business-Rucksack-Set | Royalbudd',
    metaDescription:
      'BB26004 geometrisches 3-teiliges Set: Rucksack aus wasserabweisendem Polyester, 30 × 15 × 45 cm, plus Umhängetasche und kleines Beutelchen. Muster in 7–15 Werktagen; FOB 11,80–16,50 USD.',
    metaKeywords:
      'Geometrisches Business-Rucksack-Set OEM, 3-teiliges Set aus Rucksack, Umhängetasche und Beutel Hersteller, wasserabweisendes Polyester-Rucksack-Set Private Label, Rucksack mit gesplicten Panels Lieferant, modulares Business-Taschenset',
    b2bDescription:
      'Ein modulares dreiteiliges Business-Set rund um einen Hauptrucksack im Format 30 × 15 × 45 cm mit geometrischem Spliced-Panel-Design, dazu eine passende Umhängetasche und ein kleines Beutelchen. Hochdichtes wasserabweisendes Polyester, ein gepolstertes Rückenpanel und mehrere Reißverschlussfächer geben Firmen- und Travel-Retail-Einkäufern ein abgestimmtes Set mit stärkerer visueller Identität als ein schlichter Einzelrucksack.',
    bodyParagraphs: [
      'BB26004 verbindet einen Hauptrucksack mit geometrisch gesplicten Panels, eine passende Umhängetasche und ein kleines Beutelchen zu einem modularen Set. Mehrere Reißverschlussfächer und das gepolsterte Rückenpanel unterstützen den täglichen Arbeitsweg ebenso wie Geschäftsreisen.',
      'Der Oberstoff aus hochdichtem wasserabweisendem Polyester kann gegen GRS-zertifiziertes RPET oder einen schwereren Denier aufgewertet werden. Die Farbteilung der Panels, das Logo auf der gesplicten Fläche und die Proportionen des Beutelchens werden vor dem Muster in Jiangmen auf einem 3D-Proof abgestimmt.',
    ],
    fobRange: {
      min: 11.8,
      max: 16.5,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne pro 3-teiligem Set bei 200–1.000 Sets; das finale Angebot richtet sich nach der Komplexität der Panel-Splicing-Verarbeitung, der Stoffqualität, dem Logo-Verfahren und der Verpackung.',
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
          'Test gesplicter geometrischer Panels und abgestimmten Besatzes über ein dreiteiliges Set hinweg; Startchargen von 200 Sets werden in Jiangmen gefertigt.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für designintensive Muster mit gesplicten Panels.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Business-Geschenk- und Travel-Retail-Programme mit Bestellmengen ab 3.000 Sets dieser wasserabweisenden dreiteiligen Kollektion; Indonesien vermeidet den zusätzlichen 25 %-Zuschlag nach US Section 301.',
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
          'Firmen- und Travel-Retail-Einkäufer in der EU/UK, die Bestellungen ab 3.000 Sets platzieren und für 0 % Zoll im Rahmen von EU EBA qualifiziert sind.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Auftrag erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Stickerei, Thermotransfer oder Gummipatch auf dem geometrischen Panel; die Splicing-Nähte werden freigehalten, damit das Logo plan aufliegt.',
        options: ['Stickerei', 'Thermotransfer', 'Gummipatch'],
      },
      {
        title: 'Splicing & Panelmuster',
        description:
          'Die geometrisch gesplicten Panels lassen sich in neuen Farbblöcken neu anordnen oder für Ihre Markenrichtung zu einem klareren Zweiton-Layout reduzieren.',
        options: ['Gesplicte Farbvariante', 'Zweiton-Panels', 'Panelgeometrie'],
      },
      {
        title: 'Material & Wasserabweisung',
        description:
          'Hochdichtes wasserabweisendes Polyester ist Standard; für Premium-Programme kann auf GRS-zertifiziertes RPET oder einen schwereren Denier aufgewertet werden.',
        options: ['Hochdichtes Polyester', 'GRS-RPET-Oberstoff', 'Schwererer Denier'],
      },
      {
        title: 'Modulare Set-Teile',
        description:
          'Behalten Sie die Konfiguration aus Hauptrucksack, Umhängetasche und Beutelchen oder passen Sie Beutelproportionen und Besatz an den angestrebten Handels-Setpreis an.',
        options: ['3-teiliges modulares Set', 'Beutelgröße', 'Abgestimmter Besatz'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Panel-Splicing, Farbblock-Layout und Logoposition werden auf einem 3D-Proof freigegeben, bevor das Muster in Jiangmen genäht wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BB26004' },
      { label: 'Obermaterial', value: 'Hochdichtes Polyester mit wasserabweisendem Finish' },
      { label: 'Futter', value: 'Polyester' },
      { label: 'Abmessungen', value: 'Ca. 30 × 15 × 45 cm (Hauptrucksack)' },
      { label: 'Set-Inhalt', value: 'Hauptrucksack, passende Umhängetasche, kleines Beutelchen' },
      { label: 'Design & Rücken', value: 'Geometrische Panel-/Splicing-Konstruktion, gepolstertes Rückenpanel' },
      { label: 'Taschen', value: 'Mehrere Fächer mit Reißverschluss' },
      {
        label: 'Beschläge & Reißverschluss',
        value: 'Bestätigung mit PPS; YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Gewicht',
        value: 'Bestätigung am PPS-Muster',
      },
      {
        label: 'Farben',
        value: 'Rot, Blau, Schwarz und Grau laut aktuellen Mustern',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialprüfung beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Sets; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 Sets / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt; Schätzangaben können dem Angebot beigefügt werden.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Wie groß ist der Hauptrucksack des BB26004?',
        answer:
          'Der Hauptrucksack misst etwa 30 × 15 × 45 cm, ergänzt um eine passende Umhängetasche und ein kleines Beutelchen. Die genauen Maße der beiden Beiteile werden am PPS-Muster bestätigt.',
      },
      {
        question: 'Was bedeutet das gesplicte geometrische Panel für OEM-Branding?',
        answer:
          'Das Frontpanel ist geometrisch gespliced; deshalb halten wir die Nähte bei Stickerei, Thermotransfer oder Gummipatch aus der Logo-Zone heraus. Die Panelfarben lassen sich auf Ihre Palette abstimmen.',
      },
      {
        question: 'Ist der BB26004 wasserabweisend?',
        answer:
          'Ja, der Oberstoff aus hochdichtem Polyester ist auf Langlebigkeit und Wasserabweisung ausgelegt. Die genaue Beschichtung und Prüfstufe werden beim PPS mit einem Stoffmuster bestätigt.',
      },
      {
        question: 'Wie hoch sind MOQ und FOB-Referenz für dieses dreiteilige Set?',
        answer:
          'Die MOQ beträgt 200 Sets pro Modell in Jiangmen, China; Indonesien startet bei 500 Sets und Bangladesch bei 3.000+ Sets. Muster entstehen in 7–15 Werktagen in Jiangmen, die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz beträgt 11,80–16,50 USD pro Set für die Standardausführung aus wasserabweisendem Polyester.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Hochdichtes wasserabweisendes Polyester',
      lining: 'Polyester',
      capacity: '3-teiliges Set',
      size: '30 × 15 × 45 cm (Hauptrucksack)',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BP26002: {
    sku: 'BP26002',
    slug: 'unisex-multi-compartment-backpack-custom',
    title: 'BP26002 Minimalistischer Laptop-Rucksack mit mehreren Fächern 18 × 12 × 7 Zoll — Wasserabweisendes Nylon',
    cardTitle: 'Minimalistischer Laptop-Rucksack mit mehreren Fächern 18 × 12 × 7 Zoll — Wasserabweisendes Nylon',
    metaTitle: 'BP26002 Laptop-Rucksack mit mehreren Fächern OEM | Royalbudd',
    metaDescription:
      'BP26002 Laptop-Rucksack mit mehreren Fächern, ca. 18 × 12 × 7 Zoll, wasserabweisendes Nylon, gepolstertes Laptopfach, vordere Reißverschlusstasche. Muster in 7–15 Werktagen; FOB 7,20–10,40 USD.',
    metaKeywords:
      'Laptop-Rucksack mit mehreren Fächern OEM, minimalistischer Nylon-Rucksack Hersteller, wasserabweisender Rucksack Private Label, Rucksack mit gepolstertem Laptopfach Lieferant, Unisex-Tagesrucksack mit individuellem Logo',
    b2bDescription:
      'Ein leichter Rucksack mit mehreren Fächern im Format von etwa 18 × 12 × 7 Zoll für den täglichen Bedarf und Reisen, mit gepolstertem Laptopfach, mehreren inneren Organizer-Fächern und einer vorderen Reißverschlusstasche. Der wasserabweisende Nylon-Oberstoff und die minimalistische Silhouette eignen sich für Distributoren- und Händlerprogramme, die einen klaren Unisex-Tagesrucksack suchen.',
    bodyParagraphs: [
      'BP26002 ist als leichter Alltags- und Reiserucksack konzipiert. Im Inneren sorgt ein gepolstertes Laptopfach für den sicheren Transport des Rechners, während mehrere Organizer-Fächer und eine vordere Reißverschlusstasche Kleinteile und Zubehör aufnehmen.',
      'Die minimalistische Front bietet eine ruhige Fläche für Logo-Applikationen; ein geprägter Leder-Patch, Stickerei oder Webetikett setzen das Branding klar in Szene. Ob der Oberstoff aus Nylon oder Polyester gefertigt wird, wird anhand des Tech Packs festgelegt und beim PPS mit einem Stoffmuster bestätigt.',
    ],
    fobRange: {
      min: 7.2,
      max: 10.4,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung bei 200–1.000 Stk.; das finale Angebot richtet sich nach der bestätigten Oberfaser (Nylon oder Polyester), dem Futter, der Polsterung des Laptopfachs und dem Logo-Verfahren.',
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
          'Pilotaufträge, bei denen Tiefe des gepolsterten Laptopfachs und innere Organizer-Aufteilung vor einem Rollout von 200 Stk. schnell angepasst werden müssen.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für schnelle Kleinserien-Iterationen bei Tagesrucksäcken.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'Nachbestellungen für US-Distributoren und den Handel mit diesem minimalistischen Tagesrucksack ab 3.000 Stk., außerhalb des zusätzlichen 25 %-Zuschlags nach US Section 301.',
        moq: '500 Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, vermeiden jedoch den zusätzlichen 25 %-Zuschlag nach US Section 301; HS-Code bitte mit Ihrem Zollbroker bestätigen.',
      },
      {
        code: 'BD',
        label: 'Bangladesch · Standorte Dhaka & Sylhet',
        badge: 'EU/UK 0 % Zoll (EBA)',
        bestFor:
          'Großhandels- und Travel-Retail-Programme in der EU/UK mit Chargen ab 3.000 Stk., die für zollfreie Einfuhr im Rahmen von EU EBA qualifiziert sind.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Unterlagen werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Geprägter Leder-Patch, Stickerei oder Webetikett auf dem Frontpanel; die minimalistische Front hält das Branding klar und gut lesbar.',
        options: ['Leder-Patch', 'Stickerei', 'Webetikett'],
      },
      {
        title: 'Nylon & Kontrastbesatz',
        description:
          'Behalten Sie den wasserabweisenden Nylon-Korpus oder ergänzen Sie braune Kontrastakzente in Lederoptik; Sonderfarben können anhand von Mustern abgeglichen werden.',
        options: ['Wasserabweisendes Nylon', 'Kontrastakzente', 'Sonderfarbe'],
      },
      {
        title: 'Laptopfach & Organizer',
        description:
          'Stimmen Sie das gepolsterte Laptopfach und die inneren Fachunterteilungen ab; die maximale Laptopgröße wird beim PPS gegen Ihr Referenzgerät bestätigt.',
        options: ['Gepolstertes Laptopfach', 'Aufteilung der Unterteilungen', 'Fleece-Futter'],
      },
      {
        title: 'Materialbestätigung & RPET',
        description:
          'Wechseln Sie Oberstoff oder Futter auf GRS-zertifiziertes RPET für nachhaltige Kollektionen; Polyester und Nylon stehen zur Wahl, die endgültige Faser wird im Tech Pack vereinbart.',
        options: ['GRS-RPET-Oberstoff', 'RPET-Futter', 'Materialbestätigung'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Fachaufteilung, Patch-Position und Materialmuster werden digital freigegeben, bevor die Musterfertigung in Jiangmen startet.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BP26002' },
      {
        label: 'Obermaterial',
        value:
          'Wasserabweisendes Nylon; genaue Oberfaser Bestätigung mit PPS',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      {
        label: 'Abmessungen',
        value: 'Ca. 18 × 12 × 7 Zoll (≈ 45,7 × 30,5 × 17,8 cm)',
      },
      {
        label: 'Laptop-Aufbewahrung',
        value:
          'Gepolstertes Laptopfach (maximale Laptopgröße Bestätigung mit Ihrem Gerät beim PPS)',
      },
      { label: 'Taschen', value: 'Mehrere Innenfächer, vordere Reißverschlusstasche' },
      {
        label: 'Gewicht',
        value:
          'Leichte Konstruktion (Gewicht Bestätigung am PPS-Muster)',
      },
      {
        label: 'Farben',
        value:
          'Grau und Schwarz laut aktuellen Mustern; weitere Farbvarianten auf Anfrage',
      },
      {
        label: 'Beschläge & Reißverschluss',
        value: 'YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialoptionen beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt; Schätzangaben können auf Anfrage bereitgestellt werden.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Wie lauten die genauen Außenmaße des BP26002?',
        answer:
          'Der Rucksack misst etwa 18 × 12 × 7 Zoll (rund 45,7 × 30,5 × 17,8 cm). Da es sich um Nennmaße handelt, vermessen wir den fertigen Rucksack und bestätigen die Toleranzen am PPS-Muster.',
      },
      {
        question: 'Welche Laptopgröße passt in das gepolsterte Fach?',
        answer:
          'Ein gepolstertes Laptopfach ist enthalten; die maximale Laptopgröße bestätigen wir anhand Ihres Zielgeräts. Teilen Sie uns die Abmessungen mit, damit wir die Passform des Fachs am ersten Muster prüfen.',
      },
      {
        question: 'Besteht der Oberstoff aus Nylon oder Polyester?',
        answer:
          'Als Oberstoff ist strapazierfähiges wasserabweisendes Nylon vorgesehen; die genaue Faserzusammensetzung und Beschichtung bestätigen wir beim PPS mit einem Stoffmuster.',
      },
      {
        question: 'Wie hoch sind MOQ und FOB-Referenz für den BP26002?',
        answer:
          'Die MOQ liegt bei 200 Stk. pro Modell, mit einer Musterzeit von 7–15 Werktagen und einer Serienfertigung von 30–55 Werktagen nach Musterfreigabe & Anzahlung. Die FOB-Referenzspanne beträgt 7,20–10,40 USD pro Stück für die leichte Standardausführung.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Nylon',
      lining: '–',
      capacity: '–',
      size: '18 × 12 × 7 Zoll (ca.)',
      weight: 'Leichtgewicht',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  BP26003: {
    sku: 'BP26003',
    slug: 'multifunctional-multi-compartment',
    title: 'BP26003 Laptop-Rucksack mit drei Fächern 15,6 Zoll — Wasserabweisendes Nylon',
    cardTitle: 'Laptop-Rucksack mit drei Fächern 15,6 Zoll — Wasserabweisendes Nylon',
    metaTitle: 'BP26003 15,6-Zoll-Laptop-Rucksack mit drei Fächern OEM | Royalbudd',
    metaDescription:
      'BP26003 Laptop-Rucksack mit drei Fächern für 15,6 Zoll aus wasserabweisendem Nylon, mit oberem und seitlichem Tragegriff sowie gepolsterten Gurten. Muster in 7–15 Werktagen; FOB 7,60–10,80 USD.',
    metaKeywords:
      'Laptop-Rucksack mit drei Fächern OEM, 15,6-Zoll-Laptop-Rucksack Hersteller, wasserabweisender Nylon-Rucksack Private Label, Rucksack mit Tragegriff Lieferant, minimalistischer Laptop-Rucksack individuell',
    b2bDescription:
      'Ein Alltags- und Reiserucksack mit drei Fächern, konzipiert um eine klare, minimalistische Hülle mit gepolstertem Fach für Laptops bis 15,6 Zoll. Wasserabweisendes Nylon, obere und seitliche Tragegriffe sowie gepolsterte Schultergurte machen ihn zu einer unkomplizierten OEM-Basis für Marken, die organisierte Aufbewahrung in einer ruhigen Silhouette suchen.',
    bodyParagraphs: [
      'BP26003 gliedert den Stauraum in drei Hauptfächer innerhalb einer stromlinienförmigen, minimalistischen Hülle. Der obere Tragegriff und die seitlichen Tragegriffe erleichtern das schnelle Herausheben aus dem Gepäckfach oder vom Autositz; gepolsterte Schultergurte verteilen das Gewicht auf dem Arbeitsweg.',
      'Ausgelegt ist der Rucksack für Laptops bis 15,6 Zoll. Als Oberstoff ist strapazierfähiges wasserabweisendes Nylon vorgesehen; die endgültige Faser, der Denier und das wasserabweisende Finish werden beim PPS mit einer Musterkarte fixiert.',
    ],
    fobRange: {
      min: 7.6,
      max: 10.8,
      currency: 'USD',
      unit: 'Stk.',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Referenzspanne für die Standardausführung bei 200–1.000 Stk.; das finale Angebot richtet sich nach der bestätigten Oberfaser, der Fachkonstruktion, dem Futter und dem Logo-Verfahren.',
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
          'Verfeinerung eines Drei-Fächer-Layouts und der Position der Tragegriffe anhand des Tech Packs; Pilotchargen von 200 Stk. werden in Jiangmen zügig gefertigt.',
        moq: '200 Stk.',
        sampling: '7–15 Werktage (F&E Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Ursprungsgüter aus China unterliegen in den USA und der EU den regulären MFN-Zollsätzen; Jiangmen eignet sich für designorientierte Piloten vor einer Mengenaufteilung.',
      },
      {
        code: 'ID',
        label: 'Indonesien · Zentraljava – skalierbare OEM/ODM-Serienfertigung',
        badge: 'Skalierbare OEM/ODM-Serienfertigung',
        bestFor:
          'US-Reise- und Elektronikhandelsprogramme mit Bestellmengen ab 3.000 Stk. dieses 15,6-Zoll-Laptop-Rucksacks ohne den zusätzlichen 25 %-Zuschlag nach US Section 301.',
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
          'Handels- und Firmenprogramme in der EU/UK, die Bestellungen ab 3.000 Stk. für diesen Drei-Fächer-Rucksack mit 0 % Zoll im Rahmen von EU EBA platzieren.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Unterlagen werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo-Applikation',
        description:
          'Geprägte Metallplakette, Stickerei oder klarer Siebdruck auf dem oberen Panel, ausgerichtet an Tragegriff und Hauptreißverschlusslinie.',
        options: ['Metallplakette', 'Stickerei', 'Siebdruck'],
      },
      {
        title: 'Drei-Fächer-Layout',
        description:
          'Behalten Sie die drei Hauptfächer oder verteilen Sie Front- und Rückvolumen neu; Unterteilungen und Polsterung des Laptopfachs lassen sich an Ihr Sortiment anpassen.',
        options: ['3 Hauptfächer', 'Aufteilung der Unterteilungen', 'Laptopfach'],
      },
      {
        title: 'Tragegriffe & Gurte',
        description:
          'Oberer Tragegriff, seitliche Tragegriffe und gepolsterte Schultergurte sind Standard; passen Sie die Griffhöhe an oder ergänzen Sie eine Trolley-Schlaufe oder einen Brustgurt.',
        options: ['Oberer Tragegriff', 'Seitliche Tragegriffe', 'Gepolsterte Schultergurte'],
      },
      {
        title: 'Nylon & Farb-Upgrade',
        description:
          'Wechseln Sie zu GRS-zertifiziertem RPET oder einem schwereren Denier; aktuelle Muster sind Grau, Creme, Rosa und Schwarz, Sonderfarben sind nach Abgleich möglich.',
        options: ['GRS-RPET-Option', 'Sonderfarbe', 'Wasserabweisendes Finish'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Fachvolumen, Griffposition und Logoplatzierung werden auf einem 3D-Mock-up geprüft, bevor das Muster in 7–15 Werktagen zugeschnitten wird.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'BP26003' },
      {
        label: 'Obermaterial',
        value:
          'Wasserabweisendes Nylon; genaue Oberfaser Bestätigung mit PPS',
      },
      { label: 'Futter', value: 'Polyester' },
      { label: 'Laptop-Passform', value: 'Geeignet für Laptops bis 15,6 Zoll' },
      { label: 'Fächer', value: 'Drei Hauptfächer; stromlinienförmige, minimalistische Ästhetik' },
      { label: 'Trageweise', value: 'Oberer Tragegriff, seitliche Tragegriffe, gepolsterte Schultergurte' },
      {
        label: 'Abmessungen & Gewicht',
        value:
          'Vermessung und Bestätigung am PPS-Muster',
      },
      {
        label: 'Farben',
        value:
          'Grau, Creme, Rosa und Schwarz laut aktuellen Mustern; weitere Farben auf Anfrage',
      },
      {
        label: 'Beschläge & Reißverschluss',
        value: 'YKK-/SBS-Optionen auf Anfrage angeboten',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-konforme Materialoptionen beim PPS; GRS-zertifiziertes RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
      },
      {
        label: 'MOQ & Lieferzeit',
        value: 'MOQ 200 Stk.; Muster in 7–15 Werktagen (Jiangmen); Serienfertigung 30–55 Werktage nach Musterfreigabe & Anzahlung',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 Stk. / Karton (geschätzt)',
      cartonSize: 'Nach PPS-Freigabe',
      grossWeight: 'Nach PPS-Freigabe',
      netWeight: 'Nach PPS-Freigabe',
      cartonsPer20GP: 'Nach PPS-Freigabe',
      note: 'Kartonabmessungen, Gewichte und 20GP-Beladung werden nach dem PPS und der Verpackungsfreigabe bestätigt; Schätzangaben sind auf Anfrage mit dem Angebot erhältlich.',
    },
    compliance: [
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Welche Laptopgrößen passen in den BP26003?',
        answer:
          'Der Rucksack bietet Platz für Laptops bis 15,6 Zoll sowie für den täglichen Bedarf und Reisezubehör. Wir prüfen das gepolsterte Fach beim Sampling gegen Ihr Referenzgerät.',
      },
      {
        question: 'Was unterscheidet den BP26003 von einem Standard-Tagesrucksack?',
        answer:
          'Er nutzt drei Hauptfächer innerhalb einer stromlinienförmigen, minimalistischen Hülle sowie obere und seitliche Tragegriffe zum schnellen Herausheben aus dem Gepäckfach oder vom Autositz. Diese drei Zonen lassen sich für Ihr Sortiment neu proportionieren.',
      },
      {
        question: 'Ist der Oberstoff des BP26003 Nylon oder Polyester?',
        answer:
          'Als Oberstoff ist strapazierfähiges wasserabweisendes Nylon vorgesehen. Die endgültige Faser, der Denier und das wasserabweisende Finish werden beim PPS mit einer Musterkarte fixiert.',
      },
      {
        question: 'Welche Bestellmengen und Preisspanne gelten für den BP26003?',
        answer:
          'Die MOQ liegt bei 200 Stk. pro Farbe/Design, Muster sind in 7–15 Werktagen aus Jiangmen verfügbar, die Serienfertigung läuft 30–55 Werktage nach Musterfreigabe & Anzahlung. Die FOB-Referenz beträgt 7,60–10,80 USD pro Stück für die Standardausführung mit drei Fächern.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Nylon',
      lining: 'Polyester',
      capacity: 'Für 15,6-Zoll-Laptop',
      size: '–',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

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
          'Musterfertigung und Kleinserien für RB-BP-001 (Wasserabweisender Business-Laptop-Rucksack) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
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
          'Volumenprogramme für den US-Markt mit RB-BP-001, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-BP-001 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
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
          'Wasserabweisender Polyester-Oberstoff laut Spezifikation; Beschichtungsgewicht und Prüfwert Bestätigung mit PPS',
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
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Polyester',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  'RB-BP-002': {
    sku: 'RB-BP-002',
    slug: 'waterproof-business-laptop-backpack-rb-bp-002',
    title: 'RB-BP-002 Minimalistischer wasserabweisender Business-Laptop-Rucksack Größe nach Kundenspezifikation — Wasserabweisendes Polyester',
    cardTitle: 'Minimalistischer wasserabweisender Business-Laptop-Rucksack',
    metaTitle: 'RB-BP-002 Minimalistischer wasserabweisender Laptop-Rucksack | Royalbudd',
    metaDescription:
      'RB-BP-002 minimalistischer wasserabweisender Business-Laptop-Rucksack mit Fronttasche mit Reißverschluss, seitlichen Einschubtaschen und gepolsterten Gurten. Größe nach Kundenspezifikation; 3 Farben; OEM/ODM.',
    metaKeywords:
      'minimalistischer wasserabweisender Laptop-Rucksack OEM, Business-Rucksack Hersteller Größe nach Kundenspezifikation, Business-Rucksack in 3 Farben Private Label, Laptop-Rucksack mit Fronttasche Lieferant',
    b2bDescription:
      'RB-BP-002 ist ein klar geschnittener, wasserabweisender Business-Laptop-Rucksack in Schwarz, Grau und Marineblau. Die vordere Tasche mit Reißverschluss, zwei seitliche Einschubtaschen und gepolsterte Schultergurte nehmen die täglichen Pendler-Utensilien auf, während die minimalistische Hülle die Branding-Flächen für Private-Label-Logos offen lässt. Konzipiert als OEM/ODM-Basis mit anpassbarer Größe, Optionalem Nylon-Upgrade und GRS-zertifizierten RPET-Optionen für den Oberstoff.',
    bodyParagraphs: [
      'RB-BP-002 richtet sich an Pendler und Business-Programme, die einen aufgeräumten Rucksack mit klarer Front wünschen. Eine vordere Reißverschlusstasche und zwei seitliche Einschubtaschen für Flaschen oder kleines Zubehör ergänzen das Hauptfach; der obere Tragegriff und gepolsterte Schultergurte erleichtern den Alltag.',
      'Serienmäßig besteht der Oberstoff aus wasserabweisendem Polyester; alternativ stehen ein Optionales Nylon-Upgrade sowie GRS-zertifiziertes Recycling-RPET für Oberstoff oder Futter bereit. Größe und Laptopfach werden nach Kundenspezifikation angepasst und mit einem Materialmuster sowie am Vorserienmuster (PPS) bestätigt.',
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
          'Musterfertigung und Kleinserien für RB-BP-002 (Minimalistischer wasserabweisender Business-Laptop-Rucksack) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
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
          'Volumenprogramme für den US-Markt mit RB-BP-002, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-BP-002 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Werten Sie den standardmäßigen Oberstoff aus wasserabweisendem Polyester bei RB-BP-002 auf ein individuelles Nylon mit abweichender Haptik und Oberflächenfinish auf; Gewicht, Farbe und Beschichtung werden am PPS mit einem Materialmuster fixiert.',
        options: ['Wasserabweisendes Polyester (Standard)', 'Optionales Nylon-Upgrade'],
      },
      {
        title: 'GRS-RPET-Stoffoption',
        description:
          'Wechseln Sie Oberstoff oder Futter von RB-BP-002 auf GRS-zertifiziertes Recycling-RPET, während der minimalistische Schnitt und die wasserabweisende Konstruktion erhalten bleiben; die GRS-Dokumentation folgt dem Umfang Ihrer Bestellung.',
        options: ['GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Logo-Applikation',
        description:
          'Metallplakette, Siebdruck, Stickerei oder Gummipatch auf dem klaren Frontpanel; die Platzierung wird abseits der vorderen Reißverschlusslinie gewählt und auf einem virtuellen Proof bestätigt.',
        options: ['Metallplakette', 'Siebdruck', 'Stickerei', 'Gummipatch'],
      },
      {
        title: 'Abstimmung von Farbvariante & Besatz',
        description:
          'Standardfarben sind Schwarz, Grau und Marineblau; Reißverschlusszieher, Paspelierung der Seitentaschen und Futter lassen sich aus unserer Musterbibliothek an weitere Markenfarben anpassen.',
        options: ['Schwarz', 'Grau', 'Marineblau', 'Sonderfarbe'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Prüfung des Tech Packs, 3D-Mock-up und Artwork-Freigabe für RB-BP-002, bevor ein physisches Muster in Jiangmen genäht wird; Größe und Logoplatzierung werden am PPS fixiert.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-BP-002' },
      {
        label: 'Oberstoff',
        value:
          'Wasserabweisendes Polyester (Standard); Optionales Nylon-Upgrade oder GRS-zertifiziertes Recycling-RPET verfügbar',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisender Polyester-Oberstoff laut Spezifikation; Beschichtungsgewicht und Prüfwert Bestätigung mit PPS',
      },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Nach Kundenspezifikation und Ziel-Laptop anpassbar; endgültige Abmessungen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Tragefunktion',
        value:
          'Minimalistisches Frontpanel; vordere Tasche mit Reißverschluss; zwei seitliche Einschubtaschen; gepolsterte Schultergurte; oberer Tragegriff',
      },
      { label: 'Fassungsvermögen & Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Schwarz, Grau, Marineblau' },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung beim PPS; GRS-zertifiziertes Recycling-RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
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
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes Recycling-RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Welche Farben sind für den RB-BP-002 erhältlich?',
        answer:
          'RB-BP-002 ist in Schwarz, Grau und Marineblau erhältlich. Ein Sonderfarbenabgleich für Reißverschlusszieher, Paspelierung und Futter lässt sich arrangieren; die endgültigen Farben werden am PPS an Materialmustern bestätigt.',
      },
      {
        question: 'Welche Außentaschen besitzt der RB-BP-002?',
        answer:
          'Er verfügt über eine vordere Tasche mit Reißverschluss und zwei seitliche Einschubtaschen für Flaschen oder kleines Zubehör. Das minimalistische Frontpanel bietet eine saubere Fläche für Logo-Applikationen; die Taschenmaße lassen sich an Ihr Tech Pack anpassen.',
      },
      {
        question: 'Kann der RB-BP-002 auf unsere Laptop-Größen abgestimmt werden?',
        answer:
          'Ja. Größe und Abmessungen des Laptopfachs werden nach Kundenspezifikation und Ziel-Laptop angepasst. Teilen Sie uns die Geräteabmessungen oder Ihr Tech Pack mit; die endgültigen Maße bestätigen wir am PPS-Muster.',
      },
      {
        question: 'Kann der RB-BP-002 statt Polyester auch Nylon oder GRS-RPET verwenden?',
        answer:
          'Ja. Wasserabweisendes Polyester ist Standard; Optionales Nylon-Upgrade und GRS-zertifiziertes Recycling-RPET sind für Oberstoff oder Futter verfügbar. Stoffgewicht, Beschichtung und Farbe werden am PPS mit einer Musterkarte bestätigt; die Kalkulation erfolgt als Individuelles Angebot nach BOM.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Polyester',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  'RB-BP-003': {
    sku: 'RB-BP-003',
    slug: 'waterproof-business-laptop-backpack-rb-bp-003',
    title: 'RB-BP-003 Wasserabweisender Business-Laptop-Rucksack mit Klappe Größe nach Kundenspezifikation — Wasserabweisendes Polyester',
    cardTitle: 'Wasserabweisender Business-Laptop-Rucksack mit Klappe',
    metaTitle: 'RB-BP-003 Business-Laptop-Rucksack mit Klappe | Royalbudd',
    metaDescription:
      'RB-BP-003 wasserabweisender Business-Laptop-Rucksack mit Klappe, Druckknöpfen, Trolley-Schlaufe und weit öffnendem Mehrfach-Stauraum. Größe nach Kundenspezifikation; OEM/ODM.',
    metaKeywords:
      'Business-Laptop-Rucksack mit Klappe OEM, wasserabweisender Rucksack Hersteller, Rucksack mit Trolley-Schlaufe Private Label, Laptop-Rucksack mit Druckknopfklappe Lieferant, minimalistischer Business-Rucksack individuell',
    b2bDescription:
      'RB-BP-003 ist ein minimalistischer Business-Laptop-Rucksack mit Klappe, strukturierter Frontklappe, vertikalem Frontreißverschluss und zwei Seitentaschen. Eine Trolley-Schlaufe auf der Rückseite ermöglicht das Aufschieben auf einen Rollkoffer, während das weit öffnende Hauptfach mit Mehrfach-Organisation Laptop und Büroausrüstung aufnimmt. Standard-Oberstoff ist wasserabweisendes Polyester; ein Optionales Nylon-Upgrade und GRS-zertifiziertes Recycling-RPET sind verfügbar, die Größe wird nach Kundenspezifikation angepasst.',
    bodyParagraphs: [
      'RB-BP-003 prägt eine Klappenoptik mit Druckknöpfen über einem weit öffnenden Hauptfach. Ein vertikaler Frontreißverschluss und zwei Seitentaschen halten die Front aufgeräumt, während die Trolley-Schlaufe auf der Rückseite den Rucksack auf einem Rollkoffergriff fixiert.',
      'Die Standardausführung nutzt wasserabweisendes Polyester; optional sind ein Nylon-Upgrade oder GRS-zertifiziertes Recycling-RPET für Oberstoff oder Futter möglich. Klappenfarbe, Druckknopf-Finish, Reißverschlusszieher und Gurtpolsterung lassen sich anpassen und werden am Vorserienmuster (PPS) bestätigt.',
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
          'Musterfertigung und Kleinserien für RB-BP-003 (Wasserabweisender Business-Laptop-Rucksack mit Klappe) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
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
          'Volumenprogramme für den US-Markt mit RB-BP-003, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-BP-003 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Werten Sie RB-BP-003 von wasserabweisendem Polyester auf einen individuellen Nylon-Oberstoff mit anderer Haptik und Oberflächenglanz auf; Stoffgewicht, Farbe und Beschichtung werden am PPS an einem Muster freigegeben.',
        options: ['Wasserabweisendes Polyester (Standard)', 'Optionales Nylon-Upgrade'],
      },
      {
        title: 'GRS-RPET-Stoffoption',
        description:
          'Fertigen Sie Oberstoff oder Futter von RB-BP-003 aus GRS-zertifiziertem Recycling-RPET, während Klappenschnitt und wasserabweisende Konstruktion erhalten bleiben; Zertifikate werden für den Auftragsumfang ausgestellt.',
        options: ['GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Klappe, Druckknöpfe & Beschläge-Finish',
        description:
          'Passen Sie Farbe der Frontklappe, Finish der Druckknöpfe und Farbe des vertikalen Reißverschlussziehers an Ihre Marke an; Klappenform und Taschenposition werden auf einem 3D-Mock-up bestätigt.',
        options: ['Klappenfarbe', 'Druckknopf-Finish', 'Farbe des Reißverschlussziehers'],
      },
      {
        title: 'Trolley-Schlaufe & Tragefunktion',
        description:
          'Behalten Sie die Trolley-Schlaufe für die Koffermontage; passen Sie Gurtfarbe, oberen Tragegriff oder Polsterung der Schultergurte für Travel-Retail-Programme an.',
        options: ['Farbe der Trolley-Schlaufe', 'Oberer Tragegriff', 'Polsterung der Schultergurte'],
      },
      {
        title: 'Logo-Applikation',
        description:
          'Metallplakette, Prägung oder Siebdruck auf der Klappe oder der klaren Frontfläche; die Platzierung wird auf einem virtuellen Proof rund um die Druckknöpfe geprüft.',
        options: ['Metallplakette', 'Prägung', 'Siebdruck'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Klappengeometrie, Druckknopfposition und weit öffnendes Fachlayout für RB-BP-003 werden digital freigegeben, bevor das physische Muster in Jiangmen entsteht.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-BP-003' },
      {
        label: 'Oberstoff',
        value:
          'Wasserabweisendes Polyester (Standard); Optionales Nylon-Upgrade oder GRS-zertifiziertes Recycling-RPET verfügbar',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisender Polyester-Oberstoff laut Spezifikation; Beschichtungsgewicht und Prüfwert Bestätigung mit PPS',
      },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Nach Kundenspezifikation und Ziel-Laptop anpassbar; endgültige Abmessungen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Tragefunktion',
        value:
          'Klappenform mit Frontklappe und Druckknöpfen; vertikale Fronttasche mit Reißverschluss; zwei Seitentaschen; Trolley-Schlaufe; weit öffnendes Hauptfach mit Mehrfach-Organizer',
      },
      { label: 'Fassungsvermögen & Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Schwarz, Grau' },
      { label: 'Beschläge', value: 'Druckknöpfe und Reißverschlusszieher; Finish Bestätigung mit PPS' },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung beim PPS; GRS-zertifiziertes Recycling-RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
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
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes Recycling-RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Was unterscheidet den RB-BP-003 von einem Standard-Rucksack?',
        answer:
          'RB-BP-003 nutzt eine minimalistische Topklappe mit Druckknöpfen über einem weit öffnenden Hauptfach mit Mehrfach-Stauraum. Eine Trolley-Schlaufe auf der Rückseite ermöglicht das Aufschieben auf einen Rollkoffergriff; Klappe und vertikaler Frontreißverschluss halten die Silhouette aufgeräumt.',
      },
      {
        question: 'Passt der RB-BP-003 auf einen Koffergriff?',
        answer:
          'Ja, RB-BP-003 besitzt eine Trolley-Schlaufe auf der Rückseite, die für das Aufschieben auf einen Rollkoffergriff ausgelegt ist. Farbe und Länge der Schlaufe lassen sich für Ihr Reise-Programm anpassen und werden am PPS-Muster bestätigt.',
      },
      {
        question: 'Welche Farben und Materialien werden für den RB-BP-003 angeboten?',
        answer:
          'Standardfarben sind Schwarz und Grau, Standard-Oberstoff ist wasserabweisendes Polyester. Ein Optionales Nylon-Upgrade und GRS-zertifiziertes Recycling-RPET sind verfügbar; genaues Stoffgewicht, Beschichtung und Farbe werden am PPS mit einem Materialmuster bestätigt.',
      },
      {
        question: 'Ist die Größe des RB-BP-003 anpassbar?',
        answer:
          'Ja. Größe und Abmessungen des Laptopfachs werden nach Kundenspezifikation und Ziel-Laptop angepasst; die endgültigen Maße bestätigen wir am PPS-Muster. Die Kalkulation erfolgt als Individuelles Angebot nach BOM.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Polyester',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  'RB-BP-004': {
    sku: 'RB-BP-004',
    slug: 'waterproof-business-laptop-backpack-rb-bp-004',
    title: 'RB-BP-004 Wasserabweisender Pendler-Laptop-Rucksack mit mehreren Fächern Größe nach Kundenspezifikation — Wasserabweisendes Polyester',
    cardTitle: 'Wasserabweisender Pendler-Laptop-Rucksack mit mehreren Fächern',
    metaTitle: 'RB-BP-004 Pendler-Laptop-Rucksack mit mehreren Fächern | Royalbudd',
    metaDescription:
      'RB-BP-004 Pendler-Laptop-Rucksack mit mehreren Fächern, vorderen 3D-Reißverschlusstaschen und weit öffnendem Stauraum. Größe nach Kundenspezifikation; 5 Farben; OEM/ODM.',
    metaKeywords:
      'Pendler-Rucksack mit mehreren Fächern OEM, Business-Laptop-Rucksack Hersteller, Pendler-Rucksack in 5 Farben Private Label, Rucksack mit vorderer 3D-Reißverschlusstasche Lieferant, wasserabweisender Pendler-Rucksack individuell',
    b2bDescription:
      'RB-BP-004 ist ein Pendler-Laptop-Rucksack mit mehreren Fächern für eine organisierte tägliche Mitnahme: vordere erhabene 3D-Reißverschlusstasche, zusätzliche Organizer-Taschen an der Front, zwei Seitentaschen und ein weit öffnendes Hauptfach. Die Farbpalette mit fünf Tönen (Schwarz, Rosa, Grau, Off-White und Khaki) deckt Firmen-, Campus- und Lifestyle-Programme ab; der Standard-Oberstoff aus wasserabweisendem Polyester kann auf Nylon oder GRS-zertifiziertes Recycling-RPET aufgewertet werden, die Größe wird nach Kundenspezifikation angepasst.',
    bodyParagraphs: [
      'RB-BP-004 ist für Pendler und Campus-Programme gedacht, die viele kleine Gegenstände geordnet verstauen möchten. Die erhabene 3D-Fronttasche mit Reißverschluss, weitere Fronttaschen mit Reißverschluss, zwei Seitentaschen und das weit öffnende Hauptfach mit Mehrfach-Organizer schaffen klare Zonen; ein oberer Tragegriff ergänzt die Trageoptionen.',
      'Die fünf Standardfarben Schwarz, Rosa, Grau, Off-White und Khaki werden aus der Musterbibliothek gewählt und lassen sich mit Reißverschlussziehern, Paspelierung und Futter abstimmen. Tiefe der 3D-Tasche, Innenunterteilungen und Logoplatzierung werden auf einem 3D-Mock-up und am Vorserienmuster (PPS) bestätigt.',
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
          'Musterfertigung und Kleinserien für RB-BP-004 (Wasserabweisender Pendler-Laptop-Rucksack mit mehreren Fächern) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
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
          'Volumenprogramme für den US-Markt mit RB-BP-004, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-BP-004 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Wechseln Sie den Oberstoff von RB-BP-004 von wasserabweisendem Polyester auf ein individuelles Nylon mit abweichender Haptik und Strapazierprofil; Gewicht, Farbe und Beschichtung werden am PPS freigegeben.',
        options: ['Wasserabweisendes Polyester (Standard)', 'Optionales Nylon-Upgrade'],
      },
      {
        title: 'GRS-RPET-Stoffoption',
        description:
          'Fertigen Sie Oberstoff oder Futter von RB-BP-004 aus GRS-zertifiziertem Recycling-RPET, während das Mehrfach-Fachlayout erhalten bleibt; die GRS-Dokumentation folgt dem Umfang Ihrer Bestellung.',
        options: ['GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Vordere 3D-Tasche & Mehrfach-Fachlayout',
        description:
          'Passen Sie die erhabene 3D-Fronttasche mit Reißverschluss, die zusätzlichen Organizer-Taschen und die Innenunterteilungen an Ihre Anforderungen an Laptop, Tablet und Zubehör an; die Fachtiefen werden am Muster überprüft.',
        options: ['Erhabene 3D-Tasche', 'Innenunterteilungen', 'Tiefe der Seitentaschen'],
      },
      {
        title: 'Abstimmung von Farbvariante & Besatz',
        description:
          'Wählen Sie Schwarz, Rosa, Grau, Off-White oder Khaki als Standard oder gleichen Sie Sonderfarben für Korpus, Reißverschlusszieher, Paspelierung der Seitentaschen und Futter ab.',
        options: ['Schwarz', 'Rosa', 'Grau', 'Off-White', 'Khaki', 'Sonderfarbe'],
      },
      {
        title: 'Logo-Applikation',
        description:
          'Gummipatch, Metallplakette, Stickerei oder Siebdruck auf der erhabenen Fronttasche oder dem oberen Panel; die Logo-Zone bleibt frei von Reißverschlussnähten und wird auf einem virtuellen Proof bestätigt.',
        options: ['Gummipatch', 'Metallplakette', 'Stickerei', 'Siebdruck'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Mehrfach-Fachlayout, Tiefe der 3D-Tasche und Logoplatzierung für RB-BP-004 werden auf einem 3D-Mock-up geprüft, bevor das physische Muster in Jiangmen entsteht.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-BP-004' },
      {
        label: 'Oberstoff',
        value:
          'Wasserabweisendes Polyester (Standard); Optionales Nylon-Upgrade oder GRS-zertifiziertes Recycling-RPET verfügbar',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisender Polyester-Oberstoff laut Spezifikation; Beschichtungsgewicht und Prüfwert Bestätigung mit PPS',
      },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Nach Kundenspezifikation und Ziel-Laptop anpassbar; endgültige Abmessungen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Taschen',
        value:
          'Erhabene 3D-Fronttasche mit Reißverschluss; weitere Fronttaschen mit Reißverschluss; zwei Seitentaschen; weit öffnendes Hauptfach mit Mehrfach-Organizer; oberer Tragegriff',
      },
      { label: 'Fassungsvermögen & Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Schwarz, Rosa, Grau, Off-White, Khaki' },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung beim PPS; GRS-zertifiziertes Recycling-RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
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
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes Recycling-RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Welches Stauraum-Layout bietet der RB-BP-004?',
        answer:
          'RB-BP-004 kombiniert eine erhabene 3D-Fronttasche mit Reißverschluss, weitere Fronttaschen mit Reißverschluss, zwei Seitentaschen und ein weit öffnendes Hauptfach mit Mehrfach-Organizer. Fachtiefen und Unterteilungen lassen sich an Ihr Tech Pack anpassen.',
      },
      {
        question: 'Welche Farben sind für diesen Pendler-Rucksack erhältlich?',
        answer:
          'Standardmuster umfassen Schwarz, Rosa, Grau, Off-White und Khaki. Ein Sonderfarbenabgleich für Oberstoff, Reißverschlusszieher, Paspelierung der Seitentaschen und Futter ist möglich und wird am PPS an Mustern bestätigt.',
      },
      {
        question: 'Kann der RB-BP-004 in einer Sondergröße bestellt werden?',
        answer:
          'Ja. Größe und Abmessungen des Laptopfachs werden nach Kundenspezifikation und Ziel-Laptop angepasst; die endgültigen Maße werden am PPS-Muster bestätigt, die Kalkulation erfolgt als Individuelles Angebot nach BOM.',
      },
      {
        question: 'Kann der RB-BP-004 aus Recycling- oder Nylonstoff gefertigt werden?',
        answer:
          'Wasserabweisendes Polyester ist Standard; Optionales Nylon-Upgrade und GRS-zertifiziertes Recycling-RPET sind für Oberstoff oder Futter verfügbar. Stoffgewicht und Beschichtung werden am PPS mit einem Muster bestätigt und pro Auftrag dokumentiert.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Polyester',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  'RB-BP-005': {
    sku: 'RB-BP-005',
    slug: 'waterproof-business-laptop-backpack-rb-bp-005',
    title: 'RB-BP-005 Wasserabweisender Rolltop-Business-Laptop-Rucksack Größe nach Kundenspezifikation — Wasserabweisendes Polyester',
    cardTitle: 'Wasserabweisender Rolltop-Business-Laptop-Rucksack',
    metaTitle: 'RB-BP-005 Rolltop-Business-Laptop-Rucksack | Royalbudd',
    metaDescription:
      'RB-BP-005 wasserabweisender Rolltop-Business-Laptop-Rucksack mit Schnallenverschluss und vertikalen Reißverschlusstaschen für den Schnellzugriff. Größe nach Kundenspezifikation; 5 Farben; OEM/ODM.',
    metaKeywords:
      'Rolltop-Business-Rucksack OEM, wasserabweisender Laptop-Rucksack Hersteller, Rolltop-Rucksack mit Schnalle Private Label, Rucksack mit vertikaler Reißverschlusstasche Lieferant, minimalistischer Pendler-Rucksack individuell',
    b2bDescription:
      'RB-BP-005 ist ein aufgeräumter Rolltop-Business-Laptop-Rucksack mit verstellbarem Gurtband-Schnallenverschluss für Regenschutz, vertikalen Reißverschlusstaschen für den Schnellzugriff an der Front und einer stromlinienförmigen Pendler-Silhouette. Erhältlich in Marineblau, Olivgrün, Grau, Beige und Altrosa; der Standard-Oberstoff aus wasserabweisendem Polyester kann auf Nylon oder GRS-zertifiziertes Recycling-RPET aufgewertet werden, die Größe wird nach Kundenspezifikation angepasst.',
    bodyParagraphs: [
      'RB-BP-005 verbindet die erweiterbare Rolltop-Öffnung mit einem verstellbaren Gurtband und einer Seitenschnalle, die den Inhalt vor Regen schützt. Zwei vertikale Reißverschlusstaschen an der Front bieten schnellen Zugriff auf Smartphone, Notizbuch oder Reisedokumente; gepolsterte Schultergurte tragen den Rucksack im Pendleralltag.',
      'Die fünf Standardfarben Marineblau, Olivgrün, Grau, Beige und Altrosa lassen sich mit Paspelierung, Schnalle und Futter abstimmen. Rolltop-Höhe, Gurtbandfarbe, Taschentiefe und Logoplatzierung werden auf einem 3D-Mock-up geprüft und am Vorserienmuster (PPS) bestätigt.',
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
          'Musterfertigung und Kleinserien für RB-BP-005 (Wasserabweisender Rolltop-Business-Laptop-Rucksack) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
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
          'Volumenprogramme für den US-Markt mit RB-BP-005, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-BP-005 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Werten Sie RB-BP-005 von wasserabweisendem Polyester auf ein individuelles Nylon mit anderem Oberflächenfinish und Strapazierprofil auf; Stoffgewicht, Farbe und Beschichtung werden am PPS bestätigt.',
        options: ['Wasserabweisendes Polyester (Standard)', 'Optionales Nylon-Upgrade'],
      },
      {
        title: 'GRS-RPET-Stoffoption',
        description:
          'Fertigen Sie Oberstoff oder Futter von RB-BP-005 aus GRS-zertifiziertem Recycling-RPET, während Rolltop-Schnitt und Schnallenverschluss erhalten bleiben; Zertifikate folgen dem Auftragsumfang.',
        options: ['GRS-RPET-Oberstoff', 'GRS-RPET-Futter'],
      },
      {
        title: 'Rolltop-Verschluss & Schnallenbeschläge',
        description:
          'Stimmen Sie Rolltop-Höhe, Farbe des Gurtbands und Finish der Seitenschnalle ab; gerollte Öffnung und Schnalle werden vor der Musterfertigung auf einem 3D-Mock-up geprüft.',
        options: ['Rolltop-Höhe', 'Farbe des Gurtbands', 'Schnallen-Finish'],
      },
      {
        title: 'Vertikale Reißverschlusstaschen für den Schnellzugriff',
        description:
          'Behalten Sie die zwei vertikalen Fronttaschen mit Reißverschluss oder passen Sie Taschentiefe und Zieherfarbe an; umgekehrte Spiralreißverschlüsse oder wasserabweisende Reißverschlüsse können angeboten werden.',
        options: ['Taschentiefe', 'Farbe des Reißverschlussziehers', 'Wasserabweisender Reißverschluss'],
      },
      {
        title: 'Abstimmung von Farbvariante & Besatz',
        description:
          'Standardfarben sind Marineblau, Olivgrün, Grau, Beige und Altrosa; Paspelierung, Schnalle und Futter lassen sich farblich an Ihre Kollektion anpassen.',
        options: ['Marineblau', 'Olivgrün', 'Grau', 'Beige', 'Altrosa', 'Sonderfarbe'],
      },
      {
        title: 'Logo-Applikation',
        description:
          'Metallplakette, Siebdruck oder Gummipatch auf dem Rolltop-Panel oder der unteren Front; die Platzierung bleibt frei von den vertikalen Reißverschlüssen und wird digital geprüft.',
        options: ['Metallplakette', 'Siebdruck', 'Gummipatch'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-BP-005' },
      {
        label: 'Oberstoff',
        value:
          'Wasserabweisendes Polyester (Standard); Optionales Nylon-Upgrade oder GRS-zertifiziertes Recycling-RPET verfügbar',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisender Polyester-Oberstoff mit Rolltop-Schnallenverschluss für Regenschutz; Beschichtungsgewicht und Prüfwert Bestätigung mit PPS',
      },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Nach Kundenspezifikation und Ziel-Laptop anpassbar; endgültige Abmessungen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Tragefunktion',
        value:
          'Rolltop-Hauptöffnung mit verstellbarem Gurtband und Schnalle; zwei vertikale Fronttaschen mit Reißverschluss für den Schnellzugriff; gepolsterte Schultergurte; stromlinienförmige Pendler-Silhouette',
      },
      { label: 'Fassungsvermögen & Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Marineblau, Olivgrün, Grau, Beige, Altrosa' },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung beim PPS; GRS-zertifiziertes Recycling-RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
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
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes Recycling-RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Wie funktioniert der Rolltop-Verschluss des RB-BP-005?',
        answer:
          'Das Hauptfach schließt mit einer Rolltop-Klappe, die durch ein verstellbares Gurtband und eine Schnalle gesichert wird, und schützt den Inhalt so vor Regen. Rollhöhe, Gurtfarbe und Schnallen-Finish lassen sich festlegen und werden am Muster bestätigt.',
      },
      {
        question: 'Welche Fronttaschen besitzt der RB-BP-005?',
        answer:
          'Er hat zwei vertikale Fronttaschen mit Reißverschluss für den Schnellzugriff auf Smartphone, Notizbuch oder Reisedokumente. Taschentiefe und Farbe der Reißverschlusszieher lassen sich an Ihr Tech Pack anpassen.',
      },
      {
        question: 'Welche Farben sind für den Rolltop-Rucksack erhältlich?',
        answer:
          'RB-BP-005 ist in Marineblau, Olivgrün, Grau, Beige und Altrosa erhältlich. Ein Sonderfarbenabgleich für Stoff, Paspelierung und Schnallenbeschläge ist möglich und wird am PPS bestätigt.',
      },
      {
        question: 'Kann der RB-BP-005 mit Nylon oder Recyclingstoff und in Sondergröße gefertigt werden?',
        answer:
          'Ja. Wasserabweisendes Polyester ist Standard, Optionales Nylon-Upgrade und GRS-zertifiziertes Recycling-RPET sind verfügbar; Größe und Abmessungen des Laptopfachs werden nach Kundenspezifikation angepasst. Die Kalkulation erfolgt als Individuelles Angebot nach BOM.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Polyester',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  'RB-BP-006': {
    sku: 'RB-BP-006',
    slug: 'waterproof-business-laptop-backpack-rb-bp-006',
    title: 'RB-BP-006 Eckiger Vintage-Business-Laptop-Rucksack Größe nach Kundenspezifikation — Vintage-PU-Leder (vegan)',
    cardTitle: 'Eckiger Vintage-Business-Laptop-Rucksack',
    metaTitle: 'RB-BP-006 Eckiger Vintage-Business-Rucksack aus veganem PU-Leder | Royalbudd',
    metaDescription:
      'RB-BP-006 eckiger Vintage-Business-Laptop-Rucksack aus wasserabweisendem veganem PU-Leder mit minimaler Fronttasche. Größe nach Kundenspezifikation; 4 Farben; Echtleder-Option.',
    metaKeywords:
      'Vintage-Business-Rucksack OEM, veganer Leder-Laptop-Rucksack Hersteller, eckiger Lederrucksack Private Label, Rucksack mit Echtleder-Option Lieferant, Lederrucksack mit minimaler Fronttasche',
    b2bDescription:
      'RB-BP-006 ist ein Business-Laptop-Rucksack mit Vintage-Textur, klarer eckiger Silhouette, minimaler Fronttasche und vier klassischen Farbvarianten: Schwarz, Vintage-Braun, Dunkelbraun und Espresso. Das standardmäßige wasserabweisende vegane PU-Leder vermittelt eine zeitlose Narbenoptik; Einkäufer können eine Echtleder-Option, Mikrofaser-PU oder ein Optionales Nylon-Upgrade festlegen, die Größe wird nach Kundenspezifikation angepasst.',
    bodyParagraphs: [
      'RB-BP-006 setzt auf eine klare, eckige Grundform mit minimaler Fronttasche, oberem Tragegriff, zwei seitlichen Einschubtaschen und gepolsterten Schultergurten. Die Narbung des veganen PU-Leders in Vintage-Optik gibt dem Rucksack eine klassische Anmutung für Business- und Freizeitprogramme.',
      'Neben der Standardausführung aus wasserabweisendem veganem PU-Leder stehen eine Echtleder-Option, Mikrofaser-PU und ein Optionales Nylon-Upgrade zur Wahl. Blindprägung, Folienstempel, Metallplakette oder Lasergravur auf dem klaren Frontpanel werden vor der Musterfertigung digital geprüft und am Vorserienmuster (PPS) bestätigt.',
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
          'Musterfertigung und Kleinserien für RB-BP-006 (Eckiger Vintage-Business-Laptop-Rucksack) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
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
          'Volumenprogramme für den US-Markt mit RB-BP-006, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-BP-006 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Echtleder-Option',
        description:
          'Legen Sie für RB-BP-006 einen Echtleder-Oberstoff anstelle des standardmäßigen veganen PU fest; Lederart, Stärke und Narbung werden am PPS anhand physischer Muster ausgewählt.',
        options: ['Vintage-PU-Leder (vegan, Standard)', 'Echtleder-Option'],
      },
      {
        title: 'Mikrofaser-PU',
        description:
          'Wählen Sie Mikrofaser-PU für eine weichere Haptik und tiefere Narbung, während das wasserabweisende Finish und der eckige Vintage-Schnitt erhalten bleiben.',
        options: ['Mikrofaser-PU'],
      },
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Wechseln Sie den Oberstoff auf ein individuelles Nylon für einen leichteren, technischeren Transport, während die eckige Silhouette und das minimale Taschenlayout erhalten bleiben.',
        options: ['Optionales Nylon-Upgrade'],
      },
      {
        title: 'Logo & Prägung',
        description:
          'Blindprägung, Folienstempel, Metallplakette oder Lasergravur auf dem klaren Frontpanel; Tiefe und Platzierung des Artworks werden vor der Musterfertigung geprüft.',
        options: ['Blindprägung', 'Folienstempel', 'Metallplakette', 'Lasergravur'],
      },
      {
        title: 'Nähte, Beschläge & Futter',
        description:
          'Stimmen Sie Ziernaht-Faden, Reißverschlusszieher und Metallbeschläge-Finish auf Ihre Markenpalette ab; Futterstoff und -farbe werden am PPS-Muster bestätigt.',
        options: ['Farbe des Nahtfadens', 'Beschläge-Finish', 'Futterstoff'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Narbung, Proportionen der Silhouette und Logoprägung für RB-BP-006 werden digital geprüft, bevor das physische Muster in Jiangmen entsteht.',
        options: ['3D-Mock-up', 'Materialmuster', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-BP-006' },
      {
        label: 'Oberstoff',
        value:
          'Wasserabweisendes Vintage-PU-Leder (vegan, Standard); Echtleder-Option, Mikrofaser-PU oder Optionales Nylon-Upgrade verfügbar',
      },
      { label: 'Futter', value: 'Bestätigung mit PPS' },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Wasserabweisendes veganes Vintage-PU-Leder laut Spezifikation; Beschichtung und Prüfwert Bestätigung mit PPS',
      },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Nach Kundenspezifikation und Ziel-Laptop anpassbar; endgültige Abmessungen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Tragefunktion',
        value:
          'Klare eckige Silhouette; minimale Fronttasche; oberer Tragegriff; zwei seitliche Einschubtaschen; gepolsterte Schultergurte',
      },
      { label: 'Fassungsvermögen & Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Schwarz, Vintage-Braun, Dunkelbraun, Espresso' },
      { label: 'Beschläge', value: 'Reißverschlusszieher und Beschläge; Finish Bestätigung mit PPS' },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung beim PPS; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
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
      'REACH-konforme Materialprüfung beim PPS',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Welche Ledermaterialien sind für den RB-BP-006 verfügbar?',
        answer:
          'Der Standard-Oberstoff ist wasserabweisendes veganes Vintage-PU-Leder. Einkäufer können eine Echtleder-Option, Mikrofaser-PU oder ein Optionales Nylon-Upgrade festlegen; Materialstärke, Narbung und Farbe werden am PPS anhand physischer Muster bestätigt.',
      },
      {
        question: 'In welchen Farben ist der eckige Vintage-Business-Rucksack erhältlich?',
        answer:
          'RB-BP-006 wird in Schwarz, Vintage-Braun, Dunkelbraun und Espresso angeboten. Ziernaht-Faden, Futter und Beschläge-Finish lassen sich mit Sonderfarbwünschen abstimmen und werden am PPS-Muster bestätigt.',
      },
      {
        question: 'Kann das Frontpanel des RB-BP-006 ein geprägtes Logo tragen?',
        answer:
          'Ja. Die minimale Fronttasche und das klare eckige Panel eignen sich für Blindprägung, Folienstempel, Metallplakette oder Lasergravur. Tiefe und Platzierung des Artworks werden vor der Musterfertigung digital geprüft.',
      },
      {
        question: 'Ist der RB-BP-006 wasserabweisend und in der Größe anpassbar?',
        answer:
          'Der Standard-Oberstoff aus veganem Vintage-PU-Leder ist wasserabweisend. Größe und Abmessungen des Laptopfachs werden nach Kundenspezifikation und Ziel-Laptop angepasst; die endgültigen Maße werden am PPS-Muster bestätigt, die Kalkulation erfolgt als Individuelles Angebot nach BOM.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Wasserabweisendes Vintage-PU-Leder (vegan)',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },

  'RB-WM-001': {
    sku: 'RB-WM-001',
    slug: 'womens-laptop-backpack-rb-wm-001',
    title: 'RB-WM-001 Damen-Business-Laptop-Rucksack mit Klappe Größe nach Kundenspezifikation — Glattes veganes PU-Leder',
    cardTitle: 'Damen-Business-Laptop-Rucksack mit Klappe',
    metaTitle: 'RB-WM-001 Damen-Laptop-Rucksack aus veganem PU-Leder | Royalbudd',
    metaDescription:
      'RB-WM-001 Damen-Business-Laptop-Rucksack mit Klappe aus glattem veganem PU-Leder, Metallverschluss und hochwertigem Pendler-Schnitt. Größe nach Kundenspezifikation; 4 Farben.',
    metaKeywords:
      'Damen-Business-Laptop-Rucksack OEM, veganer PU-Leder-Rucksack Hersteller, Klappenrucksack mit Metallverschluss Private Label, minimalistischer Pendler-Rucksack für Damen Lieferant, hochwertiger Laptop-Rucksack individuell',
    b2bDescription:
      'RB-WM-001 ist ein hochwertiger Damen-Business-Laptop-Rucksack mit Klappe, Metallverschluss an der Klappe, ausgewogenen Pendler-Proportionen und glattem veganem PU-Leder als Standard. Die Farbpalette mit vier Tönen (Dunkelbraun, Grau, Schwarz und Karamell) eignet sich für modeorientierte Firmen- und Handelskollektionen; Einkäufer können Mikrofaserleder, ein Optionales Nylon-Upgrade oder GRS-RPET für Futter bzw. Oberstoff festlegen, die Größe wird nach Kundenspezifikation angepasst.',
    bodyParagraphs: [
      'RB-WM-001 richtet sich an Berufstätige, die einen schlanken Pendler-Rucksack mit Klappenoptik suchen. Der Frontverschluss aus Metall und die Kontrast-Ziernähte setzen zurückhaltende Akzente; oberer Tragegriff und verstellbare Schultergurte sind auf den täglichen Transport abgestimmt.',
      'Standardmäßig wird glattes veganes PU-Leder verarbeitet; Mikrofaserleder, ein Optionales Nylon-Upgrade sowie GRS-zertifiziertes Recycling-RPET für Futter oder Oberstoff sind verfügbar. Klappenkurve, Verschlussposition und Trageproportionen werden auf einem 3D-Mock-up geprüft und am Vorserienmuster (PPS) bestätigt.',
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
          'Musterfertigung und Kleinserien für RB-WM-001 (Damen-Business-Laptop-Rucksack mit Klappe) aus Jiangmen mit 200 Stk. Pilotmengen und kurzen Iterationen bei Logo, Farbe oder Material.',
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
          'Volumenprogramme für den US-Markt mit RB-WM-001, bei denen Bestellungen ab 3.000 Stk. nicht dem zusätzlichen 25 %-Zuschlag nach US Section 301 unterliegen.',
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
          'Volumenprogramme für EU/UK mit RB-WM-001 und zollfreier Einfuhr im Rahmen von EU EBA bei Bestellungen ab 3.000 Stk.',
        moq: '3.000+ Stk.',
        sampling: '7–15 Werktage (Muster aus Jiangmen)',
        production: '30–55 Werktage',
        tariffNote:
          'Die zollfreie Behandlung nach EU EBA gilt für Waren mit Ursprung in Bangladesch nach den anwendbaren Ursprungsregeln; Versanddokumente werden pro Lieferung erstellt.',
      },
    ],
    customizationOptions: [
      {
        title: 'Mikrofaserleder',
        description:
          'Werten Sie RB-WM-001 von glattem veganem PU-Leder auf Mikrofaserleder für eine geschmeidigere Haptik und feinere Narbung auf, während die Klappensilhouette erhalten bleibt.',
        options: ['Glattes veganes PU-Leder (Standard)', 'Mikrofaserleder'],
      },
      {
        title: 'Optionales Nylon-Upgrade',
        description:
          'Wechseln Sie den Oberstoff auf ein individuelles Nylon für einen leichteren Pendler-Rucksack, während Klappenform und Metallverschluss-Optik erhalten bleiben.',
        options: ['Optionales Nylon-Upgrade'],
      },
      {
        title: 'GRS-RPET-Futter / Stoffwechsel',
        description:
          'Legen Sie GRS-zertifiziertes Recycling-RPET für Futter oder Oberstoff fest, um Nachhaltigkeitsaussagen zu unterstützen; der Zertifikatsumfang folgt der bestätigten Bestellung.',
        options: ['GRS-RPET-Futter', 'GRS-RPET-Oberstoff'],
      },
      {
        title: 'Metallverschluss & Klappenbeschläge',
        description:
          'Wählen Sie das Finish des Metallverschlusses (Gold, Hellgold, Silber oder Gunmetal) und die Farbe der Ziernaht am Klappenrand; Beschlägemuster werden vor der Serienfertigung freigegeben.',
        options: ['Gold', 'Hellgold', 'Silber', 'Gunmetal'],
      },
      {
        title: 'Logo-Applikation',
        description:
          'Metallogo, Folienstempel, Siebdruck oder kleine Metallplakette auf der Klappe; die Platzierung wird rund um den Verschluss geprüft und auf einem virtuellen Proof bestätigt.',
        options: ['Metallogo', 'Folienstempel', 'Siebdruck', 'Metallplakette'],
      },
      {
        title: 'Bestätigung im virtuellen Sampling',
        description:
          'Klappenkurve, Verschlussposition und Trageproportionen für RB-WM-001 werden auf einem 3D-Mock-up geprüft, bevor das physische Muster in Jiangmen entsteht.',
        options: ['3D-Mock-up', 'Artwork-Proof', 'PPS-Freigabe'],
      },
    ],
    b2bSpecs: [
      { label: 'Modell / SKU', value: 'RB-WM-001' },
      {
        label: 'Oberstoff',
        value:
          'Glattes veganes PU-Leder (Standard); Mikrofaserleder, Optionales Nylon-Upgrade oder GRS-zertifiziertes Recycling-RPET für Futter/Oberstoff verfügbar',
      },
      {
        label: 'Futter',
        value: 'Bestätigung mit PPS (GRS-zertifiziertes Recycling-RPET-Futter als Option verfügbar)',
      },
      { label: 'Reißverschlüsse', value: 'Bestätigung mit PPS (YKK / SBS auf Anfrage angeboten)' },
      {
        label: 'Wasserabweisung',
        value:
          'Glatter veganer PU-Leder-Oberstoff; Beschichtung und Prüfwert zur Wasserabweisung Bestätigung mit PPS',
      },
      {
        label: 'Größe & Laptop-Passform',
        value:
          'Nach Kundenspezifikation und Ziel-Laptop anpassbar; endgültige Abmessungen Bestätigung mit PPS',
      },
      {
        label: 'Struktur & Tragefunktion',
        value:
          'Klappenverschluss mit vorderem Metallverschluss; Kontrast-Ziernähte; schlanke Pendler-Silhouette; oberer Tragegriff; verstellbare Schultergurte',
      },
      { label: 'Fassungsvermögen & Gewicht', value: 'Bestätigung mit PPS' },
      { label: 'Farben', value: 'Dunkelbraun, Grau, Schwarz, Karamell' },
      {
        label: 'Beschläge',
        value: 'Vorderer Metallverschluss und Reißverschlusszieher; Finish Bestätigung mit PPS',
      },
      {
        label: 'Compliance & Prüfung',
        value:
          'REACH-Prüfung beim PPS; GRS-zertifiziertes Recycling-RPET als Option; CPSIA-/EN71-Prüfung auf Anfrage; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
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
      'REACH-konforme Materialprüfung beim PPS',
      'GRS-zertifiziertes Recycling-RPET als Option',
      'CPSIA-/EN71-Prüfung auf Anfrage',
      'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
    ],
    faqs: [
      {
        question: 'Was macht den RB-WM-001 zu einem Damen-Business-Laptop-Rucksack?',
        answer:
          'RB-WM-001 verbindet eine schlanke Pendler-Silhouette und ein Klappendesign mit einem Metallverschluss und Kontrast-Ziernähten zu einer hochwertigen Optik für professionelle Damenkollektionen. Schultergurte und oberer Tragegriff sind für den komfortablen täglichen Transport proportioniert.',
      },
      {
        question: 'Aus welchem Material besteht der RB-WM-001?',
        answer:
          'Der Standard-Oberstoff ist glattes veganes PU-Leder. Mikrofaserleder, ein Optionales Nylon-Upgrade sowie GRS-zertifiziertes Recycling-RPET für Futter oder Oberstoff sind verfügbar; genaues Material und Farbe werden am PPS anhand von Mustern bestätigt.',
      },
      {
        question: 'Welche Farben sind für den Damen-Klappenrucksack erhältlich?',
        answer:
          'RB-WM-001 wird in Dunkelbraun, Grau, Schwarz und Karamell angeboten. Finish des Metallverschlusses (Gold, Hellgold, Silber oder Gunmetal) und Nahtfarbe lassen sich an Ihr Sortiment anpassen und am Muster bestätigen.',
      },
      {
        question: 'Kann der RB-WM-001 in Größe und Futter angepasst werden?',
        answer:
          'Ja. Größe und Abmessungen des Laptopfachs werden nach Kundenspezifikation angepasst, und das Futter kann in GRS-zertifiziertem Recycling-RPET ausgeführt werden. Endgültige Maße und Materialien werden am PPS-Muster fixiert; die Kalkulation erfolgt als Individuelles Angebot nach BOM.',
      },
    ],
    quickSpecs: {
      moq: '200 Stk.',
      fabric: 'Glattes veganes PU-Leder',
      lining: '–',
      capacity: '–',
      size: 'Größe nach Kundenspezifikation',
      weight: '–',
      sampleTime: '7–15 Werktage',
      leadTime: '30–55 Werktage',
    },
  },
};

export default businessProductOverlays;
