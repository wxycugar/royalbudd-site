import type { OemOdmSiteContent } from './types';
import { OEM_MEDIA } from './media';

const deContent: OemOdmSiteContent = {
  oemOdm: {
    seo: {
      title: 'OEM- & ODM-Rucksackhersteller — F&E in China & Serienfertigung in Indonesien | Royalbudd',
      description:
        'Royalbudd ist OEM- und ODM-Rucksackhersteller mit einem 8-stufigen Entwicklungs- und Übergabe-SOP von Jiangmen, China, zu PT Playworks Industry Indonesia. Physische Muster in 7–15 Werktagen, 200 Stk. Kleinserien-MOQ in Jiangmen und 500+ Stk. Serienfertigung im Zolllagerwerk in Zentraljava mit AQL-2.5-Endkontrolle.',
      keywords:
        'OEM ODM Rucksackhersteller, Taschenhersteller OEM, ODM Taschenhersteller, Rucksack OEM China, Taschenfabrik Indonesien, Musterraum Jiangmen, Taschenentwicklung SOP, versiegeltes Muster, PP-Muster, Kawasan Berikat Taschenproduktion',
    },
    schema: {
      serviceName: 'OEM- & ODM-Rucksackfertigung',
      serviceType: 'OEM/ODM-Rucksack- und Taschenfertigung',
      description:
        'Durchgängige OEM- und ODM-Rucksackentwicklung vom Musterraum in Jiangmen, China, bis zur Serienfertigung im Zolllagerwerk von PT Playworks Industry Indonesia in Zentraljava.',
    },
    breadcrumb: { home: 'Startseite', current: 'OEM/ODM-Fertigung' },
    hero: {
      eyebrow: 'OEM/ODM · CHINA + INDONESIEN',
      titleLead: 'OEM- & ODM-Rucksackhersteller',
      titleAccent: 'F&E in China & Serienfertigung in Indonesien',
      intro: [
        'Royalbudd steuert einen gemeinsamen OEM/ODM-Prozess von Jiangmen, China, bis Zentraljava, Indonesien: Ihr Tech Pack wird in unserem Musterraum in Jiangmen entwickelt, dreifach versiegelt und anschließend an die Zolllagerlinie von PT Playworks Industry Indonesia für die Serienfertigung übergeben.',
        'Papierschnitte werden auf ≤ ±2 mm geöffnet, S-förmige Schultergurte sowie 15,6"- und 17"-Laptopfächer werden auf Passform geprüft, und jede Änderung wird vor der Serienfreigabe dokumentiert.',
      ],
      primaryCta: 'Angebot anfragen →',
      secondaryCta: 'Muster anfragen',
      trust: [
        'amfori BSCI Note B (Unangekündigt)',
        'Kawasan Berikat Zolllager',
        'AQL 2.5 Endkontrolle',
        'F&E Jiangmen · Serie Indonesien',
      ],
      image: {
        ...OEM_MEDIA.oemHero,
        alt: 'Automatischer Zuschneidetisch im Musterraum von Royalbudd in Jiangmen mit Papierschnittstreifen im Vordergrund',
        badge: 'Musterraum Jiangmen · Automatischer Zuschneidetisch',
        fit: 'cover',
      },
    },
    glossary: {
      eyebrow: 'BEGRIFFE',
      title: 'Sieben Arbeitsbegriffe für jedes OEM/ODM-Briefing',
      intro:
        'Klare Begriffe verkürzen die Musterrunden und halten Einkaufsteam, Musterraum in Jiangmen und die Linie in Indonesien auf derselben Spezifikation.',
      items: [
        {
          term: 'Tech Pack',
          definition:
            'Das technische Dossier mit Maßen, Materialien, Konstruktion, Beschlägen, Logoplatzierung, Verpackung und Anforderungen des Zielmarkts. Es ist die Referenz für Papierschnitt, Muster und Serienprüfung.',
        },
        {
          term: 'Papierschnitt',
          definition:
            'Die vollmaßstäbliche Papierschablone für jedes Taschenbauteil. Der Musterraum prüft damit Proportionen, Nahtzugabe und Bauteilpositionen, bevor Stoff zugeschnitten wird.',
        },
        {
          term: 'Prototyp',
          definition:
            'Das erste physische Muster aus dem Papierschnitt. Es belegt Silhouette, Konstruktion und Funktion und bildet die Grundlage für Passformkommentare und Änderungen.',
        },
        {
          term: 'Passform',
          definition:
            'Die Prüfung von Proportionen, Gurtengeometrie, Toleranz des Laptopfachs und Tragekomfort. Passformkommentare werden schriftlich zurückgegeben und der Musterrunde zugeordnet.',
        },
        {
          term: 'Versiegeltes Muster',
          definition:
            'Das freigegebene Referenzmuster, von Einkäufer und Werk signiert und datiert. Versiegelte Muster werden dreifach aufbewahrt, damit Musterraum, Linie in Indonesien und Einkäufer einen physischen Standard teilen.',
        },
        {
          term: 'PP-Muster',
          definition:
            'Das Vorserienmuster, das auf der Serienlinie mit Serienmaterialien gefertigt wird. Der Serienzuschnitt beginnt erst nach schriftlicher Freigabe des PP-Musters durch den Einkäufer.',
        },
        {
          term: 'Komponenten & Accessoires',
          definition:
            'Reißverschlüsse, Zipper, Schnallen, D-Ringe, Gurtband, Futter, Schaum, Etiketten und Verpackung. Jede Position wird in der Stückliste und am versiegelten Muster bestätigt.',
        },
      ],
    },
    sop: {
      eyebrow: '8-STUFIGES ENTWICKLUNGS- & ÜBERGABE-SOP',
      title: 'Vom Tech Pack zur Serienfreigabe in acht kontrollierten Schritten',
      intro:
        'Schritte 1–6 werden in Jiangmen, China, abgeschlossen. Schritte 7–8 laufen bei PT Playworks Industry Indonesia in Zentraljava nach demselben versiegelten Muster und derselben Spezifikation.',
      jiangmenLabel: 'Jiangmen, China · Schritte 1–6',
      indonesiaLabel: 'Zentraljava, Indonesien · Schritte 7–8',
      steps: [
        {
          step: '01',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Entwicklung',
          title: 'Strichzeichnung & Spezifikationsabgleich',
          description:
            'Wir prüfen Ihr Tech Pack, Referenzbilder oder Skizzen und bestätigen Maße, Zielmaterialien, Logoverfahren, Verpackung und Zielmarkt. Offene Fragen werden vor dem Schnitt geklärt, damit der Papierschnitt einmal angelegt und nicht später neu geschnitten wird.',
        },
        {
          step: '02',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Schnittabteilung',
          title: 'Papierschnitt & Toleranzprüfung',
          description:
            'Der Schnittmacher öffnet den Papierschnitt aus der bestätigten Strichzeichnung. Die Toleranz wird an den Hauptteilen auf ≤ ±2 mm kontrolliert. S-förmige Schultergurte werden auf Kurvensymmetrie und Verankerungspunkte geprüft; 15,6"- und 17"-Laptopfächer werden auf Innenbreite, Tiefe und Eckfreiheit vor dem Zuschnitt kontrolliert.',
        },
        {
          step: '03',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Materialien',
          title: 'Materialbeschaffung & Vorbereitung',
          description:
            'Oberstoff, Futter, Schaum, Gurtband, Reißverschlüsse und Beschläge werden nach der freigegebenen Stückliste beschafft. Muster werden mit dem Tech Pack abgeglichen und für den Musterraum vorbereitet; lange Lieferzeiten oder Sonderteile werden vor Musterstart gemeldet.',
        },
        {
          step: '04',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Musterfertigung',
          title: 'Erstmuster & Werkzeugbau',
          description:
            'Der erste physische Prototyp wird in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe fertiggestellt. Bei Sonderbeschlägen oder Logowerkzeug dauert der Werkzeugbau 15–20 Werktage; der Musterplan wird auf das Werkzeugdatum abgestimmt.',
        },
        {
          step: '05',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Änderungsschleife',
          title: 'Änderungsschleife & Passformprüfung',
          description:
            'Sie prüfen das Muster gegen das Tech Pack und senden eine konsolidierte Kommentarliste zurück. Der Musterraum korrigiert Schnitt, Passform, Gurtengeometrie, Taschentiefe, Logoposition oder Accessoires und fertigt das nächste Muster. Jede Runde wird nummeriert und dokumentiert.',
        },
        {
          step: '06',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Versiegeltes Muster',
          title: 'Versiegeltes Muster & Kleinserienunterstützung',
          description:
            'Das freigegebene Muster wird dreifach signiert und versiegelt: ein Satz bleibt in Jiangmen, ein Satz geht nach Indonesien, ein Satz erhält der Einkäufer. Jiangmen unterstützt außerdem Kleinserien ab 200 Stk. pro Modell für Pilotaufträge, Farbtests und Markteinführungen.',
        },
        {
          step: '07',
          location: 'indonesia',
          stageLabel: 'Indonesien · PP-Muster',
          title: 'PP-Muster auf der Zolllagerlinie',
          description:
            'PT Playworks Industry Indonesia fertigt das PP-Muster auf der Serienlinie mit Serienmaterialien, nicht mit Musterraumbeständen. Das PP-Muster wird gegen das versiegelte Muster, die freigegebene Spezifikation und die Logoplatzierung geprüft und anschließend dem Einkäufer zur schriftlichen Freigabe gesendet.',
        },
        {
          step: '08',
          location: 'indonesia',
          stageLabel: 'Indonesien · Serie & Endkontrolle',
          title: 'Serienfertigung, AQL 2.5 & Archivierung',
          description:
            'Die Serienfertigung beginnt erst nach PP-Freigabe und Anzahlung. Die Produktionszeit beträgt 30–55 Werktage für 500+ Stk. pro Modell. Die Endkontrolle folgt AQL 2.5; Prüfprotokolle, Referenzen versiegelter Muster und Kartondaten werden zur Rückverfolgbarkeit archiviert.',
        },
      ],
    },
    gallery: {
      eyebrow: 'MUSTERRAUM JIANGMEN',
      title: 'Einblick in den Musterraum in Jiangmen',
      intro:
        'Echte Aufnahmen aus unserem Standort Jiangmen: industrielle Musterfertigung, feine Komponentenmontage, CAD-Schnittentwicklung und automatischer Zuschnitt.',
      items: [
        {
          ...OEM_MEDIA.oemGallery[0],
          label: 'Musterfertigung',
          alt: 'Näherin im Musterraum fertigt ein blaues Taschenbauteil an einer industriellen Nähmaschine in Jiangmen',
          caption: 'Einzelstückfertigung eines Musters an einer industriellen Nähmaschine',
        },
        {
          ...OEM_MEDIA.oemGallery[1],
          label: 'Komponentenmontage',
          alt: 'Nahaufnahme der Reißverschluss- und Kantenverarbeitung an einem Taschenprototyp im Musterraum in Jiangmen',
          caption: 'Reißverschluss, Einfassung und Kantenabschluss am Prototyp geprüft',
        },
        {
          ...OEM_MEDIA.oemGallery[2],
          label: 'CAD-Schnittentwicklung',
          alt: 'Schnittmacher arbeitet am CAD-Schnitt eines Rucksacks an einem Computerarbeitsplatz im Musterraum in Jiangmen',
          caption: 'Digitale Schnittentwicklung und Gradierung am CAD-Arbeitsplatz',
        },
      ],
    },
    matrix: {
      eyebrow: 'VERANTWORTUNGSMATRIX',
      title: 'Verantwortung je Phase',
      intro:
        'Eine klare Übergabegrenze hält den Musterraum in Jiangmen und die Linie in Indonesien an dieselbe Spezifikation gebunden.',
      columns: ['Phase', 'Jiangmen, China', 'Zentraljava, Indonesien', 'Einkäufer'],
      rows: [
        {
          stage: 'Tech-Pack-Eingang & Spezifikation',
          jiangmen: 'Prüft Zeichnungen, Stückliste und Zielmarkt; gibt 3D- und technische Kommentare innerhalb von 48 Stunden zurück',
          indonesia: 'Erhält die freigegebene Spezifikation nach dem versiegelten Muster',
          buyer: 'Liefert Tech Pack und Anforderungen des Zielmarkts',
        },
        {
          stage: 'Schnittentwicklung & Musterraum',
          jiangmen: 'Öffnet Papierschnitt auf ≤ ±2 mm; fertigt Prototyp in 7–15 Werktagen; führt die Änderungsschleife',
          indonesia: '—',
          buyer: 'Sendet eine konsolidierte Liste mit Passform- und Artwork-Kommentaren',
        },
        {
          stage: 'Materialbeschaffung & Muster',
          jiangmen: 'Beschafft Oberstoff, Futter, Beschläge und Accessoires nach Stückliste; bereitet Materialmuster vor',
          indonesia: 'Bestätigt die Verfügbarkeit der Serienmaterialien mit Jiangmen',
          buyer: 'Gibt Materialmuster frei',
        },
        {
          stage: 'Versiegeltes Muster',
          jiangmen: 'Bewahrt Versiegelungssatz 1 und das Musterraum-Referenzmuster auf',
          indonesia: 'Bewahrt Versiegelungssatz 2 als Linienreferenz auf',
          buyer: 'Bewahrt Versiegelungssatz 3 auf und signiert die Freigabe',
        },
        {
          stage: 'PP-Muster',
          jiangmen: 'Übergibt Spezifikation und Materialstandard',
          indonesia: 'Fertigt das PP-Muster auf der Serienlinie mit Serienmaterialien und sendet es zur Freigabe',
          buyer: 'Signiert das PP-Muster vor dem Serienzuschnitt',
        },
        {
          stage: 'Serienfertigung',
          jiangmen: 'Koordiniert Einkäufer-Updates und Exportdokumente',
          indonesia: 'Fertigt 500+ Stk. pro Modell in 30–55 Werktagen nach PP-Freigabe und Anzahlung',
          buyer: 'Bestätigt Auftrag, Anzahlung und Versandplan',
        },
        {
          stage: 'Endkontrolle & Dokumentation',
          jiangmen: 'Koordiniert Exportdokumentation und Einkäufer-Updates',
          indonesia: 'Führt die AQL-2.5-Endkontrolle durch; archiviert Prüf- und Kartondaten',
          buyer: 'Erhält Prüfbericht und Versanddokumente',
        },
      ],
    },
    exceptions: {
      eyebrow: 'ABWEICHUNGSMANAGEMENT',
      title: 'Drei Regeln, die einen Fehler von der Serienlinie fernhalten',
      intro:
        'Wenn ein Muster oder Material vom versiegelten Standard abweicht, wird der Prozess gestoppt, bis die Abweichung schriftlich geklärt ist.',
      items: [
        {
          number: '01',
          title: 'Toleranz- oder Passformabweichung',
          description:
            'Überschreitet ein Hauptteil ≤ ±2 mm oder passt ein S-förmiger Gurt bzw. das Laptopfach nicht zum bestätigten Gerät, wird der Zuschnitt gestoppt, der Papierschnitt korrigiert und vor der Freigabe ein neues Muster vorgelegt.',
        },
        {
          number: '02',
          title: 'Material- oder Komponentenwechsel',
          description:
            'Weicht eine Charge Oberstoff, Futter, Reißverschluss oder Beschlag vom freigegebenen Muster ab, tauscht die Linie nicht still um. Der Einkäufer erhält das alternative Muster, und vor der Serienfreigabe wird ein neues PP-Muster gefertigt.',
        },
        {
          number: '03',
          title: 'Abweichung bei der Serienendkontrolle',
          description:
            'Stellt die AQL-2.5-Endkontrolle einen Fehler fest, wird die Charge gesperrt, sortiert und nachgearbeitet oder ersetzt. Die Ursache wird dem verantwortlichen Arbeitsgang zugeordnet, die Korrekturmaßnahme dokumentiert und der Versand erst nach Nachprüfung freigegeben.',
        },
      ],
    },
    attachments: {
      eyebrow: 'ÜBERGABEPAKET',
      title: 'Fünf Dokumente bei jeder Übergabe',
      intro:
        'Jede Übergabe zwischen Jiangmen und Indonesien sowie zwischen Royalbudd und dem Einkäufer enthält dieselben fünf Nachweise.',
      items: [
        {
          number: '01',
          title: 'Freigegebenes versiegeltes Muster & Maßblatt',
          description:
            'Signiertes physisches Referenzmuster, Hauptmaße und Toleranzprotokoll, dreifach aufbewahrt.',
        },
        {
          number: '02',
          title: 'Tech Pack & Stückliste',
          description:
            'Finale Konstruktions-, Material-, Beschlags-, Logo- und Verpackungsspezifikation mit freigegebenen Materialmustern.',
        },
        {
          number: '03',
          title: 'Kommentarprotokoll & Änderungshistorie',
          description:
            'Nummerierte Kommentare, Werkantworten und die Musterrunde, in der jeder Punkt geschlossen wurde.',
        },
        {
          number: '04',
          title: 'PP-Muster-Freigabe & Produktionsplan',
          description:
            'Signiertes PP-Musterprotokoll, Serienmenge, Produktionsstart und der 30–55-Werktage-Plan.',
        },
        {
          number: '05',
          title: 'AQL-2.5-Prüfbericht & Kartondaten',
          description:
            'Ergebnis der Endkontrolle, Stichprobenprotokoll, Kartonmaße, Menge und Versandmarkierungen.',
        },
      ],
    },
    endorsement: {
      eyebrow: 'PRODUKTIONSLEITUNG',
      quote:
        'Ein versiegeltes Muster ist ein Versprechen. Wenn Papierschnitt, Gurtkurve oder Laptopfach um zwei Millimeter abweichen, wiederholt die Serienlinie diesen Fehler tausendfach. Unsere Aufgabe ist es, ihn in Jiangmen zu erkennen, bevor der Auftrag nach Indonesien geht.',
      name: 'Han Yuquan',
      role: 'Geschäftsführer · 28 Jahre Taschenfertigung (China & Indonesien)',
      linkLabel: 'Vollständiges Profil von Han Yuquan ansehen →',
      href: '/authors/han-yuquan/',
    },
    faq: {
      eyebrow: 'OEM/ODM-FAQ',
      title: 'Einkäuferfragen zu Entwicklung & Übergabe',
      items: [
        {
          question: 'Was ist bei Royalbudd der Unterschied zwischen OEM und ODM?',
          answer:
            'OEM beginnt mit Ihrem Tech Pack, Ihren Markenvorgaben und der freigegebenen Spezifikation; ODM beginnt mit einem vorhandenen Royalbudd-Modell, das für Ihr Logo, Ihre Farben, Materialien, Futter oder Verpackung angepasst wird. Beide Wege nutzen denselben Musterraum in Jiangmen, dasselbe versiegelte Muster und dieselbe Übergabe an die Serienfertigung in Indonesien.',
        },
        {
          question: 'Wie lange dauern Musterfertigung und Serienproduktion?',
          answer:
            'Physische Muster dauern 7–15 Werktage nach Mustergebühr und Artwork-Freigabe; Sonderbeschläge oder Logowerkzeuge dauern 15–20 Werktage. Die Serienfertigung dauert 30–55 Werktage nach PP-Muster-Freigabe und Anzahlung bei 500+ Stk. pro Modell.',
        },
        {
          question: 'Wie hoch ist die MOQ in Jiangmen und Indonesien?',
          answer:
            'Jiangmen unterstützt Kleinserien ab 200 Stk. pro Modell für Pilotaufträge, Farbtests und Markteinführungen. Die Serienfertigung in Indonesien beginnt ab 500 Stk. pro Modell in unserem lizenzierten Zolllager-Produktionswerk (Kawasan Berikat).',
        },
        {
          question: 'Wie steuern Sie die Qualität über zwei Länder?',
          answer:
            'Das versiegelte Muster wird dreifach in Jiangmen, Indonesien und beim Einkäufer aufbewahrt. Indonesien fertigt das PP-Muster auf der Serienlinie mit Serienmaterialien, und die Endkontrolle folgt AQL 2.5 mit archivierten Nachweisen zur Rückverfolgbarkeit.',
        },
      ],
    },
  },

  backpackManufacturer: {
    seo: {
      title: 'Individueller Rucksackhersteller — F&E in China & Fabrik in Indonesien | Royalbudd',
      description:
        'Individueller Rucksackhersteller und OEM-Rucksackhersteller mit Private-Label-Workflow zwischen einer Rucksackfabrik in China und einem Rucksackhersteller-Standort in Indonesien. Kleinserien ab 200 Stk., Muster in 7–15 Werktagen sowie Laptop-, Business-, Commuter-, Reise-, Daypack- und RPET-Rucksackprogramme mit Stoff von GRS-konformen Lieferanten.',
      keywords:
        'Rucksackhersteller, Rucksackhersteller China, individueller Rucksackhersteller, OEM Rucksackhersteller, Private Label Rucksackhersteller, Rucksackfabrik, Rucksackhersteller Indonesien, Kleinserien Rucksackhersteller, Laptop Rucksackhersteller, Business Rucksackhersteller, Commuter Rucksackhersteller, Reiserucksack Hersteller, Daypack Hersteller, RPET Rucksackhersteller',
    },
    schema: {
      serviceName: 'Individuelle Rucksackfertigung',
      serviceType: 'OEM/ODM-Rucksackfertigung nach Kundenspezifikation',
      description:
        'Individuelle Rucksackentwicklung und -fertigung für Marken, Händler und Distributoren – von der Musterentwicklung in Jiangmen, China, bis zur Serienfertigung im Zolllagerwerk von PT Playworks Industry Indonesia.',
    },
    breadcrumb: { home: 'Startseite', current: 'Rucksackhersteller' },
    hero: {
      eyebrow: 'INDIVIDUELLER RUCKSACKHERSTELLER · CHINA + INDONESIEN',
      titleLead: 'Individueller Rucksackhersteller',
      titleAccent: 'F&E in China & Fabrik in Indonesien',
      intro: [
        'Royalbudd ist individueller Rucksackhersteller und OEM-Rucksackhersteller für Marken, Händler und Distributoren, die einen verlässlichen Private-Label-Rucksackhersteller suchen. Als Rucksackhersteller in China für Entwicklung und Kleinserien verbinden wir den Musterraum unserer Rucksackfabrik in Jiangmen mit einem Rucksackhersteller-Standort in Zentraljava, Indonesien.',
        'Unser Programm umfasst Laptop-Rucksäcke, Business-Rucksäcke, Commuter-Rucksäcke, Reiserucksäcke, Daypacks und RPET-Rucksäcke mit Stoff von GRS-konformen Lieferanten. Für Marken, die Rucksackhersteller vergleichen, gilt ein versiegeltes Muster für beide Standorte.',
      ],
      primaryCta: 'Angebot anfragen →',
      secondaryCta: 'Muster anfragen',
      trust: [
        'amfori BSCI Note B (Unangekündigt)',
        'Kawasan Berikat Zolllager',
        'AQL 2.5 Endkontrolle',
        'F&E Jiangmen · Serie Indonesien',
      ],
      image: {
        ...OEM_MEDIA.backpackHero,
        alt: 'Rucksack-Produktionswerkstatt von Royalbudd mit fertigen Rucksäcken auf Prüftischen',
        badge: 'Rucksack-Produktionswerkstatt · China + Indonesien',
        fit: 'cover',
      },
    },
    stats: {
      eyebrow: 'KAPAZITÄT & MOQ AUF EINEN BLICK',
      title: 'Zwei Standorte, ein Produktionsstandard',
      intro:
        'Eine Rucksackfabrik in China für agile Entwicklung und Kleinserien, kombiniert mit einem Rucksackhersteller-Standort im Zolllager in Indonesien für skalierte Programme.',
      items: [
        { value: '200 Stk.', label: 'MOQ pro Modell · Kleinserienlinie Jiangmen' },
        { value: '500 Stk.', label: 'MOQ pro Modell · Serienfertigung im Zolllager Indonesien' },
        { value: '7–15', label: 'Werktage · physisches Muster nach Mustergebühr und Artwork-Freigabe' },
        { value: '30–55', label: 'Werktage · Serie nach PP-Freigabe und Anzahlung' },
        { value: '100.000+', label: 'Stk. Monatskapazität · Werk Zentraljava' },
        { value: '10.580 m²', label: 'PT Playworks Industry Indonesia · 390+ Mitarbeitende' },
      ],
    },
    categories: {
      eyebrow: 'RUCKSACKKATEGORIEN',
      title: 'Vier Rucksackprogramme, die wir jede Woche fertigen',
      intro:
        'Von strukturierten Business-Rucksäcken bis zu RPET-Rolltops wird jedes Programm im selben Musterraum entwickelt und an dieselbe Zolllagerlinie übergeben.',
      items: [
        {
          tag: 'Business',
          title: 'Business- & Laptop-Rucksäcke',
          description:
            'Als Business-Rucksackhersteller und Laptop-Rucksackhersteller fertigen wir strukturierte Business-Rucksäcke mit gepolsterten 15,6"- und 17"-Laptopfächern, Diebstahlschutzfächern und klaren Frontflächen für Logoanwendungen.',
          linkLabel: 'Business-Rucksäcke ansehen →',
          href: '/products/business-backpacks/',
        },
        {
          tag: 'Commuter',
          title: 'Commuter- & Alltags-Daypacks',
          description:
            'Als Commuter-Rucksackhersteller und Daypack-Hersteller entwickeln wir leichte Daypacks, Rolltops und Mehrkammer-Rucksäcke mit wasserabweisenden Oberstoffen, Organizer-Fächern und Trolley-Schlaufen.',
          linkLabel: 'Alltags- & Reiserucksäcke ansehen →',
          href: '/products/everyday-travel-backpacks/',
        },
        {
          tag: 'Reise',
          title: 'Reise- & Trolley-Rucksäcke',
          description:
            'Als Reiserucksack-Hersteller fertigen wir großvolumige Reiserucksäcke, Handgepäck-Trolleyrucksäcke und Reisetaschen mit verstärktem Boden, abschließbaren Reißverschlüssen und Trolley-Schlaufen.',
          linkLabel: 'Alltags- & Reiserucksäcke ansehen →',
          href: '/products/everyday-travel-backpacks/',
        },
        {
          tag: 'RPET',
          title: 'RPET-Rucksäcke aus Recyclingmaterial',
          description:
            'Als RPET-Rucksackhersteller produzieren wir Rolltops und Commuter-Rucksäcke aus RPET-Stoff von GRS-konformen Lieferanten; Recyclinganteil und Transaktionsnachweise werden bei der PP-Freigabe bestätigt.',
          linkLabel: 'RPET-Modelle ansehen →',
          href: '/products/everyday-travel-backpacks/',
        },
      ],
      note: 'Schul- und Studentenrucksäcke behandeln wir auf unserer eigenen Seite für Schulrucksack-Hersteller.',
      noteLinkLabel: 'Schulrucksack-Hersteller →',
      noteLinkHref: '/school-backpack-manufacturer/',
    },
    customization: {
      eyebrow: 'MATERIALIEN, BESCHLÄGE & BRANDING',
      title: 'Gefertigt nach Ihrer Stückliste',
      intro:
        'Jeder Oberstoff, jedes Futter, jeder Reißverschluss, jedes Logoverfahren und jede Verpackung wird auf einem virtuellen Proof und einem versiegelten Muster bestätigt, bevor Serienmaterial bestellt wird.',
      groups: [
        {
          title: 'Oberstoffe',
          description:
            'Wasserabweisendes Polyester, Nylon 210D / 420D / 600D / 1680D, Oxford, Canvas, veganes PU-Leder und RPET aus Recyclingmaterial von GRS-konformen Lieferanten.',
          options: ['Wasserabweisendes Polyester', 'Nylon 210D–1680D', 'Oxford & Canvas', 'RPET von GRS-konformen Lieferanten'],
        },
        {
          title: 'Futter & Polsterung',
          description:
            '210D-Polyester- oder RPET-Futter, EVA- und PE-Schaum, Mesh-Rückenpolster, gepolsterte Laptopfächer und Bodenplatten passend zur Belastung der Tasche.',
          options: ['210D-Polyesterfutter', 'RPET-Futter', 'EVA- / PE-Schaum', 'Gepolstertes Laptopfach'],
        },
        {
          title: 'Beschläge & Reißverschlüsse',
          description:
            'YKK- oder SBS-Reißverschlussketten, individuelle Zipper, Schnallen, D-Ringe, Karabiner, Magnetverschlüsse und Trolley-Schlaufen passend zu Zielpreis und Haltbarkeit.',
          options: ['YKK / SBS Reißverschlüsse', 'Individuelle Zipper', 'Schnallen & D-Ringe', 'Trolley-Schlaufe'],
        },
        {
          title: 'Logo & Branding',
          description:
            'Metallplakette, Siebdruck, Stickerei, Gummipatch, Webetikett, Transferdruck, Prägung und individueller Futterdruck, bestätigt auf einem virtuellen Proof vor dem Muster.',
          options: ['Metallplakette', 'Siebdruck / Transfer', 'Stickerei', 'Gummipatch / Webetikett'],
        },
        {
          title: 'Größe & Passform',
          description:
            'Individuelle Maße, Toleranz des Laptopfachs, Gurtengeometrie und Fächerlayout abgestimmt auf Ihr Gerät und Ihren Zielmarkt.',
          options: ['Individuelle Maße', '15,6"- / 17"-Laptopfach', 'Gurtengeometrie', 'Fächerlayout'],
        },
        {
          title: 'Verpackung',
          description:
            'Polybeutel, Hangtag, gewebtes Pflegeetikett, Geschenkbox, Verkaufskarton und Versandmarkierungen nach Ihren Anforderungen für Einzelhandel oder E-Commerce.',
          options: ['Polybeutel / Hangtag', 'Pflegeetikett', 'Geschenkbox', 'Verkaufskarton'],
        },
      ],
    },
    dualBase: {
      eyebrow: 'JIANGMEN VS. INDONESIEN',
      title: 'Wählen Sie den Standort passend zu Ihrem Auftrag',
      intro:
        'Beide Standorte arbeiten nach einem versiegelten Muster, einer Stückliste und einem Qualitätsstandard. Das Auftragsprofil entscheidet, wo produziert wird.',
      columns: ['Merkmal', 'Jiangmen, China', 'Zentraljava, Indonesien'],
      rows: [
        {
          dimension: 'Rolle',
          china: 'Eigene F&E, Design und hochwertige Kleinserienfertigung',
          indonesia: 'Skalierte OEM/ODM-Serienfertigung bei PT Playworks Industry Indonesia',
        },
        {
          dimension: 'MOQ',
          china: '200 Stk. pro Modell',
          indonesia: '500 Stk. pro Modell',
        },
        {
          dimension: 'Musterfertigung',
          china: 'Physische Muster in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe',
          indonesia: 'PP-Muster auf der Serienlinie aus Serienmaterialien',
        },
        {
          dimension: 'Serienzeit',
          china: 'Kleinserien werden auftragsbezogen bestätigt',
          indonesia: '30–55 Werktage nach PP-Freigabe und Anzahlung',
        },
        {
          dimension: 'Handelsstatus',
          china: 'Waren chinesischen Ursprungs zu Standard-MFN-Sätzen',
          indonesia: 'Lizenziertes Kawasan-Berikat-Zolllagerwerk; US-Section-301-befreite Produktion',
        },
        {
          dimension: 'Geeignet für',
          china: 'Pilotaufträge, Farbtests, Markteinführungen und individuelle Entwicklung',
          indonesia: 'Mengenprogramme für USA, EU und weltweiten Einzelhandel',
        },
      ],
      note: 'Ihr Zollbroker sollte HS-Einreihung und aktuelle Zollbehandlung für jeden Zielmarkt vor dem Versand bestätigen.',
    },
    qc: {
      eyebrow: 'VIERSTUFIGE QUALITÄTSKONTROLLE',
      title: 'IQC · IPQC · FQC · OQC',
      intro:
        'Die Qualität wird an vier Prüfpunkten vom Wareneingang bis zum verpackten Karton kontrolliert; die Nachweise sind mit dem versiegelten Muster verknüpft.',
      stages: [
        {
          code: 'IQC',
          title: 'Wareneingangsprüfung',
          description:
            'Stoffbreite, Gewicht, Farbe, Beschichtung, Reißverschlüsse und Beschläge werden vor dem Zuschnitt gegen freigegebene Muster geprüft.',
        },
        {
          code: 'IPQC',
          title: 'Prüfung im Prozess',
          description:
            'Zuschnittteile, Stichdichte, Nahtfestigkeit, Gurtenverankerung, Logoplatzierung und Beschlagsnietung werden an der Linie geprüft.',
        },
        {
          code: 'FQC',
          title: 'Endkontrolle der Fertigung',
          description:
            'Fertige Taschen werden auf Aussehen, Maße, Funktion, Etiketten und Verpackung vor der Schlussbemusterung geprüft.',
        },
        {
          code: 'OQC',
          title: 'Ausgangskontrolle',
          description:
            'Die AQL-2.5-Endkontrolle erfolgt an verpackten Kartons; Ergebnisse, Kartondaten und Referenzen versiegelter Muster werden archiviert.',
        },
      ],
    },
    products: {
      eyebrow: 'AKTIVE AUSSTELLUNGSMODELLE',
      title: 'Rucksackmodelle für individuelle Anpassung',
      intro:
        'Diese vier aktiven Modelle sind für OEM/ODM-Programme entwickelt und können in Material, Farbe, Logo, Futter und Verpackung angepasst werden.',
      linkLabel: 'Modelldetails ansehen →',
      items: [
        {
          sku: 'RB-BP-004',
          title: 'RB-BP-004 Commuter-Laptop-Rucksack mit mehreren Fächern',
          description:
            'Wasserabweisendes Polyester, erhabene 3D-Fronttasche mit Reißverschluss, zwei Seitentaschen und weit öffnendes Hauptfach. Fünf Farben und individuelle Größe.',
          image: OEM_MEDIA.products['RB-BP-004'].image,
          imageAlt: 'Schwarzer RB-BP-004 Commuter-Laptop-Rucksack mit mehreren Fächern auf weißem Hintergrund',
          width: OEM_MEDIA.products['RB-BP-004'].width,
          height: OEM_MEDIA.products['RB-BP-004'].height,
          href: '/products/p/waterproof-business-laptop-backpack-rb-bp-004/',
          tags: ['Business', 'Laptop'],
        },
        {
          sku: 'RB-BP-001',
          title: 'RB-BP-001 Wasserabweisender Business-Laptop-Rucksack',
          description:
            'Minimalistischer schwarzer Business-Rucksack mit Seitengriff, Trolley-Schlaufe und weit öffnendem Hauptfach mit mehreren Organizer-Fächern.',
          image: OEM_MEDIA.products['RB-BP-001'].image,
          imageAlt: 'Schwarzer RB-BP-001 wasserabweisender Business-Laptop-Rucksack auf weißem Hintergrund',
          width: OEM_MEDIA.products['RB-BP-001'].width,
          height: OEM_MEDIA.products['RB-BP-001'].height,
          href: '/products/p/waterproof-business-laptop-backpack-rb-bp-001/',
          tags: ['Business', 'Pendeln'],
        },
        {
          sku: 'RB-WM-001',
          title: 'RB-WM-001 Business-Laptop-Rucksack mit Klappe für Damen',
          description:
            'Glattes veganes PU-Leder, Metallverschluss an der Klappe und schmale Commuter-Silhouette in vier Farben, mit optionalem Futter-Upgrade.',
          image: OEM_MEDIA.products['RB-WM-001'].image,
          imageAlt: 'Brauner RB-WM-001 Business-Laptop-Rucksack mit Klappe aus veganem PU-Leder für Damen',
          width: OEM_MEDIA.products['RB-WM-001'].width,
          height: OEM_MEDIA.products['RB-WM-001'].height,
          href: '/products/p/womens-laptop-backpack-rb-wm-001/',
          tags: ['Business', 'Veganes PU'],
        },
        {
          sku: 'RB-RP-001',
          title: 'RB-RP-001 Großvolumiger Rolltop-Rucksack aus RPET',
          description:
            'Rolltop-Commuter-Rucksack aus RPET von GRS-konformen Lieferanten mit elastischem Kordelzug am Frontfach und vier Farbvarianten.',
          image: OEM_MEDIA.products['RB-RP-001'].image,
          imageAlt: 'Großvolumiger RB-RP-001 Rolltop-Rucksack aus RPET auf weißem Hintergrund',
          width: OEM_MEDIA.products['RB-RP-001'].width,
          height: OEM_MEDIA.products['RB-RP-001'].height,
          href: '/products/p/large-capacity-rpet-backpack-rb-rp-001/',
          tags: ['RPET', 'Pendeln'],
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ RUCKSACKFERTIGUNG',
      title: 'Fragen von Einkäufern vor der Auftragserteilung',
      items: [
        {
          question: 'Wie hoch ist Ihre MOQ als individueller Rucksackhersteller?',
          answer:
            'Jiangmen unterstützt 200 Stk. pro Modell für Kleinserien und Pilotaufträge. Die Serienfertigung in Indonesien beginnt bei 500 Stk. pro Modell nach PP-Muster-Freigabe, mit 30–55 Werktagen Produktionszeit.',
        },
        {
          question: 'Können Sie Private-Label-Rucksäcke nach unserem Tech Pack fertigen?',
          answer:
            'Ja. Wir arbeiten als OEM-Rucksackhersteller und Private-Label-Rucksackhersteller nach Ihrem Tech Pack, Artwork oder Referenzmuster. Der Musterraum in Jiangmen gibt 3D- und technische Kommentare innerhalb von 48 Stunden zurück und fertigt physische Muster in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe.',
        },
        {
          question: 'Welche Materialien und Logos können Sie individualisieren?',
          answer:
            'Oberstoffe umfassen wasserabweisendes Polyester, Nylon, Oxford, Canvas, veganes PU-Leder und RPET von GRS-konformen Lieferanten. Logoverfahren umfassen Metallplakette, Siebdruck, Stickerei, Gummipatch, Webetikett und Transferdruck; alle werden vor der Musterfertigung auf einem virtuellen Proof bestätigt.',
        },
        {
          question: 'Bieten Sie Kleinserien mit niedriger MOQ an?',
          answer:
            'Ja. Als Kleinserien-Rucksackhersteller unterstützen wir 200 Stk. pro Modell in Jiangmen für Pilot-, Farbtest- und Markteinführungsaufträge und skalieren anschließend auf 500+ Stk. pro Modell in unserem Zolllagerwerk in Zentraljava, Indonesien.',
        },
      ],
    },
  },

  schoolBackpackManufacturer: {
    seo: {
      title: 'Schulrucksack-Hersteller — Ergonomische OEM- & ODM-Taschen | Royalbudd',
      description:
        'Ergonomischer Schulrucksack-Hersteller und Schultaschenhersteller für individuelle Schulrucksäcke mit Logo für Grundschule, Mittelstufe, Oberstufe und Hochschule. Als Hersteller von Schulranzen und Kinderrucksäcken liefern wir an Hochschul- und Bildungsträger: 200 Stk. MOQ, Muster in 7–15 Werktagen, Serie in 30–55 Werktagen.',
      keywords:
        'Schulrucksack Hersteller, Schultaschenhersteller, Schulranzen Hersteller, ergonomischer Schulrucksack Hersteller, individuelle Schulrucksäcke mit Logo, Kinderrucksack Hersteller, Hochschulrucksack Lieferant, Schülerrucksack OEM, Schulrucksack Indonesien',
    },
    schema: {
      serviceName: 'Schul- & Studentenrucksack-Fertigung',
      serviceType: 'OEM/ODM-Fertigung von Schul-, Studenten- und Kinderrucksäcken',
      description:
        'Entwicklung und Fertigung ergonomischer Schulrucksäcke für Grundschule, Mittelstufe, Oberstufe und Hochschule – von der Musterfertigung in Jiangmen bis zur Serienfertigung im Zolllagerwerk in Indonesien.',
    },
    breadcrumb: { home: 'Startseite', current: 'Schulrucksack-Hersteller' },
    hero: {
      eyebrow: 'SCHUL- & STUDENTENRUCKSÄCKE · OEM/ODM',
      titleLead: 'Schulrucksack-Hersteller',
      titleAccent: 'Ergonomische OEM- & ODM-Taschen',
      intro: [
        'Royalbudd ist Schulrucksack-Hersteller und Schultaschenhersteller und entwickelt ergonomische Schulrucksäcke für Grundschule, Mittelstufe, Oberstufe und Hochschule. Als Hersteller von Schulranzen und Kinderrucksäcken unterstützen wir individuelle Schulrucksäcke mit Logo, Namensschild und altersgerechter Passform.',
        'Für Bildungsausschreibungen, Campus-Einzelhandel und Hochschulprogramme läuft die Musterfertigung in Jiangmen in 7–15 Werktagen und die Serienfertigung in unserem Kawasan-Berikat-Zolllagerwerk in Zentraljava, Indonesien.',
      ],
      primaryCta: 'Angebot anfragen →',
      secondaryCta: 'Muster anfragen',
      trust: [
        'amfori BSCI Note B (Unangekündigt)',
        'Kawasan Berikat Zolllager',
        'AQL 2.5 Endkontrolle',
        'F&E Jiangmen · Serie Indonesien',
      ],
      image: {
        ...OEM_MEDIA.schoolHero,
        alt: 'Rosa Mehrfach-Schulrucksack von Royalbudd vollständig auf hellem Grau präsentiert',
        badge: 'BP26001 · Studentenrucksack-Modell',
        fit: 'contain',
        bgClass: 'bg-[#f5f5f5]',
      },
    },
    season: {
      eyebrow: 'PLANUNG ZUM SCHULJAHRESBEGINN',
      title: 'MOQ & Produktionszeiten für Schulprogramme',
      intro:
        'Schulaufträge sind an einen festen Regalstart gebunden. Planen Sie Musterfertigung, Serie und Seefracht gemeinsam, damit das Lieferfenster gesichert ist.',
      items: [
        { value: '200 Stk.', label: 'MOQ pro Modell · Kleinserienlinie Jiangmen' },
        { value: '500 Stk.', label: 'MOQ pro Modell · Serienfertigung im Zolllager Indonesien' },
        { value: '7–15', label: 'Werktage · physisches Muster nach Mustergebühr und Artwork-Freigabe' },
        { value: '30–55', label: 'Werktage · Serie nach PP-Freigabe und Anzahlung' },
        { value: '90–120 Tage', label: 'Empfohlenes Planungsfenster vor dem Regalstart inklusive Muster, Produktion und Seefracht' },
      ],
      note:
        'Finale MOQ und Termine werden bei der PP-Freigabe gegen Modell, Farbanzahl und Artwork-Umfang bestätigt.',
    },
    ageMatrix: {
      eyebrow: 'MATRIX NACH SCHULALTER',
      title: 'Drei Schülergruppen, ein Entwicklungsprozess',
      intro:
        'Rahmengröße, Gurtengeometrie, Laptopfachmaße und Fächerlayout werden auf die Altersgruppe abgestimmt; Papierschnitt, Versiegelung und PP-Prozess bleiben gleich.',
      items: [
        {
          stage: 'Grundschule',
          title: 'Leicht & einfach zu tragen',
          description:
            'Kleinere Rahmen, einfache Verschlüsse, leicht zu reinigender Stoff und reflektierende Details für jüngere Schüler.',
          features: ['Leichtes Gewicht', 'Reflektierende Streifen', 'Leicht zu reinigender Stoff', 'Einfache Verschlüsse'],
        },
        {
          stage: 'Mittel- & Oberstufe',
          title: 'Laptopschutz & tägliches Volumen',
          description:
            'Gepolstertes 15,6"-Laptopfach, Organizer mit mehreren Fächern, verstärkter Boden und bequemes Rückenpanel für tägliche Schulmengen.',
          features: ['Gepolstertes 15,6"-Fach', 'Mehrfach-Organizer', 'Verstärkter Boden', 'Ergonomisches Rückenpanel'],
        },
        {
          stage: 'Hochschule & Campus',
          title: 'Commuter-Funktionen & größeres Volumen',
          description:
            '15,6"–17"-Laptoppassform, optionale USB-Durchführung, Trolley-Schlaufe und größeres Hauptfach für Campus und kurze Reisen.',
          features: ['15,6"–17"-Laptoppassform', 'Optionale USB-Durchführung', 'Trolley-Schlaufe', 'Großes Hauptfach'],
        },
      ],
      linkLabel: 'Schul- & Studentenrucksäcke ansehen →',
      linkHref: '/products/school-backpacks/',
    },
    features: {
      eyebrow: 'ERGONOMIE & HALTBARKEIT',
      title: 'Für tägliche Schulmengen gebaut',
      intro:
        'Jedes ergonomische Detail wird auf die Altersgruppe abgestimmt und am versiegelten Muster vor der Serienfertigung bestätigt.',
      items: [
        {
          title: 'S-förmige Schultergurte',
          description:
            'Kurvige Gurte folgen der Schulterkontur und verteilen die Last auf eine größere Auflagefläche; Verankerungspunkte sind mit Riegelstichen verstärkt.',
        },
        {
          title: '3D-Atmungsaktives Rückenpanel',
          description:
            'Air-Mesh-Kanäle und Schaumpolsterung halten den Rücken kühler; das Panel ist so geformt, dass es flach am Rücken der Schüler aufliegt.',
        },
        {
          title: 'Brustgurt & Lastkontrolle',
          description:
            'Ein verstellbarer Brustgurt stabilisiert die Tasche beim Gehen und Radfahren; Kompressionsgurte können zur Lastkontrolle ergänzt werden.',
        },
        {
          title: 'Reflektierende Sicherheitsdetails',
          description:
            'Reflektierende Streifen oder Paspeln können an Front, Seitenpanels und Schultergurten für Sichtbarkeit bei schwachem Licht platziert werden.',
        },
        {
          title: 'Abriebfester, verstärkter Boden',
          description:
            'Robuster Bodenstoff und verstärkte Ecken schützen die Tasche vor Verschleiß durch Tische, Boden und Gehweg.',
        },
        {
          title: 'Reißverschlusslebensdauer & Farbechtheit',
          description:
            'Reißverschlusszyklen, Zipperzugfestigkeit, Stichdichte und Farbechtheit des Stoffs werden vor der Serienfreigabe gegen das freigegebene Muster geprüft.',
        },
      ],
      note:
        'Material- und Fertigproduktprüfungen für Ihren Zielmarkt können über Drittlaboratorien organisiert werden; der Prüfumfang wird mit Ihrer Auftragsspezifikation bestätigt.',
    },
    branding: {
      eyebrow: 'SCHULWAPPEN & INDIVIDUALISIERUNG',
      title: 'Schulidentität bis ins Detail',
      intro:
        'Schulwappen, Hausfarben und Programm-Etiketten werden mit Verfahren umgesetzt, die zu Zielpreis und Pflegeanforderung des Stoffs passen.',
      groups: [
        {
          title: 'Schulwappen & Logo',
          description:
            'Stickerei, Webetikett, Gummi- oder Silikonpatch, Metallplakette und Siebdruck auf Frontpanel, Schultergurt oder Seitenlasche.',
          options: ['Stickerei', 'Webetikett', 'Gummi- oder Silikonpatch', 'Metallplakette'],
        },
        {
          title: 'Namensschild & Futter',
          description:
            'Gedrucktes Namensschild, Stundenplan-Organizer-Druck, individuelle Futterfarbe und RPET-Futter von GRS-konformen Lieferanten.',
          options: ['Namensschild', 'Stundenplan-Druck', 'Individuelle Futterfarbe', 'RPET-Futter von GRS-konformen Lieferanten'],
        },
        {
          title: 'Farben & Stoff',
          description:
            'Wasserabweisendes Polyester und Nylon in Schulfarben; die Farbabstimmung wird vor dem Muster an Stoffmustern bestätigt.',
          options: ['Wasserabweisendes Polyester', 'Nylon', 'Schulfarben-Abstimmung', 'Stoffmuster-Freigabe'],
        },
        {
          title: 'Reißverschlüsse, Zipper & Zubehör',
          description:
            'Individuelle Zipper, YKK- oder SBS-Reißverschlussketten, Schnallen, reflektierende Streifen und Schlösser passend zum Zielpreis.',
          options: ['Individuelle Zipper', 'YKK / SBS Reißverschlüsse', 'Reflektierende Streifen', 'Schnallen & Schlösser'],
        },
        {
          title: 'Verpackung & Hangtags',
          description:
            'Polybeutel, Hangtag, Größenaufkleber, Verkaufskarton und Versandmarkierungen für Schuletikett oder Ausschreibungslieferung.',
          options: ['Polybeutel', 'Hangtag & Größenaufkleber', 'Verkaufskarton', 'Versandmarkierungen'],
        },
      ],
    },
    process: {
      eyebrow: 'MUSTERUNG JIANGMEN · SERIE INDONESIEN',
      title: 'Vom Schulbriefing zur Auslieferung zum Schuljahresbeginn',
      intro:
        'Dasselbe versiegelte Muster steuert den Musterraum in Jiangmen und die Zolllagerlinie in Indonesien, damit ein Schulprogramm ohne Neuspezifikation skaliert.',
      steps: [
        {
          number: '01',
          title: 'Tech Pack & Altersbriefing',
          description:
            'Bestätigen Sie Altersgruppe, Zielmarkt, Laptopgröße, Stoff, Logo und Prüfumfang. Jiangmen gibt 3D- und technische Kommentare innerhalb von 48 Stunden zurück.',
        },
        {
          number: '02',
          title: 'Papierschnitt & Passformmuster',
          description:
            'Der Musterraum öffnet den Papierschnitt auf ≤ ±2 mm, prüft S-förmige Gurte, Rückenpanel und Laptopfachpassform und fertigt das physische Muster in 7–15 Werktagen nach Mustergebühr und Artwork-Freigabe.',
        },
        {
          number: '03',
          title: 'Versiegeltes Muster & Kleinserie',
          description:
            'Das freigegebene Muster wird dreifach versiegelt. Jiangmen unterstützt 200 Stk. pro Modell für Pilotaufträge, klassenstufenbezogene Farbvarianten und Ausschreibungsmuster.',
        },
        {
          number: '04',
          title: 'PP & Serie in Indonesien',
          description:
            'PT Playworks Industry Indonesia fertigt das PP-Muster auf der Zolllager-Serienlinie mit Serienmaterialien; nach schriftlicher Freigabe und Anzahlung laufen 500+ Stk. pro Modell in 30–55 Werktagen mit AQL-2.5-Endkontrolle.',
        },
        {
          number: '05',
          title: 'Verpackung & Versand',
          description:
            'Kartons werden nach Größe, Farbe und Schulprogramm markiert; Prüfprotokolle und Kartondaten werden für die Lieferplanung archiviert.',
        },
      ],
      links: [
        { label: 'Das vollständige 8-stufige OEM/ODM-SOP ansehen →', href: '/oem-odm/' },
        { label: 'Das Zolllagerwerk in Indonesien ansehen →', href: '/manufacturing/indonesia/' },
      ],
    },
    products: {
      eyebrow: 'AKTIVE SCHULMODELLE',
      title: 'Aktive Schülerrucksack-Modelle',
      intro:
        'Diese drei aktiven Modelle decken USB-Laden, Mehrfach-Fächer und Rolltop-Schulprogramme ab und können mit Schulwappen, Namensschildern und altersgerechter Passform angepasst werden.',
      linkLabel: 'Modelldetails ansehen →',
      items: [
        {
          sku: 'BP26001',
          title: 'BP26001 Mehrfach-Schulrucksack',
          description:
            'Wasserabweisendes Polyester, Mehrfach-Fächer-Layout, gepolsterter Tragekomfort und optionale reflektierende Details; eine flexible Basis für Schulprogramme.',
          image: OEM_MEDIA.products.BP26001.image,
          imageAlt: 'Rosa BP26001 Mehrfach-Schulrucksack auf weißem Hintergrund',
          width: OEM_MEDIA.products.BP26001.width,
          height: OEM_MEDIA.products.BP26001.height,
          href: '/products/p/minimalist-womens-multi-pocket/',
          tags: ['Mehrfach-Fächer', 'Schule'],
        },
        {
          sku: 'BP26004',
          title: 'BP26004 USB-Lade-Schulrucksack für Schüler',
          description:
            'Gepolstertes 15,6"-Laptopfach, USB-Ladedurchführung, Mehrfach-Organizer und optionale reflektierende Details.',
          image: OEM_MEDIA.products.BP26004.image,
          imageAlt: 'Grauer BP26004 USB-Lade-Schulrucksack für Schüler auf weißem Hintergrund',
          width: OEM_MEDIA.products.BP26004.width,
          height: OEM_MEDIA.products.BP26004.height,
          href: '/products/p/minimalist-unisex-usb/',
          tags: ['USB-Laden', 'Schüler'],
        },
        {
          sku: 'BP26006',
          title: 'BP26006 Minimalistischer Rolltop-Schulrucksack',
          description:
            'Wasserabweisende Rolltop-Silhouette mit Seitentaschen und klarer Frontfläche für Schulwappen oder Logo.',
          image: OEM_MEDIA.products.BP26006.image,
          imageAlt: 'Rosa BP26006 minimalistischer Rolltop-Schulrucksack auf weißem Hintergrund',
          width: OEM_MEDIA.products.BP26006.width,
          height: OEM_MEDIA.products.BP26006.height,
          href: '/products/p/minimalist-womens-roll-top/',
          tags: ['Rolltop', 'Minimalistisch'],
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ SCHULRUCKSÄCKE',
      title: 'Fragen von Schulseinkäufern & Handelsteams',
      items: [
        {
          question: 'Individualisieren Sie Schulrucksäcke mit unserem Logo und Schulwappen?',
          answer:
            'Ja. Als Schulrucksack-Hersteller applizieren wir Stickerei, Webetiketten, Gummi- oder Silikonpatches, Metallplaketten und Siebdruck auf Frontpanel, Seitenlasche oder Schultergurt. Das Schulwappen-Artwork wird vor der Musterfertigung auf einem virtuellen Proof freigegeben.',
        },
        {
          question: 'Welche Altersgruppen unterstützen Sie?',
          answer:
            'Wir entwickeln ergonomische Schulrucksäcke für Grundschule, Mittel- und Oberstufe sowie Hochschule. Als Schultaschenhersteller und Kinderrucksack-Hersteller passen wir Rahmengröße, Gurtengeometrie, Rückenpolsterung, Laptopfachmaße und Fächerlayout an die Altersgruppe an.',
        },
        {
          question: 'Wie hoch sind MOQ und Lieferzeiten zum Schuljahresbeginn?',
          answer:
            'Jiangmen unterstützt 200 Stk. pro Modell für Kleinserien und Pilotaufträge; die Serienfertigung in Indonesien beginnt bei 500 Stk. pro Modell. Muster dauern 7–15 Werktage nach Mustergebühr und Artwork-Freigabe, die Serie 30–55 Werktage nach PP-Freigabe und Anzahlung; planen Sie inklusive Versand 90–120 Tage vor dem Regalstart.',
        },
        {
          question: 'Unterstützen Sie Hochschulprogramme und individuelle Größen?',
          answer:
            'Ja. Als Hersteller von Schulranzen und Lieferant für Hochschulprogramme fertigen wir 15,6"- und 17"-Laptopfächer, optionale USB-Durchführungen, Trolley-Schlaufen und größere Hauptfächer; Größe und Logoplatzierung werden am versiegelten Muster bestätigt.',
        },
      ],
    },
  },
};

export default deContent;
