import type { OemOdmSiteContent } from './types';
import { OEM_MEDIA } from './media';

const frContent: OemOdmSiteContent = {
  oemOdm: {
    seo: {
      title: 'Fabricant OEM & ODM de sacs à dos — R&D en Chine & série en Indonésie | Royalbudd',
      description:
        'Royalbudd est fabricant OEM et ODM de sacs à dos avec un protocole de développement et de transfert en 8 étapes de Jiangmen, Chine, à PT Playworks Industry Indonesia. Échantillons physiques en 7–15 jours ouvrés, MOQ petite série de 200 pièces à Jiangmen et production en série de 500+ pièces en zone sous douane à Java central avec contrôle final AQL 2.5.',
      keywords:
        'fabricant OEM ODM sacs à dos, fabricant de sacs OEM, fabricant ODM sacs, sac à dos OEM Chine, usine de sacs Indonésie, atelier d’échantillonnage Jiangmen, protocole développement sac, échantillon scellé, échantillon PP, production sac Kawasan Berikat',
    },
    schema: {
      serviceName: 'Fabrication OEM & ODM de sacs à dos',
      serviceType: 'Fabrication OEM/ODM de sacs à dos et de sacs',
      description:
        'Développement et fabrication OEM/ODM complets de sacs à dos, de l’atelier d’échantillonnage de Jiangmen, Chine, à la production en série en zone sous douane de PT Playworks Industry Indonesia à Java central.',
    },
    breadcrumb: { home: 'Accueil', current: 'Fabrication OEM/ODM' },
    hero: {
      eyebrow: 'OEM/ODM · CHINE + INDONÉSIE',
      titleLead: 'Fabricant OEM & ODM de sacs à dos',
      titleAccent: 'R&D en Chine & production en Indonésie',
      intro: [
        'Royalbudd pilote un flux OEM/ODM unique de Jiangmen, Chine, à Java central, Indonésie : votre dossier technique est développé dans notre atelier d’échantillonnage de Jiangmen, scellé en triple exemplaire, puis remis à la ligne sous douane de PT Playworks Industry Indonesia pour la production en série.',
        'Les patrons papier sont tracés à ≤ ±2 mm, les sangles en S et les compartiments ordinateur 15,6" et 17" sont contrôlés en ajustement, et chaque modification est enregistrée avant la libération de la série.',
      ],
      primaryCta: 'Demander un devis →',
      secondaryCta: 'Demander un échantillon',
      trust: [
        'amfori BSCI Note B (Inopiné)',
        'Zone sous douane Kawasan Berikat',
        'Contrôle final AQL 2.5',
        'R&D Jiangmen · Série Indonésie',
      ],
      image: {
        ...OEM_MEDIA.oemHero,
        alt: 'Table de découpe automatique dans l’atelier d’échantillonnage Royalbudd à Jiangmen avec des bandes de patron papier au premier plan',
        badge: 'Atelier Jiangmen · Table de découpe automatique',
        fit: 'cover',
      },
    },
    glossary: {
      eyebrow: 'DÉFINITIONS',
      title: 'Sept termes de travail pour tout brief OEM/ODM',
      intro:
        'Une terminologie claire réduit les tours d’échantillons et aligne l’équipe acheteuse, l’atelier de Jiangmen et la ligne indonésienne sur une même spécification.',
      items: [
        {
          term: 'Dossier technique (Tech Pack)',
          definition:
            'Le dossier technique qui couvre dimensions, matières, construction, accessoires, placement du logo, emballage et exigences du marché cible. C’est le document de référence pour le patron papier, l’échantillon et le contrôle de série.',
        },
        {
          term: 'Patron papier',
          definition:
            'Le gabarit papier à taille réelle découpé pour chaque panneau du sac. L’atelier s’en sert pour vérifier proportions, valeurs de couture et positions des composants avant toute découpe de tissu.',
        },
        {
          term: 'Prototype',
          definition:
            'Le premier échantillon physique réalisé à partir du patron papier. Il valide la silhouette, la construction et la fonction, et sert de base aux commentaires d’ajustement et aux modifications.',
        },
        {
          term: 'Ajustement',
          definition:
            'L’examen des proportions, de la géométrie des sangles, de la tolérance du compartiment ordinateur et du confort au port. Les commentaires d’ajustement sont renvoyés par écrit et associés au tour d’échantillon.',
        },
        {
          term: 'Échantillon scellé',
          definition:
            'L’échantillon de référence approuvé, signé et daté par l’acheteur et l’usine. Les échantillons scellés sont conservés en triple pour que l’atelier, la ligne indonésienne et l’acheteur partagent une même référence physique.',
        },
        {
          term: 'Échantillon PP',
          definition:
            'L’échantillon de pré-production fabriqué sur la ligne de série avec les matières de série. La découpe de série ne commence qu’après signature de l’échantillon PP par l’acheteur.',
        },
        {
          term: 'Composants et accessoires',
          definition:
            'Fermetures éclair, tirettes, boucles, anneaux en D, sangle, doublure, mousse, étiquettes et emballage. Chaque élément est confirmé sur la nomenclature et sur l’échantillon scellé.',
        },
      ],
    },
    sop: {
      eyebrow: 'PROTOCOLE DÉVELOPPEMENT & TRANSFERT EN 8 ÉTAPES',
      title: 'Du dossier technique à la libération de série en huit étapes contrôlées',
      intro:
        'Les étapes 1–6 sont réalisées à Jiangmen, Chine. Les étapes 7–8 se déroulent chez PT Playworks Industry Indonesia à Java central selon le même échantillon scellé et la même spécification.',
      jiangmenLabel: 'Jiangmen, Chine · Étapes 1–6',
      indonesiaLabel: 'Java central, Indonésie · Étapes 7–8',
      steps: [
        {
          step: '01',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Développement',
          title: 'Validation du dessin technique et de la spécification',
          description:
            'Nous examinons votre dossier technique, vos images de référence ou croquis et confirmons dimensions, matières cibles, méthode de logo, emballage et marché cible. Les points ouverts sont clos avant le patronage pour que le patron papier soit découpé une seule fois, sans reprise ultérieure.',
        },
        {
          step: '02',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Patronage',
          title: 'Patron papier et contrôle de tolérance',
          description:
            'Le patronnier trace le patron papier à partir du dessin confirmé. La tolérance est tenue à ≤ ±2 mm sur les panneaux clés. Les sangles en S sont contrôlées pour la symétrie de courbe et les points d’ancrage ; les compartiments ordinateur 15,6" et 17" sont contrôlés en largeur intérieure, profondeur et dégagement d’angles avant découpe.',
        },
        {
          step: '03',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Matières',
          title: 'Approvisionnement et préparation des matières',
          description:
            'Tissu extérieur, doublure, mousse, sangle, fermetures éclair et accessoires sont approvisionnés selon la nomenclature approuvée. Les échantillons de matières sont comparés au dossier technique et préparés pour l’atelier ; les composants à long délai ou sur mesure sont signalés avant le lancement de l’échantillon.',
        },
        {
          step: '04',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Échantillonnage',
          title: 'Premier échantillon et outillage',
          description:
            'Le premier prototype physique est finalisé en 7–15 jours ouvrés après paiement des frais d’échantillon et validation du visuel. Lorsqu’un accessoire sur mesure ou un moule de logo est nécessaire, l’outillage prend 15–20 jours ouvrés ; le planning d’échantillon est aligné sur la date d’outillage.',
        },
        {
          step: '05',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Boucle de modifications',
          title: 'Boucle de modifications et revue d’ajustement',
          description:
            'Vous contrôlez l’échantillon par rapport au dossier technique et renvoyez une liste de commentaires consolidée. L’atelier ajuste patron, ajustement, géométrie des sangles, profondeur de poche, position du logo ou accessoires et réalise l’échantillon suivant. Chaque tour est numéroté et documenté.',
        },
        {
          step: '06',
          location: 'jiangmen',
          stageLabel: 'Jiangmen · Échantillon scellé',
          title: 'Échantillon scellé et soutien petite série',
          description:
            'L’échantillon approuvé est signé et scellé en triple : un jeu reste à Jiangmen, un jeu part en Indonésie, un jeu est remis à l’acheteur. Jiangmen prend aussi en charge les petites séries dès 200 pièces par modèle pour les lancements pilotes, les tests de coloris et les commandes de démarrage.',
        },
        {
          step: '07',
          location: 'indonesia',
          stageLabel: 'Indonésie · Échantillon PP',
          title: 'Échantillon PP sur la ligne sous douane',
          description:
            'PT Playworks Industry Indonesia réalise l’échantillon PP sur la ligne de série avec les matières de série, et non avec le stock de l’atelier. L’échantillon PP est comparé à l’échantillon scellé, à la spécification approuvée et au placement du logo, puis envoyé à l’acheteur pour validation écrite.',
        },
        {
          step: '08',
          location: 'indonesia',
          stageLabel: 'Indonésie · Série et contrôle final',
          title: 'Production en série, AQL 2.5 et archivage',
          description:
            'La production en série ne démarre qu’après validation du PP et versement de l’acompte. Le délai est de 30–55 jours ouvrés pour 500+ pièces par modèle. Le contrôle final suit AQL 2.5 ; les rapports de contrôle, les références d’échantillons scellés et les données carton sont archivés pour la traçabilité.',
        },
      ],
    },
    gallery: {
      eyebrow: 'ATELIER D’ÉCHANTILLONNAGE JIANGMEN',
      title: 'À l’intérieur de l’atelier d’échantillonnage de Jiangmen',
      intro:
        'Photographies réelles de notre site de Jiangmen : couture d’échantillons, assemblage de composants, patronage CAO et découpe automatique.',
      items: [
        {
          ...OEM_MEDIA.oemGallery[0],
          label: 'Couture d’échantillon',
          alt: 'Couturière de l’atelier d’échantillonnage cousant un panneau de sac bleu sur une machine industrielle à Jiangmen',
          caption: 'Fabrication à l’unité d’un échantillon sur machine à coudre industrielle',
        },
        {
          ...OEM_MEDIA.oemGallery[1],
          label: 'Assemblage de composants',
          alt: 'Gros plan d’une fermeture éclair et d’une finition de bord sur un prototype de sac dans l’atelier de Jiangmen',
          caption: 'Fermeture éclair, bord et finition contrôlés sur le prototype',
        },
        {
          ...OEM_MEDIA.oemGallery[2],
          label: 'Patronage CAO',
          alt: 'Patronnier travaillant sur le patron CAO d’un sac sur un poste informatique dans l’atelier de Jiangmen',
          caption: 'Développement numérique et gradation du patron au poste CAO',
        },
      ],
    },
    matrix: {
      eyebrow: 'MATRICE DES RESPONSABILITÉS',
      title: 'Qui pilote chaque étape',
      intro:
        'Une frontière de transfert claire maintient l’atelier de Jiangmen et la ligne indonésienne responsables d’une même spécification.',
      columns: ['Étape', 'Jiangmen, Chine', 'Java central, Indonésie', 'Acheteur'],
      rows: [
        {
          stage: 'Réception du dossier technique et spécification',
          jiangmen: 'Analyse dessins, nomenclature et marché cible ; renvoie les commentaires 3D et techniques sous 48 heures',
          indonesia: 'Reçoit la spécification approuvée après l’échantillon scellé',
          buyer: 'Fournit le dossier technique et les exigences du marché cible',
        },
        {
          stage: 'Patronage et atelier d’échantillonnage',
          jiangmen: 'Trace le patron papier à ≤ ±2 mm ; réalise le prototype en 7–15 jours ouvrés ; conduit la boucle de modifications',
          indonesia: '—',
          buyer: 'Renvoyez une liste consolidée de commentaires d’ajustement et de visuel',
        },
        {
          stage: 'Approvisionnement et échantillons de matières',
          jiangmen: 'Approvisionne tissu, doublure, accessoires et finitions selon la nomenclature ; prépare les échantillons',
          indonesia: 'Confirme la disponibilité des matières de série avec Jiangmen',
          buyer: 'Approuve les échantillons de matières',
        },
        {
          stage: 'Échantillon scellé',
          jiangmen: 'Conserve le jeu scellé 1 et le maître de l’atelier',
          indonesia: 'Conserve le jeu scellé 2 comme référence de ligne',
          buyer: 'Conserve le jeu scellé 3 et signe la validation',
        },
        {
          stage: 'Échantillon PP',
          jiangmen: 'Transfère la spécification et le standard matière',
          indonesia: 'Réalise l’échantillon PP sur la ligne de série avec les matières de série ; l’envoie pour validation',
          buyer: 'Signe l’échantillon PP avant la découpe de série',
        },
        {
          stage: 'Production en série',
          jiangmen: 'Coordonne les points acheteur et les documents d’export',
          indonesia: 'Produit 500+ pièces par modèle en 30–55 jours ouvrés après validation du PP et acompte',
          buyer: 'Confirme la commande, l’acompte et le planning d’expédition',
        },
        {
          stage: 'Contrôle final et archivage',
          jiangmen: 'Coordonne la documentation d’export et les points acheteur',
          indonesia: 'Effectue le contrôle final AQL 2.5 ; archive les rapports et données carton',
          buyer: 'Reçoit le rapport de contrôle et les documents d’expédition',
        },
      ],
    },
    exceptions: {
      eyebrow: 'GESTION DES ÉCARTS',
      title: 'Trois règles qui écartent un défaut de la ligne de série',
      intro:
        'Lorsqu’un échantillon ou une matière s’écarte du standard scellé, le processus s’arrête jusqu’à résolution écrite de l’écart.',
      items: [
        {
          number: '01',
          title: 'Écart de tolérance ou d’ajustement',
          description:
            'Si un panneau clé dépasse ≤ ±2 mm ou si une sangle en S ou le compartiment ordinateur n’ajuste pas l’appareil confirmé, la découpe s’arrête, le patron papier est corrigé et un nouvel échantillon est soumis avant validation.',
        },
        {
          number: '02',
          title: 'Substitution de matière ou de composant',
          description:
            'Si un lot de tissu extérieur, doublure, fermeture éclair ou accessoire diffère de l’échantillon approuvé, la ligne ne substitue pas en silence. L’acheteur reçoit l’échantillon alternatif et un nouvel échantillon PP est réalisé avant la libération de la série.',
        },
        {
          number: '03',
          title: 'Écart au contrôle final de série',
          description:
            'Si le contrôle final AQL 2.5 détecte un défaut, le lot est bloqué, trié et retouché ou remplacé. La cause est rattachée à l’opération concernée, l’action corrective est enregistrée et l’expédition n’est libérée qu’après nouveau contrôle.',
        },
      ],
    },
    attachments: {
      eyebrow: 'DOSSIER DE TRANSFERT',
      title: 'Cinq documents remis à chaque transfert',
      intro:
        'Chaque transfert entre Jiangmen et l’Indonésie, et entre Royalbudd et l’acheteur, comporte les mêmes cinq pièces.',
      items: [
        {
          number: '01',
          title: 'Échantillon scellé approuvé et fiche de mesures',
          description:
            'Référence physique signée, dimensions clés et relevé de tolérance conservés en triple.',
        },
        {
          number: '02',
          title: 'Dossier technique et nomenclature',
          description:
            'Spécification finale de construction, matières, accessoires, logo et emballage avec échantillons approuvés.',
        },
        {
          number: '03',
          title: 'Journal de commentaires et historique des modifications',
          description:
            'Commentaires numérotés, réponses de l’usine et tour d’échantillon au cours duquel chaque point a été clos.',
        },
        {
          number: '04',
          title: 'Validation de l’échantillon PP et planning de production',
          description:
            'Fiche d’échantillon PP signée, quantité de série, date de démarrage et planning de 30–55 jours ouvrés.',
        },
        {
          number: '05',
          title: 'Rapport de contrôle AQL 2.5 et données carton',
          description:
            'Résultat du contrôle final, relevé d’échantillonnage, dimensions carton, quantité et marques d’expédition.',
        },
      ],
    },
    endorsement: {
      eyebrow: 'DIRECTION DE PRODUCTION',
      quote:
        'Un échantillon scellé est une promesse. Si le patron papier, la courbe de sangle ou le compartiment ordinateur s’écarte de deux millimètres, la ligne de série répétera cette erreur des milliers de fois. Notre rôle est de la repérer à Jiangmen avant que la commande ne parte en Indonésie.',
      name: 'Han Yuquan',
      role: 'Directeur général · 28 ans dans la fabrication de sacs (Chine & Indonésie)',
      linkLabel: 'Voir le profil complet de Han Yuquan →',
      href: '/authors/han-yuquan/',
    },
    faq: {
      eyebrow: 'FAQ OEM/ODM',
      title: 'Questions acheteurs sur le développement et le transfert',
      items: [
        {
          question: 'Quelle est la différence entre OEM et ODM chez Royalbudd ?',
          answer:
            'L’OEM part de votre dossier technique, de vos exigences de marque et de la spécification approuvée ; l’ODM part d’un modèle Royalbudd existant adapté à votre logo, vos coloris, matières, doublure ou emballage. Les deux voies utilisent le même atelier de Jiangmen, le même échantillon scellé et le même transfert vers la production indonésienne.',
        },
        {
          question: 'Combien de temps prennent l’échantillonnage et la production en série ?',
          answer:
            'Les échantillons physiques prennent 7–15 jours ouvrés après paiement des frais d’échantillon et validation du visuel ; les accessoires sur mesure ou l’outillage de logo prennent 15–20 jours ouvrés. La production en série prend 30–55 jours ouvrés après validation de l’échantillon PP et versement de l’acompte, à partir de 500+ pièces par modèle.',
        },
        {
          question: 'Quel est le MOQ à Jiangmen et en Indonésie ?',
          answer:
            'Jiangmen prend en charge les petites séries dès 200 pièces par modèle pour les pilotes, les tests de coloris et les commandes de lancement. La production en série en Indonésie démarre à 500 pièces par modèle dans notre usine sous douane agréée Kawasan Berikat.',
        },
        {
          question: 'Comment contrôlez-vous la qualité entre deux pays ?',
          answer:
            'L’échantillon scellé est conservé en triple à Jiangmen, en Indonésie et chez l’acheteur. L’Indonésie réalise l’échantillon PP sur la ligne de série avec les matières de série, et le contrôle final suit AQL 2.5 avec archivage des preuves pour la traçabilité.',
        },
      ],
    },
  },

  backpackManufacturer: {
    seo: {
      title: 'Fabricant de sacs à dos personnalisés — R&D en Chine & usine en Indonésie | Royalbudd',
      description:
        'Fabricant de sacs à dos personnalisés et fabricant OEM de sacs à dos avec un flux de marque blanche entre une usine de sacs à dos en Chine et un site de fabrication en Indonésie. Séries courtes dès 200 pièces, échantillons en 7–15 jours ouvrés et programmes ordinateur portable, professionnel, navetteur, voyage, daypack et RPET avec tissu auprès de fournisseurs conformes GRS.',
      keywords:
        'fabricant de sacs à dos, fabricants de sacs à dos, fabricant de sacs à dos personnalisés, fabricant OEM de sacs à dos, fabricant de sacs à dos en marque blanche, usine de sacs à dos, fabricant de sacs à dos Chine, fabricant de sacs à dos Indonésie, fabricant de sacs à dos petite série, fabricant de sacs à dos pour ordinateur portable, fabricant de sacs à dos professionnels, fabricant de sacs à dos navetteur, fabricant de sacs à dos de voyage, fabricant de daypacks, fabricant de sacs à dos RPET',
    },
    schema: {
      serviceName: 'Fabrication de sacs à dos personnalisés',
      serviceType: 'Fabrication OEM/ODM de sacs à dos personnalisés',
      description:
        'Développement et fabrication de sacs à dos personnalisés pour marques, détaillants et distributeurs, de l’échantillonnage à Jiangmen, Chine, à la production en série en zone sous douane chez PT Playworks Industry Indonesia.',
    },
    breadcrumb: { home: 'Accueil', current: 'Fabricant de sacs à dos' },
    hero: {
      eyebrow: 'FABRICANT DE SACS À DOS PERSONNALISÉS · CHINE + INDONÉSIE',
      titleLead: 'Fabricant de sacs à dos personnalisés',
      titleAccent: 'R&D en Chine & usine en Indonésie',
      intro: [
        'Royalbudd est fabricant de sacs à dos personnalisés et fabricant OEM de sacs à dos pour les marques, détaillants et distributeurs qui recherchent un fabricant de sacs à dos en marque blanche fiable. En tant que fabricant de sacs à dos en Chine pour le développement et la petite série, nous relions l’atelier de notre usine de sacs à dos de Jiangmen à un site de fabrication de sacs à dos à Java central, en Indonésie.',
        'Notre offre couvre les programmes de sacs à dos pour ordinateur portable, les lignes professionnelles, les modèles navetteurs, les collections de voyage, les daypacks et les sacs à dos RPET avec tissu auprès de fournisseurs conformes GRS. Pour les marques qui comparent les fabricants de sacs à dos, un seul échantillon scellé gouverne les deux sites.',
      ],
      primaryCta: 'Demander un devis →',
      secondaryCta: 'Demander un échantillon',
      trust: [
        'amfori BSCI Note B (Inopiné)',
        'Zone sous douane Kawasan Berikat',
        'Contrôle final AQL 2.5',
        'R&D Jiangmen · Série Indonésie',
      ],
      image: {
        ...OEM_MEDIA.backpackHero,
        alt: 'Atelier de production de sacs à dos Royalbudd avec des sacs finis sur les tables de contrôle',
        badge: 'Atelier sacs à dos · Chine + Indonésie',
        fit: 'cover',
      },
    },
    stats: {
      eyebrow: 'CAPACITÉ & MOQ EN BREF',
      title: 'Deux sites, un seul standard de production',
      intro:
        'Une usine de sacs à dos en Chine pour le développement agile et les petites séries, associée à un site de fabrication en zone sous douane en Indonésie pour les programmes à volume.',
      items: [
        { value: '200 pièces', label: 'MOQ par modèle · ligne petite série de Jiangmen' },
        { value: '500 pièces', label: 'MOQ par modèle · production en série en zone sous douane en Indonésie' },
        { value: '7–15', label: 'Jours ouvrés · échantillon physique après frais et validation du visuel' },
        { value: '30–55', label: 'Jours ouvrés · série après validation du PP et acompte' },
        { value: '100 000+', label: 'pièces de capacité mensuelle · usine de Java central' },
        { value: '10 580 m²', label: 'PT Playworks Industry Indonesia · 390+ employés' },
      ],
    },
    categories: {
      eyebrow: 'CATÉGORIES DE SACS À DOS',
      title: 'Quatre programmes de sacs à dos fabriqués chaque semaine',
      intro:
        'Des sacs professionnels structurés aux roll-tops en RPET, chaque programme est développé dans le même atelier et transféré sur la même ligne sous douane.',
      items: [
        {
          tag: 'Professionnel',
          title: 'Sacs à dos professionnels et ordinateur portable',
          description:
            'En tant que fabricant de sacs à dos professionnels et fabricant de sacs à dos pour ordinateur portable, nous fabriquons des sacs structurés avec compartiments matelassés 15,6" et 17", poches anti-vol et panneaux frontaux propres pour l’application du logo.',
          linkLabel: 'Voir les sacs professionnels →',
          href: '/products/business-backpacks/',
        },
        {
          tag: 'Navetteur',
          title: 'Daypacks navetteur et quotidien',
          description:
            'En tant que fabricant de sacs à dos navetteur et fabricant de daypacks, nous développons des daypacks légers, des roll-tops et des sacs multi-compartiments avec tissus déperlants, poches organisatrices et sangles de trolley.',
          linkLabel: 'Voir les sacs quotidiens et de voyage →',
          href: '/products/everyday-travel-backpacks/',
        },
        {
          tag: 'Voyage',
          title: 'Sacs à dos de voyage et à roulettes',
          description:
            'En tant que fabricant de sacs à dos de voyage, nous fabriquons des sacs grande capacité, des sacs à dos cabine à roulettes et des duffels avec base renforcée, fermetures verrouillables et passants de trolley.',
          linkLabel: 'Voir les sacs quotidiens et de voyage →',
          href: '/products/everyday-travel-backpacks/',
        },
        {
          tag: 'RPET',
          title: 'Sacs à dos en RPET recyclé',
          description:
            'En tant que fabricant de sacs à dos RPET, nous produisons des roll-tops et des sacs navetteurs en tissu RPET recyclé auprès de fournisseurs conformes GRS ; le taux de recyclé et les justificatifs de transaction sont confirmés lors de la validation du PP.',
          linkLabel: 'Voir les modèles RPET →',
          href: '/products/everyday-travel-backpacks/',
        },
      ],
      note: 'Les programmes de sacs à dos scolaires et étudiants sont présentés sur notre page dédiée aux fabricants de sacs à dos scolaires.',
      noteLinkLabel: 'Fabricant de sacs à dos scolaires →',
      noteLinkHref: '/school-backpack-manufacturer/',
    },
    customization: {
      eyebrow: 'MATIÈRES, ACCESSOIRES & MARQUAGE',
      title: 'Fabriqué selon votre nomenclature',
      intro:
        'Chaque tissu, doublure, fermeture éclair, méthode de logo et détail d’emballage est confirmé sur une épreuve virtuelle et un échantillon scellé avant la commande des matières de série.',
      groups: [
        {
          title: 'Tissus extérieurs',
          description:
            'Polyester déperlant, nylon 210D / 420D / 600D / 1680D, Oxford, toile, similicuir végétalien et RPET recyclé auprès de fournisseurs conformes GRS.',
          options: ['Polyester déperlant', 'Nylon 210D–1680D', 'Oxford & toile', 'RPET auprès de fournisseurs conformes GRS'],
        },
        {
          title: 'Doublure et rembourrage',
          description:
            'Doublure polyester 210D ou RPET, mousses EVA et PE, panneaux dos en mesh, poches ordinateur matelassées et fonds renforcés adaptés à la charge du sac.',
          options: ['Doublure polyester 210D', 'Doublure RPET', 'Mousse EVA / PE', 'Poche ordinateur matelassée'],
        },
        {
          title: 'Accessoires et fermetures',
          description:
            'Chaînes de fermeture YKK ou SBS, tirettes personnalisées, boucles, anneaux en D, mousquetons, fermoirs magnétiques et sangles de trolley choisis selon le prix cible et la durabilité.',
          options: ['Fermetures YKK / SBS', 'Tirettes personnalisées', 'Boucles & anneaux en D', 'Sangle de trolley'],
        },
        {
          title: 'Logo et marquage',
          description:
            'Plaque métal, sérigraphie, broderie, patch caoutchouc, étiquette tissée, transfert thermique, gaufrage et impression de doublure personnalisée, confirmés sur épreuve virtuelle avant l’échantillon.',
          options: ['Plaque métal', 'Sérigraphie / transfert', 'Broderie', 'Patch caoutchouc / étiquette tissée'],
        },
        {
          title: 'Dimensions et ajustement',
          description:
            'Dimensions personnalisées, tolérance de la poche ordinateur, géométrie des sangles et organisation des compartiments adaptées à votre appareil et à votre marché cible.',
          options: ['Dimensions personnalisées', 'Ordinateur 15,6" / 17"', 'Géométrie des sangles', 'Organisation des compartiments'],
        },
        {
          title: 'Emballage',
          description:
            'Polybag, hangtag, étiquette d’entretien tissée, boîte cadeau, carton de vente et marques d’expédition préparés selon vos exigences de détail ou d’e-commerce.',
          options: ['Polybag / hangtag', 'Étiquette d’entretien', 'Boîte cadeau', 'Carton de vente'],
        },
      ],
    },
    dualBase: {
      eyebrow: 'JIANGMEN VS INDONÉSIE',
      title: 'Choisissez le site adapté à votre commande',
      intro:
        'Les deux sites travaillent selon un échantillon scellé, une nomenclature et un standard qualité uniques. Le profil de commande détermine le lieu de production.',
      columns: ['Critère', 'Jiangmen, Chine', 'Java central, Indonésie'],
      rows: [
        {
          dimension: 'Rôle',
          china: 'R&D d’origine, design et production de petites séries haut de gamme',
          indonesia: 'Production OEM/ODM en série à PT Playworks Industry Indonesia',
        },
        {
          dimension: 'MOQ',
          china: '200 pièces par modèle',
          indonesia: '500 pièces par modèle',
        },
        {
          dimension: 'Échantillonnage',
          china: 'Échantillons physiques en 7–15 jours ouvrés après frais et validation du visuel',
          indonesia: 'Échantillon PP réalisé sur la ligne de série avec les matières de série',
        },
        {
          dimension: 'Délai de série',
          china: 'Petites séries confirmées par commande',
          indonesia: '30–55 jours ouvrés après validation du PP et acompte',
        },
        {
          dimension: 'Statut douanier',
          china: 'Marchandises d’origine chinoise aux taux MFN standard',
          indonesia: 'Usine sous douane agréée Kawasan Berikat ; production exemptée de la Section 301 américaine',
        },
        {
          dimension: 'Idéal pour',
          china: 'Lancements pilotes, tests de coloris, commandes de démarrage et développement sur mesure',
          indonesia: 'Programmes à volume pour les États-Unis, l’UE et le détail mondial',
        },
      ],
      note: 'Votre commissionnaire en douane doit confirmer la classification SH et le traitement douanier en vigueur pour chaque marché de destination avant expédition.',
    },
    qc: {
      eyebrow: 'CONTRÔLE QUALITÉ À QUATRE NIVEAUX',
      title: 'IQC · IPQC · FQC · OQC',
      intro:
        'La qualité est contrôlée à quatre points, de la réception des matières aux cartons emballés, avec des enregistrements liés à l’échantillon scellé.',
      stages: [
        {
          code: 'IQC',
          title: 'Contrôle à réception des matières',
          description:
            'Largeur, poids, couleur, enduction du tissu, fermetures éclair et accessoires sont contrôlés par rapport aux échantillons approuvés avant découpe.',
        },
        {
          code: 'IPQC',
          title: 'Contrôle en cours de fabrication',
          description:
            'Panneaux découpés, densité de points, solidité des coutures, ancrage des sangles, placement du logo et rivetage des accessoires sont contrôlés sur la ligne.',
        },
        {
          code: 'FQC',
          title: 'Contrôle qualité final',
          description:
            'Les sacs finis sont contrôlés pour aspect, dimensions, fonction, étiquettes et emballage avant l’échantillonnage final.',
        },
        {
          code: 'OQC',
          title: 'Contrôle avant expédition',
          description:
            'Le contrôle final AQL 2.5 est effectué sur les cartons emballés ; résultats, données carton et références d’échantillons scellés sont archivés.',
        },
      ],
    },
    products: {
      eyebrow: 'MODÈLES ACTIFS À LA UNE',
      title: 'Sacs à dos prêts pour la personnalisation',
      intro:
        'Ces quatre modèles actifs sont développés pour des programmes OEM/ODM et peuvent être personnalisés en matière, couleur, logo, doublure et emballage.',
      linkLabel: 'Voir la fiche du modèle →',
      items: [
        {
          sku: 'RB-BP-004',
          title: 'RB-BP-004 Sac à dos ordinateur navetteur multi-compartiments',
          description:
            'Polyester déperlant, poche frontale 3D surélevée à fermeture éclair, deux poches latérales et compartiment principal à large ouverture. Cinq coloris et dimensions personnalisées.',
          image: OEM_MEDIA.products['RB-BP-004'].image,
          imageAlt: 'Sac à dos ordinateur navetteur noir RB-BP-004 multi-compartiments sur fond blanc',
          width: OEM_MEDIA.products['RB-BP-004'].width,
          height: OEM_MEDIA.products['RB-BP-004'].height,
          href: '/products/p/waterproof-business-laptop-backpack-rb-bp-004/',
          tags: ['Professionnel', 'Ordinateur'],
        },
        {
          sku: 'RB-BP-001',
          title: 'RB-BP-001 Sac à dos professionnel ordinateur déperlant',
          description:
            'Sac professionnel noir minimaliste avec poignée latérale, passant de trolley et compartiment principal à large ouverture avec plusieurs poches organisatrices.',
          image: OEM_MEDIA.products['RB-BP-001'].image,
          imageAlt: 'Sac à dos professionnel ordinateur noir RB-BP-001 déperlant sur fond blanc',
          width: OEM_MEDIA.products['RB-BP-001'].width,
          height: OEM_MEDIA.products['RB-BP-001'].height,
          href: '/products/p/waterproof-business-laptop-backpack-rb-bp-001/',
          tags: ['Professionnel', 'Navetteur'],
        },
        {
          sku: 'RB-WM-001',
          title: 'RB-WM-001 Sac à dos professionnel ordinateur à rabat pour femme',
          description:
            'Similicuir végétalien lisse, rabat à fermoir métallique et silhouette navetteur fine en quatre coloris, avec option de doublure supérieure.',
          image: OEM_MEDIA.products['RB-WM-001'].image,
          imageAlt: 'Sac à dos professionnel ordinateur à rabat RB-WM-001 en similicuir végétalien marron',
          width: OEM_MEDIA.products['RB-WM-001'].width,
          height: OEM_MEDIA.products['RB-WM-001'].height,
          href: '/products/p/womens-laptop-backpack-rb-wm-001/',
          tags: ['Professionnel', 'Similicuir végétalien'],
        },
        {
          sku: 'RB-RP-001',
          title: 'RB-RP-001 Sac à dos roll-top grande capacité en RPET',
          description:
            'Sac navetteur roll-top fabriqué avec du RPET auprès de fournisseurs conformes GRS, avec cordon élastique frontal et quatre coloris.',
          image: OEM_MEDIA.products['RB-RP-001'].image,
          imageAlt: 'Sac à dos roll-top grande capacité RB-RP-001 en RPET sur fond blanc',
          width: OEM_MEDIA.products['RB-RP-001'].width,
          height: OEM_MEDIA.products['RB-RP-001'].height,
          href: '/products/p/large-capacity-rpet-backpack-rb-rp-001/',
          tags: ['RPET', 'Navetteur'],
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ FABRICATION DE SACS À DOS',
      title: 'Questions des acheteurs avant commande',
      items: [
        {
          question: 'Quel est votre MOQ en tant que fabricant de sacs à dos personnalisés ?',
          answer:
            'Jiangmen prend en charge 200 pièces par modèle pour les petites séries et les commandes pilotes. La production en série en Indonésie démarre à 500 pièces par modèle après validation de l’échantillon PP, avec un délai de 30–55 jours ouvrés.',
        },
        {
          question: 'Pouvez-vous fabriquer des sacs à dos en marque blanche à partir de notre dossier technique ?',
          answer:
            'Oui. Nous travaillons comme fabricant OEM de sacs à dos et fabricant de sacs à dos en marque blanche à partir de votre dossier technique, de votre visuel ou d’un échantillon de référence. L’atelier de Jiangmen renvoie les commentaires 3D et techniques sous 48 heures et réalise les échantillons physiques en 7–15 jours ouvrés après paiement des frais et validation du visuel.',
        },
        {
          question: 'Quelles matières et quels logos pouvez-vous personnaliser ?',
          answer:
            'Les tissus extérieurs comprennent polyester déperlant, nylon, Oxford, toile, similicuir végétalien et RPET auprès de fournisseurs conformes GRS. Les méthodes de logo comprennent plaque métal, sérigraphie, broderie, patch caoutchouc, étiquette tissée et transfert thermique ; toutes sont confirmées sur une épreuve virtuelle avant l’échantillon.',
        },
        {
          question: 'Proposez-vous des petites séries à MOQ réduit ?',
          answer:
            'Oui. En tant que fabricant de sacs à dos petite série, nous prenons en charge 200 pièces par modèle à Jiangmen pour les commandes pilotes, tests de coloris et lancements, puis nous passons à 500+ pièces par modèle dans notre usine sous douane de Java central, en Indonésie.',
        },
      ],
    },
  },

  schoolBackpackManufacturer: {
    seo: {
      title: 'Fabricant de sacs à dos scolaires — Sacs ergonomiques OEM & ODM | Royalbudd',
      description:
        'Fabricant de sacs à dos scolaires ergonomiques et fabricant de cartables proposant des sacs à dos personnalisés avec logo pour l’école primaire, le collège, le lycée et l’université. En tant que fabricant de sacs d’école et fabricant de sacs à dos pour enfants, nous répondons aux besoins des fournisseurs de sacs à dos pour étudiants : MOQ 200 pièces, échantillons en 7–15 jours ouvrés, série en 30–55 jours ouvrés.',
      keywords:
        'fabricant de sacs à dos scolaires, fabricant de cartables, fabricant de sacs d’école, fabricant de sacs à dos ergonomiques, sacs à dos personnalisés avec logo, fabricant de sacs à dos pour enfants, fournisseur de sacs à dos pour étudiants, sac à dos scolaire OEM, sac à dos scolaire Indonésie',
    },
    schema: {
      serviceName: 'Fabrication de sacs à dos scolaires et étudiants',
      serviceType: 'Fabrication OEM/ODM de sacs à dos scolaires, étudiants et enfants',
      description:
        'Développement et fabrication de sacs à dos scolaires ergonomiques pour l’école primaire, le collège, le lycée et l’université, de l’échantillonnage à Jiangmen à la production en série sous douane en Indonésie.',
    },
    breadcrumb: { home: 'Accueil', current: 'Fabricant de sacs à dos scolaires' },
    hero: {
      eyebrow: 'SACS À DOS SCOLAIRES & ÉTUDIANTS · OEM/ODM',
      titleLead: 'Fabricant de sacs à dos scolaires',
      titleAccent: 'Sacs ergonomiques OEM & ODM',
      intro: [
        'Royalbudd est fabricant de sacs à dos scolaires et fabricant de cartables qui développe des sacs à dos ergonomiques pour l’école primaire, le collège, le lycée et l’université. En tant que fabricant de sacs d’école et fabricant de sacs à dos pour enfants, nous proposons des sacs à dos personnalisés avec logo, étiquettes nominatives et ajustement adapté à l’âge.',
        'Pour les appels d’offres éducatifs, le détail campus et les programmes de fournisseurs de sacs à dos pour étudiants, l’échantillonnage se fait à Jiangmen en 7–15 jours ouvrés et la production en série dans notre usine sous douane Kawasan Berikat à Java central, en Indonésie.',
      ],
      primaryCta: 'Demander un devis →',
      secondaryCta: 'Demander un échantillon',
      trust: [
        'amfori BSCI Note B (Inopiné)',
        'Zone sous douane Kawasan Berikat',
        'Contrôle final AQL 2.5',
        'R&D Jiangmen · Série Indonésie',
      ],
      image: {
        ...OEM_MEDIA.schoolHero,
        alt: 'Sac à dos scolaire rose multi-poches Royalbudd présenté en entier sur fond gris clair',
        badge: 'BP26001 · Modèle de sac à dos étudiant',
        fit: 'contain',
        bgClass: 'bg-[#f5f5f5]',
      },
    },
    season: {
      eyebrow: 'PLANIFICATION DE LA RENTRÉE',
      title: 'MOQ et délais de production pour les programmes scolaires',
      intro:
        'Les commandes de rentrée sont liées à une date de mise en rayon fixe. Planifiez ensemble l’échantillonnage, la série et le fret maritime pour sécuriser la fenêtre de livraison.',
      items: [
        { value: '200 pièces', label: 'MOQ par modèle · ligne petite série de Jiangmen' },
        { value: '500 pièces', label: 'MOQ par modèle · production en série en zone sous douane en Indonésie' },
        { value: '7–15', label: 'Jours ouvrés · échantillon physique après frais et validation du visuel' },
        { value: '30–55', label: 'Jours ouvrés · série après validation du PP et acompte' },
        { value: '90–120 jours', label: 'Fenêtre de planification recommandée avant la mise en rayon, incluant échantillonnage, production et fret maritime' },
      ],
      note:
        'Le MOQ et le planning finaux sont confirmés selon votre modèle, le nombre de coloris et le périmètre du visuel lors de la validation du PP.',
    },
    ageMatrix: {
      eyebrow: 'MATRICE PAR ÂGE SCOLAIRE',
      title: 'Trois segments d’élèves, un seul flux de développement',
      intro:
        'La taille du cadre, la géométrie des sangles, les dimensions de la poche ordinateur et l’organisation des compartiments sont adaptées à l’âge de l’élève, tandis que le patronage, le scellé et le processus PP restent identiques.',
      items: [
        {
          stage: 'École primaire',
          title: 'Léger et facile à porter',
          description:
            'Cadres plus petits, fermetures simples, tissu facile à nettoyer et détails réfléchissants pour les jeunes élèves.',
          features: ['Corps léger', 'Bandes réfléchissantes', 'Tissu facile à nettoyer', 'Fermetures simples'],
        },
        {
          stage: 'Collège & lycée',
          title: 'Protection de l’ordinateur et capacité quotidienne',
          description:
            'Poche ordinateur matelassée 15,6", organisateur multi-compartiments, fond renforcé et panneau dorsal confortable pour les charges scolaires quotidiennes.',
          features: ['Poche matelassée 15,6"', 'Organisateur multi-compartiments', 'Fond renforcé', 'Panneau dorsal ergonomique'],
        },
        {
          stage: 'Université & campus',
          title: 'Fonctions navetteur et charges plus importantes',
          description:
            'Ajustement ordinateur 15,6"–17", option de passage USB, sangle de trolley et compartiment principal plus grand pour le campus et les courts trajets.',
          features: ['Ordinateur 15,6"–17"', 'Option passage USB', 'Sangle de trolley', 'Grand compartiment principal'],
        },
      ],
      linkLabel: 'Voir les sacs à dos scolaires et étudiants →',
      linkHref: '/products/school-backpacks/',
    },
    features: {
      eyebrow: 'ERGONOMIE & DURABILITÉ',
      title: 'Conçu pour les charges scolaires quotidiennes',
      intro:
        'Chaque détail ergonomique est adapté à l’âge de l’élève et confirmé sur l’échantillon scellé avant la production en série.',
      items: [
        {
          title: 'Sangles en S',
          description:
            'Les sangles courbes suivent le contour de l’épaule et répartissent la charge sur une zone de contact plus large ; les points d’ancrage sont renforcés par points d’arrêt.',
        },
        {
          title: 'Panneau dorsal respirant 3D',
          description:
            'Canaux en mesh aéré et mousse maintenant le dos plus frais ; le panneau est profilé pour plaquer contre le dos de l’élève.',
        },
        {
          title: 'Sangle pectorale et contrôle de charge',
          description:
            'Une sangle pectorale réglable stabilise le sac à la marche et à vélo ; des sangles de compression peuvent être ajoutées pour maîtriser la charge.',
        },
        {
          title: 'Éléments de sécurité réfléchissants',
          description:
            'Bandes ou passepoils réfléchissants peuvent être placés sur le devant, les panneaux latéraux et les sangles pour la visibilité par faible luminosité.',
        },
        {
          title: 'Fond renforcé résistant à l’abrasion',
          description:
            'Tissu de fond robuste et coins renforcés protègent le sac de l’usure au bureau, au sol et sur le trottoir.',
        },
        {
          title: 'Durabilité des fermetures et solidité des couleurs',
          description:
            'Cycles de fermeture, résistance des tirettes, densité de points et solidité des couleurs du tissu sont contrôlés par rapport à l’échantillon approuvé avant la libération de la série.',
        },
      ],
      note:
        'Les essais matières et produits finis pour votre marché cible peuvent être organisés auprès de laboratoires tiers ; le périmètre d’essai est confirmé avec la spécification de votre commande.',
    },
    branding: {
      eyebrow: 'ÉCUSSON SCOLAIRE & PERSONNALISATION',
      title: 'L’identité de l’établissement dans chaque détail',
      intro:
        'Écussons, couleurs de l’établissement et étiquettes de programme sont appliqués avec des méthodes adaptées au prix cible et aux exigences d’entretien du tissu.',
      groups: [
        {
          title: 'Écusson scolaire et logo',
          description:
            'Broderie, écusson tissé, patch caoutchouc ou silicone, plaque métal et sérigraphie sur le panneau frontal, la sangle ou la patte latérale.',
          options: ['Broderie', 'Écusson tissé', 'Patch caoutchouc ou silicone', 'Plaque métal'],
        },
        {
          title: 'Étiquette nominative et doublure',
          description:
            'Panneau nominatif imprimé, impression organisation par matières, couleur de doublure personnalisée et doublure RPET auprès de fournisseurs conformes GRS.',
          options: ['Étiquette nominative', 'Impression organisation par matières', 'Couleur de doublure personnalisée', 'Doublure RPET auprès de fournisseurs conformes GRS'],
        },
        {
          title: 'Couleurs et tissu',
          description:
            'Polyester et nylon déperlants dans les couleurs de l’établissement ; l’accord de teinte est confirmé sur échantillons de tissu avant l’échantillon.',
          options: ['Polyester déperlant', 'Nylon', 'Accord de teinte scolaire', 'Validation échantillon de tissu'],
        },
        {
          title: 'Fermetures, tirettes et accessoires',
          description:
            'Tirettes personnalisées, chaînes YKK ou SBS, boucles, bandes réfléchissantes et cadenas choisis selon le prix cible.',
          options: ['Tirettes personnalisées', 'Fermetures YKK / SBS', 'Bandes réfléchissantes', 'Boucles & cadenas'],
        },
        {
          title: 'Emballage et hangtags',
          description:
            'Polybag, hangtag, autocollant de taille, carton de vente et marques d’expédition pour le détail scolaire ou les appels d’offres.',
          options: ['Polybag', 'Hangtag & autocollant de taille', 'Carton de vente', 'Marques d’expédition'],
        },
      ],
    },
    process: {
      eyebrow: 'ÉCHANTILLONNAGE JIANGMEN · SÉRIE INDONÉSIE',
      title: 'Du brief scolaire à la livraison de rentrée',
      intro:
        'Le même échantillon scellé pilote l’atelier de Jiangmen et la ligne sous douane indonésienne, afin qu’un programme scolaire évolue sans nouvelle spécification.',
      steps: [
        {
          number: '01',
          title: 'Dossier technique et brief par âge',
          description:
            'Confirmez l’âge des élèves, le marché cible, la taille d’ordinateur, le tissu, le logo et le périmètre de conformité. Jiangmen renvoie les commentaires 3D et techniques sous 48 heures.',
        },
        {
          number: '02',
          title: 'Patron papier et échantillon d’ajustement',
          description:
            'L’atelier trace le patron papier à ≤ ±2 mm, contrôle les sangles en S, le panneau dorsal et l’ajustement de la poche ordinateur, et réalise l’échantillon physique en 7–15 jours ouvrés après frais et validation du visuel.',
        },
        {
          number: '03',
          title: 'Échantillon scellé et petite série',
          description:
            'L’échantillon approuvé est scellé en triple. Jiangmen prend en charge 200 pièces par modèle pour les pilotes, les assortiments de couleurs par niveau et les échantillons d’appel d’offres.',
        },
        {
          number: '04',
          title: 'PP et série en Indonésie',
          description:
            'PT Playworks Industry Indonesia réalise l’échantillon PP sur la ligne sous douane avec les matières de série ; après validation écrite et acompte, 500+ pièces par modèle sont produites en 30–55 jours ouvrés avec contrôle final AQL 2.5.',
        },
        {
          number: '05',
          title: 'Emballage et expédition',
          description:
            'Les cartons sont marqués par taille, couleur et programme scolaire ; les rapports de contrôle et données carton sont archivés pour le planning de livraison.',
        },
      ],
      links: [
        { label: 'Voir le protocole OEM/ODM complet en 8 étapes →', href: '/oem-odm/' },
        { label: 'Découvrir l’usine sous douane en Indonésie →', href: '/manufacturing/indonesia/' },
      ],
    },
    products: {
      eyebrow: 'MODÈLES SCOLAIRES ACTIFS',
      title: 'Modèles de sacs à dos étudiants actifs',
      intro:
        'Ces trois modèles actifs couvrent les programmes USB, multi-poches et roll-top, et peuvent être personnalisés avec écusson, étiquette nominative et ajustement adapté à l’âge.',
      linkLabel: 'Voir la fiche du modèle →',
      items: [
        {
          sku: 'BP26001',
          title: 'BP26001 Sac à dos scolaire multi-poches',
          description:
            'Polyester déperlant, organisation multi-poches, portage matelassé et détails réfléchissants en option ; une base flexible pour les programmes scolaires.',
          image: OEM_MEDIA.products.BP26001.image,
          imageAlt: 'Sac à dos scolaire rose multi-poches BP26001 sur fond blanc',
          width: OEM_MEDIA.products.BP26001.width,
          height: OEM_MEDIA.products.BP26001.height,
          href: '/products/p/minimalist-womens-multi-pocket/',
          tags: ['Multi-poches', 'Scolaire'],
        },
        {
          sku: 'BP26004',
          title: 'BP26004 Sac à dos scolaire USB pour étudiant',
          description:
            'Poche ordinateur matelassée 15,6", passage de charge USB, organisateur multi-compartiments et détails réfléchissants en option.',
          image: OEM_MEDIA.products.BP26004.image,
          imageAlt: 'Sac à dos scolaire USB gris BP26004 pour étudiant sur fond blanc',
          width: OEM_MEDIA.products.BP26004.width,
          height: OEM_MEDIA.products.BP26004.height,
          href: '/products/p/minimalist-unisex-usb/',
          tags: ['Charge USB', 'Étudiant'],
        },
        {
          sku: 'BP26006',
          title: 'BP26006 Sac à dos scolaire roll-top minimaliste',
          description:
            'Silhouette roll-top déperlante avec poches latérales et panneau frontal propre pour un écusson scolaire ou un logo.',
          image: OEM_MEDIA.products.BP26006.image,
          imageAlt: 'Sac à dos scolaire roll-top minimaliste rose BP26006 sur fond blanc',
          width: OEM_MEDIA.products.BP26006.width,
          height: OEM_MEDIA.products.BP26006.height,
          href: '/products/p/minimalist-womens-roll-top/',
          tags: ['Roll-top', 'Minimaliste'],
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ SACS À DOS SCOLAIRES',
      title: 'Questions des acheteurs scolaires et des équipes de détail',
      items: [
        {
          question: 'Personnalisez-vous les sacs à dos scolaires avec notre logo et notre écusson ?',
          answer:
            'Oui. En tant que fabricant de sacs à dos scolaires, nous appliquons broderie, écussons tissés, patches caoutchouc ou silicone, plaques métal et sérigraphie sur le panneau frontal, la patte latérale ou la sangle. Le visuel de l’écusson est validé sur une épreuve virtuelle avant l’échantillonnage.',
        },
        {
          question: 'Quels âges d’élèves prenez-vous en charge ?',
          answer:
            'Nous développons des sacs à dos scolaires ergonomiques pour l’école primaire, le collège, le lycée et l’université. En tant que fabricant de cartables et fabricant de sacs à dos pour enfants, nous adaptons la taille du cadre, la géométrie des sangles, le rembourrage dorsal, les dimensions de la poche ordinateur et l’organisation des compartiments à l’âge.',
        },
        {
          question: 'Quels sont le MOQ et les délais pour la rentrée ?',
          answer:
            'Jiangmen prend en charge 200 pièces par modèle pour les petites séries et les commandes pilotes ; la production en série en Indonésie démarre à 500 pièces par modèle. Les échantillons prennent 7–15 jours ouvrés après frais et validation du visuel, et la série 30–55 jours ouvrés après validation du PP et acompte ; planifiez 90–120 jours avant la mise en rayon, transport inclus.',
        },
        {
          question: 'Prenez-vous en charge les programmes universitaires et les dimensions personnalisées ?',
          answer:
            'Oui. En tant que fabricant de sacs d’école et fournisseur de sacs à dos pour étudiants, nous fabriquons des poches ordinateur 15,6" et 17", des options de passage USB, des sangles de trolley et des compartiments principaux plus grands ; la taille et le placement du logo sont confirmés sur l’échantillon scellé.',
        },
      ],
    },
  },
};

export default frContent;
