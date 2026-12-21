import type { CoreCategoryContent } from '../../../data/coreCategoryContent';

// 三大核心类目德语 GEO 内容（与英文内容事实口径一致；正式尊称 Sie）
export const DE_CORE_CATEGORY_CONTENT: Record<string, CoreCategoryContent> = {
  'business-backpacks': {
    slug: 'business-backpacks',
    bluf:
      'Royalbudd fertigt OEM/ODM-Business-Rucksäcke für Marken, Firmengeschenk-Programme und Handelsunternehmen. Muster entstehen in 7–10 Tagen am F&E-Standort in Jiangmen, China; die Serienfertigung erfolgt über unser Doppelstandort-Netzwerk in Indonesien (befreit von den zusätzlichen 25 % US Section 301-Zöllen) und Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA). Die Standard-Mindestbestellmenge (MOQ) beträgt 300 Stk. pro Modell/Farbe; 1680D Ballistic Nylon, GRS-zertifiziertes Recycling-RPET und stoßdämpfende Laptopfächer sind verfügbar.',
    stats: [
      { label: 'Musterfertigung · Jiangmen F&E', value: '7–10 Tage' },
      { label: 'Serienfertigung', value: '25–30 Tage' },
      { label: 'Standard-MOQ', value: '300 Stk. / Modell / Farbe' },
      { label: 'Zollvorteil', value: 'Indonesien US-301-befreit · Bangladesch 0 % EU/UK-Zoll' },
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
        dimension: 'Musterfertigung & Produktion an zwei Standorten',
        spec: 'Muster in Jiangmen, China, in 7–10 Tagen; Serienfertigung in 25–30 Tagen in Indonesien oder Bangladesch; MOQ 300 Stk. pro Modell/Farbe',
        benefit: 'Kurze Entwicklungszeiten und optimierte Einstandskosten: keine zusätzlichen 25 % US Section 301-Zölle über Indonesien, 0 % EU/UK-Zoll über Bangladesch',
      },
    ],
    tableNote:
      '* Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, sind jedoch von den zusätzlichen 25 % US Section 301-Zöllen befreit. Ausfuhren aus Bangladesch sind im Rahmen von EU EBA in die EU/UK zollfrei. Bitte bestätigen Sie die Zollbehandlung stets mit Ihrem Zollbroker.',
    faqTitle: 'FAQ zu OEM/ODM-Business-Rucksäcken',
    faqs: [
      {
        question: 'Wie hoch ist die Mindestbestellmenge (MOQ) für individuelle Business-Rucksäcke?',
        answer:
          'Die Standard-MOQ beträgt 300 Stück pro Modell/Farbe für Business- und Diebstahlschutz-Rucksäcke. Pilotchargen oder gemischte Farbaufteilungen können vor der Serienfertigung mit unserem F&E-Team in Jiangmen abgestimmt werden.',
      },
      {
        question: 'Wie schnell kann ein Muster für einen Business-Rucksack entwickelt werden?',
        answer:
          'Physische Muster sind in der Regel in 7–10 Tagen nach Bestätigung von Tech Pack oder CAD-Zeichnung und Materialien verfügbar. Die Musterfertigung erfolgt am F&E-Standort in Jiangmen, China.',
      },
      {
        question: 'Wo werden die Business-Rucksäcke gefertigt und wie lange dauert die Serienfertigung?',
        answer:
          'Die Serienfertigung dauert in der Regel 25–30 Tage nach Freigabe des Vorserienmusters (PPS). Produziert wird in Indonesien (befreit von den zusätzlichen 25 % US Section 301-Zöllen) und Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA); Materialbeschaffung und Export-Endkontrolle werden von Jiangmen, China, koordiniert.',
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
      'Royalbudd liefert OEM/ODM-Schul- und Studentenrucksäcke mit ergonomischer Rückenunterstützung, Reflektorsicherheit und globalen Compliance-Anforderungen. Der F&E-Standort in Jiangmen, China, liefert Muster in 7–10 Tagen; die Serienfertigung an zwei Standorten in Indonesien (befreit von den zusätzlichen 25 % US Section 301-Zöllen) und Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA) sichert wettbewerbsfähige Einstandskosten bei einer Standard-MOQ von 300 Stk. pro Modell/Farbe. Die Konstruktionen werden für CPSIA-, REACH- und EN71-Anforderungen ausgelegt.',
    stats: [
      { label: 'Musterfertigung · Jiangmen F&E', value: '7–10 Tage' },
      { label: 'Serienfertigung', value: '25–30 Tage' },
      { label: 'Standard-MOQ', value: '300 Stk. / Modell / Farbe' },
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
        dimension: 'Musterfertigung & Produktion an zwei Standorten',
        spec: 'Muster in Jiangmen, China, in 7–10 Tagen; Serienfertigung in 25–30 Tagen in Indonesien oder Bangladesch; MOQ 300 Stk. pro Modell/Farbe',
        benefit: 'Zolloptimierte Einstandskosten: keine zusätzlichen 25 % US Section 301-Zölle über Indonesien, 0 % EU/UK-Zoll über Bangladesch',
      },
    ],
    tableNote:
      '* Produktsicherheitsprüfungen und Dokumentationen (CPSIA, REACH, EN71 oder andere Zielmarktstandards) werden auftragsspezifisch mit akkreditierten Drittlaboratorien organisiert. Bitte bestätigen Sie die Zollbehandlung mit Ihrem Zollbroker.',
    faqTitle: 'FAQ zu OEM/ODM-Schul- & Studentenrucksäcken',
    faqs: [
      {
        question: 'Wie hoch ist die Mindestbestellmenge (MOQ) für individuelle Schulrucksäcke?',
        answer:
          'Die Standard-MOQ beträgt 300 Stück pro Modell/Farbe für Schul- und Studentenrucksäcke. Pilotchargen und Farbaufteilungen können vor der Serienfertigung mit Ihrem Ansprechpartner abgestimmt werden.',
      },
      {
        question: 'Wie schnell kann ein Muster für einen Schulrucksack erstellt werden?',
        answer:
          'Muster sind in der Regel in 7–10 Tagen nach Bestätigung von Tech Pack oder CAD-Zeichnung und Materialien verfügbar. Die Entwicklung erfolgt am F&E-Standort in Jiangmen, China.',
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
          'Musterfertigung und Materialbeschaffung erfolgen in Jiangmen, China. Die Serienfertigung über 25–30 Tage läuft in Indonesien, das von den zusätzlichen 25 % US Section 301-Zöllen befreit ist, oder in Bangladesch, das im Rahmen von EU EBA 0 % EU/UK-Zoll bietet.',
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
      'Royalbudd entwickelt OEM/ODM-Alltags- und Reiserucksäcke – Freizeitrucksäcke, Rolltop-Rucksäcke, kabinentaugliche Trolley-Rucksäcke und Reisetaschen. Die Entwicklung mit Musterfertigung in 7–10 Tagen erfolgt in Jiangmen, China; die Serienfertigung in 25–30 Tagen verteilt sich auf Indonesien (befreit von den zusätzlichen 25 % US Section 301-Zöllen) und Bangladesch (0 % EU/UK-Zoll im Rahmen von EU EBA). Die Standard-MOQ beträgt 300 Stk. pro Modell/Farbe (500 Stk. beim Gym-Duffel-Modell); verwendbar sind wasserabweisendes Polyester, Nylon und GRS-zertifiziertes Recycling-RPET.',
    stats: [
      { label: 'Musterfertigung · Jiangmen F&E', value: '7–10 Tage' },
      { label: 'Serienfertigung', value: '25–30 Tage' },
      { label: 'Standard-MOQ', value: '300 Stk. (500 Stk. beim Duffel)' },
      { label: 'Zollvorteil', value: 'Indonesien US-301-befreit · Bangladesch 0 % EU/UK-Zoll' },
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
        dimension: 'Musterfertigung & Produktion an zwei Standorten',
        spec: 'Muster in Jiangmen, China, in 7–10 Tagen; Serienfertigung in 25–30 Tagen in Indonesien oder Bangladesch; MOQ 300 Stk. (500 Stk. beim Gym-Duffel)',
        benefit: 'Zolloptimierte Einstandskosten: keine zusätzlichen 25 % US Section 301-Zölle über Indonesien, 0 % EU/UK-Zoll über Bangladesch',
      },
    ],
    tableNote:
      '* Ausfuhren aus Indonesien unterliegen weiterhin dem regulären MFN-Grundzollsatz, sind jedoch von den zusätzlichen 25 % US Section 301-Zöllen befreit. Ausfuhren aus Bangladesch sind im Rahmen von EU EBA in die EU/UK zollfrei. Bitte bestätigen Sie die Zollbehandlung mit Ihrem Zollbroker.',
    faqTitle: 'FAQ zu OEM/ODM-Alltags- & Reiserucksäcken',
    faqs: [
      {
        question: 'Wie hoch ist die Mindestbestellmenge (MOQ) für individuelle Alltags- und Reiserucksäcke?',
        answer:
          'Die Standard-MOQ beträgt 300 Stück pro Modell/Farbe für Freizeit-, Rolltop- und Trolley-Rucksäcke sowie 500 Stück für das Gym-Duffel-Modell. Programme mit mehreren Modellen für Containerlieferungen können mit unserem Vertriebsteam geplant werden.',
      },
      {
        question: 'Wie schnell kann ein Muster für einen Reise- oder Freizeitrucksack entwickelt werden?',
        answer:
          'Muster werden in der Regel in 7–10 Tagen nach Bestätigung von Tech Pack oder CAD-Zeichnung, Materialien und Farben erstellt; die Entwicklung erfolgt am F&E-Standort in Jiangmen, China.',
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
          'Entwicklung, Musterfertigung und Materialbeschaffung finden in Jiangmen, China, statt. Die Serienfertigung läuft in Indonesien, das von den zusätzlichen 25 % US Section 301-Zöllen befreit ist, oder in Bangladesch, das im Rahmen von EU EBA 0 % EU/UK-Zoll bietet. Die Produktion dauert in der Regel 25–30 Tage nach PPS-Freigabe.',
      },
      {
        question: 'Bestehen Kapazitäten für Saison- oder Eilaufträge bei Reiserucksäcken?',
        answer:
          'Ja. Unser Werk in Indonesien beschäftigt über 1.000 Mitarbeitende mit einer Kapazität von rund 500.000 Stück pro Monat; unsere Werke in Bangladesch sind für Großserien ausgelegt. Saisonaufträge planen wir regelmäßig über unseren Standort in China.',
      },
    ],
  },
};

export default DE_CORE_CATEGORY_CONTENT;
