import type { CoreCategoryContent } from '../../../data/coreCategoryContent';

// 三大核心类目德语 GEO 内容（与英文内容事实口径一致；正式尊称 Sie）
export const DE_CORE_CATEGORY_CONTENT: Record<string, CoreCategoryContent> = {
  'business-backpacks': {
    slug: 'business-backpacks',
    bluf:
      'Royalbudd fertigt OEM/ODM-Business-Rucksäcke für Marken, Firmengeschenk-Programme und Handelsunternehmen. Eigene F&E, Design und schnelle Musterfertigung erfolgen in Jiangmen, China: Die 3D- und technische Bewertung erhalten Sie innerhalb von 48 Stunden; physische Muster entstehen in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe. Die skalierbare OEM/ODM-Serienfertigung läuft in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien (500 Stk. MOQ; US Section 301-befreite Produktion; Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie beschleunigte Zollabfertigung (Fast-Track Customs Clearance)) in 30–55 Werktagen nach Musterfreigabe und Anzahlung. Die MOQ in Jiangmen, China, beträgt 200 Stk. pro Modell; 1680D Ballistic Nylon, GRS-zertifiziertes Recycling-RPET und stoßdämpfende Laptopfächer sind verfügbar.',
    stats: [
      { label: 'Musterfertigung · Jiangmen eigene F&E', value: '7–15 Werktage' },
      { label: 'Serienfertigung', value: '30–55 Werktage' },
      { label: 'MOQ nach Standort', value: 'China 200 · Indonesien 500 Stk.' },
      { label: 'Zollvorteil', value: 'Indonesien US Section 301-befreit · Zolllager-Produktionswerk' },
    ],
    tableTitle: 'Vergleich von Material und Konstruktion bei Business-Rucksäcken',
    tableSubtitle:
      'Zentrale Spezifikationen für die Beschaffung von OEM/ODM-Business- und Diebstahlschutz-Laptop-Rucksäcken. Alle Spezifikationen lassen sich an Ihr Tech Pack, den Zielpreis im Handel und den Zielmarkt anpassen.',
    tableColumns: ['Merkmal', 'Kernspezifikation', 'B2B-Vorteil'],
    tableRows: [
      {
        dimension: 'Obermaterial',
        spec: '1680D Ballistic Nylon, wasserabweisendes 600D-Polyester mit PU-Beschichtung oder GRS-zertifiziertes Recycling-RPET',
        benefit: 'Scheuerfeste, formstabile Konstruktionen für ein höheres Preisniveau und ESG-Beschaffungsvorgaben',
      },
      {
        dimension: 'Laptopfach',
        spec: 'Stoßdämpfende Polstertasche mit EVA-Schaumstoffbasis und weichem Futter, geeignet für die meisten 15,6–16-Zoll-Laptops',
        benefit: 'Geräteschutz für Pendler, Firmengeschenke und technikorientierte Handelsprogramme',
      },
      {
        dimension: 'Struktur & Tragekomfort',
        spec: 'Verstärkte Riegelnähte an Belastungspunkten, ergonomisch geformte gepolsterte Schultergurte, atmungsaktives Meshrückenpanel, Trolley-Schlaufe',
        benefit: 'Handelsgerechte Haltbarkeit mit geringeren Rücklaufquoten und besseren Kundenbewertungen',
      },
      {
        dimension: 'Sicherheit & Stromversorgung',
        spec: 'Diebstahlgeschütztes Rückenfach, abschließbare Reißverschlusszieher, optionaler USB-Ladeanschluss und Reflektorstreifen',
        benefit: 'Merkmale mit hohem wahrgenommenem Nutzen für E-Commerce-Bundles und öffentliche Ausschreibungen',
      },
      {
        dimension: 'Compliance & Qualitätskontrolle',
        spec: 'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke; REACH-konforme Materialien; GRS-zertifiziertes Recycling-RPET als Option; 100 % Endkontrolle',
        benefit: 'Exportfähige Dokumentation für Handel, Distributoren und Compliance-Abteilungen in den USA und der EU',
      },
      {
        dimension: 'Musterfertigung & Produktionsstandorte',
        spec: 'Eigene F&E, Design und schnelle Musterfertigung in Jiangmen, China, in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe; Serienfertigung in 30–55 Werktagen nach Musterfreigabe und Anzahlung in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien; MOQ 200 Stk. (China) / 500 Stk. (Indonesien) pro Modell',
        benefit: 'Eigene Entwicklung, skalierbare OEM/ODM-Serienfertigung und optimierte Einstandskosten: US Section 301-befreite Produktion in Indonesien sowie Befreiung von Importzoll und Einfuhrumsatzsteuer (Import Duty & VAT/PPh 22 Exemption) für importierte Vormaterialien im Zolllager-Produktionswerk',
      },
    ],
    tableNote:
      '* Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, sind jedoch von den zusätzlichen 25 % US Section 301-Zöllen befreit. Unser lizenziertes Zolllager-Produktionswerk in Zentraljava ermöglicht die Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie eine beschleunigte Zollabfertigung (Fast-Track Customs Clearance). Bitte bestätigen Sie die Zollbehandlung stets mit Ihrem Zollbroker.',
    faqTitle: 'FAQ zu OEM/ODM-Business-Rucksäcken',
    faqs: [
      {
        question: 'Wie hoch ist die Mindestbestellmenge (MOQ) für individuelle Business-Rucksäcke?',
        answer:
          'Die MOQ beträgt 200 Stk. pro Modell in Jiangmen, China und 500 Stk. pro Modell in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien. Pilotchargen oder gemischte Farbaufteilungen können vor der Serienfertigung mit unserem F&E-Team in Jiangmen abgestimmt werden.',
      },
      {
        question: 'Wie schnell kann ein Muster für einen Business-Rucksack entwickelt werden?',
        answer:
          'Physische Muster sind in der Regel in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe verfügbar. Die Musterfertigung erfolgt in unserem F&E-Standort in Jiangmen, China.',
      },
      {
        question: 'Wo werden die Business-Rucksäcke gefertigt und wie lange dauert die Serienfertigung?',
        answer:
          'Die Serienfertigung dauert in der Regel 30–55 Werktage nach Musterfreigabe und Anzahlung. Produziert wird in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien (500 Stk. MOQ; US Section 301-befreit; Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie beschleunigte Zollabfertigung (Fast-Track Customs Clearance)); Materialbeschaffung und Export-Endkontrolle werden von Jiangmen, China, koordiniert.',
      },
      {
        question: 'Können 1680D Ballistic Nylon oder GRS-zertifizierte Recycling-RPET-Stoffe beschafft werden?',
        answer:
          'Ja. Wir verarbeiten 1680D Ballistic Nylon, wasserabweisendes PU-beschichtetes Polyester und GRS-zertifiziertes Recycling-RPET. Stoffgewicht, Futter, Reißverschlüsse, Beschläge und Logo-Applikation lassen sich nach Ihrer Vorgabe anpassen.',
      },
      {
        question: 'Verfügen Ihre Business-Rucksäcke über stoßdämpfende Laptopfächer?',
        answer:
          'Ja. Standard-OEM-Business-Rucksäcke enthalten eine gepolsterte Laptoptasche mit EVA-Schaumstoffbasis und weichem Futter für 15,6–16-Zoll-Laptops. Abmessungen des Fachs, Schaumstoffstärke und zusätzliche Tablet-Fächer können angepasst werden.',
      },
      {
        question: 'Welche Compliance-Nachweise unterstützen die Produktion von Business-Rucksäcken?',
        answer:
          'Unsere Werke sind nach BSCI, SEDEX und ISO 9001:2015 audiert; GRS-zertifizierte Recyclingmaterialien bieten wir als Option an. Für EU-Aufträge können REACH-Dokumentationen vorbereitet und Produkttests nach den Anforderungen Ihres Zielmarkts veranlasst werden.',
      },
    ],
  },

  'school-backpacks': {
    slug: 'school-backpacks',
    bluf:
      'Royalbudd liefert OEM/ODM-Schul- und Studentenrucksäcke mit ergonomischer Rückenunterstützung, Reflektorsicherheit und globalen Compliance-Anforderungen. Eigene F&E, Design und schnelle Musterfertigung erfolgen in Jiangmen, China: Die 3D- und technische Bewertung erhalten Sie innerhalb von 48 Stunden; physische Muster entstehen in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe. Die skalierbare OEM/ODM-Serienfertigung läuft in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien (500 Stk. MOQ; US Section 301-befreite Produktion; Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie beschleunigte Zollabfertigung (Fast-Track Customs Clearance)) in 30–55 Werktagen nach Musterfreigabe und Anzahlung; die MOQ in Jiangmen, China, beträgt 200 Stk. pro Modell. Die Konstruktionen werden für CPSIA-, REACH- und EN71-Anforderungen ausgelegt.',
    stats: [
      { label: 'Musterfertigung · Jiangmen eigene F&E', value: '7–15 Werktage' },
      { label: 'Serienfertigung', value: '30–55 Werktage' },
      { label: 'MOQ nach Standort', value: 'China 200 · Indonesien 500 Stk.' },
      { label: 'Compliance-Schwerpunkt', value: 'CPSIA · REACH · EN71' },
    ],
    tableTitle: 'Material, Ergonomie und Compliance bei Schul- & Studentenrucksäcken',
    tableSubtitle:
      'Technische und compliancebezogene Prüfpunkte für Ausschreibungen, Back-to-School-Programme des Handels und Private-Label-Kollektionen für Schüler.',
    tableColumns: ['Merkmal', 'Kernspezifikation', 'B2B-Vorteil'],
    tableRows: [
      {
        dimension: 'Ergonomisches Rückensystem',
        spec: 'Gepolstertes Air-Mesh-Rückenpanel, ergonomisch geformte gepolsterte Schultergurte, verstellbarer Brustgurt bei ausgewählten Modellen',
        benefit: 'Gleichmäßige Gewichtsverteilung für tägliche Schullasten und höhere Zufriedenheit bei Eltern und Schülern',
      },
      {
        dimension: 'Reflektorsicherheit',
        spec: 'Reflektorstreifen an Frontpanel, Seitentaschen und Schultergurten (360°-Sichtbarkeitslayout bei ausgewählten Modellen)',
        benefit: 'Sichtbarkeit bei schlechten Lichtverhältnissen – ein zentrales Kriterium in Schulausschreibungen und Handelsvorgaben',
      },
      {
        dimension: 'Stoff & Beschichtung',
        spec: 'Wasserabweisendes 210D–600D-Polyester mit PU-Beschichtung; GRS-zertifiziertes Recycling-RPET optional',
        benefit: 'Leicht, leicht zu reinigen und für ein Schuljahr ausgelegt, ergänzt um eine nachhaltige Materialoption',
      },
      {
        dimension: 'Organisation & Tragekomfort',
        spec: 'Gepolsterte Laptop-/Tablettasche, Mehrfach-Organizer, seitliche Flaschenfächer, optionaler USB-Ladeanschluss',
        benefit: 'Erfüllt Materiallisten und Anforderungen für den Schulweg in Grund-, Mittel- und weiterführenden Schulen',
      },
      {
        dimension: 'Compliance & Prüfung',
        spec: 'Ausgelegt auf CPSIA (US), REACH (EU) und EN71; nach BSCI, SEDEX und ISO 9001:2015 audierte Werke',
        benefit: 'Unterstützt Importeure, Händler und Schulträger bei Lieferanten- und Produktsicherheitsprüfungen',
      },
      {
        dimension: 'Musterfertigung & Produktionsstandorte',
        spec: 'Eigene F&E, Design und schnelle Musterfertigung in Jiangmen, China, in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe; Serienfertigung in 30–55 Werktagen nach Musterfreigabe und Anzahlung in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien; MOQ 200 Stk. (China) / 500 Stk. (Indonesien) pro Modell',
        benefit: 'Eigene Entwicklung, skalierbare OEM/ODM-Serienfertigung und zolloptimierte Einstandskosten: US Section 301-befreite Produktion in Indonesien sowie Befreiung von Importzoll und Einfuhrumsatzsteuer (Import Duty & VAT/PPh 22 Exemption) für importierte Vormaterialien im Zolllager-Produktionswerk',
      },
    ],
    tableNote:
      '* Produktsicherheitsprüfungen und Dokumentationen (CPSIA, REACH, EN71 oder andere Zielmarktstandards) werden auftragsspezifisch mit akkreditierten Drittlaboratorien organisiert. Die Produktion in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien ist US Section 301-befreit und ermöglicht die Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien. Bitte bestätigen Sie die Zollbehandlung mit Ihrem Zollbroker.',
    faqTitle: 'FAQ zu OEM/ODM-Schul- & Studentenrucksäcken',
    faqs: [
      {
        question: 'Wie hoch ist die Mindestbestellmenge (MOQ) für individuelle Schulrucksäcke?',
        answer:
          'Die MOQ beträgt 200 Stk. pro Modell in Jiangmen, China und 500 Stk. pro Modell in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien. Pilotchargen und Farbaufteilungen können vor der Serienfertigung mit Ihrem Ansprechpartner abgestimmt werden.',
      },
      {
        question: 'Wie schnell kann ein Muster für einen Schulrucksack erstellt werden?',
        answer:
          'Muster sind in der Regel in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe verfügbar. Die Entwicklung erfolgt in unserem F&E-Standort in Jiangmen, China.',
      },
      {
        question: 'Entsprechen Ihre Schulrucksäcke den Anforderungen von CPSIA, REACH und EN71?',
        answer:
          'Ja. Wir entwickeln Schul- und Studentenrucksäcke für CPSIA (US), REACH (EU) und EN71 und veranlassen Drittprüfungen sowie Compliance-Dokumentationen gemäß Ihrer Bestellung für den Zielmarkt.',
      },
      {
        question: 'Enthalten Ihre Studentenrucksäcke eine ergonomische Rückenunterstützung und Reflektorstreifen?',
        answer:
          'Ja. Standardkonstruktionen enthalten ein gepolstertes Air-Mesh-Rückenpanel, ergonomisch geformte gepolsterte Schultergurte und Reflektorstreifen an Front und Gurten. Brustgurte, 360°-Reflektorlayouts und zusätzliche Polsterungen können nach Ihrer Vorgabe ergänzt werden.',
      },
      {
        question: 'Wo werden Schulrucksäcke gefertigt und welche Zollvorteile bestehen?',
        answer:
          'Musterfertigung, Design und Materialbeschaffung erfolgen an unserem F&E-Standort in Jiangmen, China. Die Serienfertigung dauert 30–55 Werktage nach Musterfreigabe und Anzahlung und läuft in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien (500 Stk. MOQ; US Section 301-befreit; Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie beschleunigte Zollabfertigung (Fast-Track Customs Clearance)).',
      },
      {
        question: 'Können Logos, Namensschilder und Verpackungen für Schulrucksack-Programme angepasst werden?',
        answer:
          'Ja. Wir bieten Siebdruck, Transferdruck, Stickerei, Gummipatches, Webetiketten und individuelle Namensschild-Panels sowie Private-Label-Hangtags, Polybeutel und handelsfähige Verpackungen.',
      },
    ],
  },

  'everyday-travel-backpacks': {
    slug: 'everyday-travel-backpacks',
    bluf:
      'Royalbudd entwickelt OEM/ODM-Alltags- und Reiserucksäcke – Freizeitrucksäcke, Rolltop-Rucksäcke, kabinentaugliche Trolley-Rucksäcke und Reisetaschen. Eigene F&E, Design und schnelle Musterfertigung erfolgen in Jiangmen, China: Die 3D- und technische Bewertung erhalten Sie innerhalb von 48 Stunden; physische Muster entstehen in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe. Die skalierbare OEM/ODM-Serienfertigung läuft in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien (500 Stk. MOQ; US Section 301-befreite Produktion; Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie beschleunigte Zollabfertigung (Fast-Track Customs Clearance)) in 30–55 Werktagen nach Musterfreigabe und Anzahlung; die MOQ in Jiangmen, China, beträgt 200 Stk. pro Modell. Verwendbar sind wasserabweisendes Polyester, Nylon und GRS-zertifiziertes Recycling-RPET.',
    stats: [
      { label: 'Musterfertigung · Jiangmen eigene F&E', value: '7–15 Werktage' },
      { label: 'Serienfertigung', value: '30–55 Werktage' },
      { label: 'MOQ nach Standort', value: 'China 200 · Indonesien 500 Stk.' },
      { label: 'Zollvorteil', value: 'Indonesien US Section 301-befreit · Zolllager-Produktionswerk' },
    ],
    tableTitle: 'Vergleich von Material und Konstruktion bei Alltags- & Reiserucksäcken',
    tableSubtitle:
      'Spezifikationsleitfaden für Freizeitrucksäcke, Rolltop-Rucksäcke, Trolley-Rucksäcke und Reisetaschen für den täglichen Bedarf und Travel-Retail-Programme.',
    tableColumns: ['Merkmal', 'Kernspezifikation', 'B2B-Vorteil'],
    tableRows: [
      {
        dimension: 'Obermaterial',
        spec: 'Wasserabweisendes 210D–1680D-Polyester oder Nylon mit PU-Beschichtung; GRS-zertifiziertes Recycling-RPET optional',
        benefit: 'Leichte und zugleich strapazierfähige Materialien für Pendler, Schulweg und Kurzreisen',
      },
      {
        dimension: 'Modellpalette',
        spec: 'Freizeitrucksäcke mit mehreren Fächern, reduzierte Rolltop-Modelle, kabinentaugliche Trolley-Rucksäcke und 28–40-L-Reisetaschen',
        benefit: 'Ein Lieferant für Alltags-, Handgepäck- und Wochenend-Sortimente',
      },
      {
        dimension: 'Tragekomfort & Reisefunktionen',
        spec: 'Gepolstertes Rückenpanel und Schultergurte, Trolley-Schlaufe, abnehmbare oder verstaubare Gurte bei Trolley-Modellen',
        benefit: 'Reisegerechte Funktionen zur Differenzierung im stationären Handel und E-Commerce',
      },
      {
        dimension: 'Organisation & Schutz',
        spec: 'Gepolsterte Laptoptasche bei Pendler-Modellen, mehrere Innenfächer, seitliche Flaschenfächer, optionales Diebstahlschutz-Rückenfach und USB-Anschluss',
        benefit: 'Praktische Aufteilung für Arbeit, Schule und Reisen am Wochenende',
      },
      {
        dimension: 'Compliance & Qualitätskontrolle',
        spec: 'Nach BSCI, SEDEX und ISO 9001:2015 audierte Werke; REACH-konforme Materialien; 100 % Endkontrolle vor Versand',
        benefit: 'Exportfähige Qualitätsdokumentation für Handel, Distributoren und Marktplatzhändler',
      },
      {
        dimension: 'Musterfertigung & Produktionsstandorte',
        spec: 'Eigene F&E, Design und schnelle Musterfertigung in Jiangmen, China, in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe; Serienfertigung in 30–55 Werktagen nach Musterfreigabe und Anzahlung in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien; MOQ 200 Stk. (China) / 500 Stk. (Indonesien) pro Modell',
        benefit: 'Eigene Entwicklung, skalierbare OEM/ODM-Serienfertigung und zolloptimierte Einstandskosten: US Section 301-befreite Produktion in Indonesien sowie Befreiung von Importzoll und Einfuhrumsatzsteuer (Import Duty & VAT/PPh 22 Exemption) für importierte Vormaterialien im Zolllager-Produktionswerk',
      },
    ],
    tableNote:
      '* Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, sind jedoch von den zusätzlichen 25 % US Section 301-Zöllen befreit. Unser lizenziertes Zolllager-Produktionswerk in Zentraljava ermöglicht die Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie eine beschleunigte Zollabfertigung (Fast-Track Customs Clearance). Bitte bestätigen Sie die Zollbehandlung mit Ihrem Zollbroker.',
    faqTitle: 'FAQ zu OEM/ODM-Alltags- & Reiserucksäcken',
    faqs: [
      {
        question: 'Wie hoch ist die Mindestbestellmenge (MOQ) für individuelle Alltags- und Reiserucksäcke?',
        answer:
          'Die MOQ beträgt 200 Stk. pro Modell in Jiangmen, China und 500 Stk. pro Modell in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien, einschließlich des Gym-Duffel-Modells. Programme mit mehreren Modellen für Containerlieferungen können mit unserem Vertriebsteam geplant werden.',
      },
      {
        question: 'Wie schnell kann ein Muster für einen Reise- oder Freizeitrucksack entwickelt werden?',
        answer:
          'Muster werden in der Regel in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe erstellt; die Entwicklung erfolgt in unserem F&E-Standort in Jiangmen, China.',
      },
      {
        question: 'Können kabinentaugliche Trolley-Rucksäcke und Reisetaschen gefertigt werden?',
        answer:
          'Ja. Unser Sortiment umfasst Trolley-Rucksäcke und Reisetaschen mit 28 L und 40 L Fassungsvermögen, darunter kabinenorientierte Trolley-Rucksack-Konstruktionen. Abmessungen, Rollen, Teleskopgriffe und Fächer lassen sich an Ihren Zielmarkt anpassen.',
      },
      {
        question: 'Welche Stoffe und Materialien stehen für Reiserucksäcke zur Verfügung?',
        answer:
          'Wir bieten wasserabweisendes Polyester und Nylon von 210D bis 1680D mit PU-Beschichtung sowie GRS-zertifiziertes Recycling-RPET. Futter, Reißverschlüsse, Gurtband, Schnallen und Polsterung werden nach Zielpreis und Haltbarkeitsanforderungen ausgewählt.',
      },
      {
        question: 'Wo werden Alltags- und Reiserucksäcke gefertigt und wie wirken sich Zölle aus?',
        answer:
          'Eigene F&E, Design, schnelle Musterfertigung und Materialbeschaffung finden in Jiangmen, China, statt. Die skalierbare OEM/ODM-Serienfertigung läuft in unserem lizenzierten Zolllager-Produktionswerk in Zentraljava, Indonesien (500 Stk. MOQ; US Section 301-befreit; Befreiung von Importzoll und Einfuhrumsatzsteuer (VAT/PPh 22 Exemption) für importierte Vormaterialien sowie beschleunigte Zollabfertigung (Fast-Track Customs Clearance)). Die Serienfertigung dauert in der Regel 30–55 Werktage nach Musterfreigabe und Anzahlung.',
      },
      {
        question: 'Bestehen Kapazitäten für Saison- oder Eilaufträge bei Reiserucksäcken?',
        answer:
          'Ja. Unser lizenziertes Zolllager-Produktionswerk, PT Playworks Industry Indonesia in Zentraljava, umfasst 10.580 m², beschäftigt 390+ Mitarbeitende und hat eine Monatskapazität von 100.000+ Stk.; Hauptkategorien sind Business-Rucksäcke, Schulrucksäcke, Outdoor-Taschen und Werkzeugtaschen. Saisonaufträge planen wir regelmäßig über unseren Standort in China.',
      },
    ],
  },
};

export default DE_CORE_CATEGORY_CONTENT;
