import type { FrenchProductOverlay } from '../../../types';

// Sacs à dos professionnels : 15 fiches produits françaises
export const businessProductOverlays: Record<string, FrenchProductOverlay> = {
  ATSB26002: {
    sku: 'ATSB26002',
    slug: 'fashion-womens-backpack',
    title: 'ATSB26002 Sac à dos à rabat antivol pour femme tendance — Polyester avec garnitures en PU',
    cardTitle: 'Sac à dos à rabat antivol pour femme tendance — Polyester avec garnitures en PU',
    metaTitle: 'ATSB26002 Sac à dos à rabat antivol pour femme | Royalbudd',
    metaDescription:
      'ATSB26002 Sac à dos antivol pour femme en polyester avec garnitures en PU, rabat magnétique, quincaillerie dorée et bandoulière amovible. Échantillons en 7–15 jours ouvrés ; FOB 9,80–14,20 USD.',
    metaKeywords:
      'sac à dos antivol femme OEM, sac à dos en polyester avec garnitures en PU, sac à dos à rabat à fermeture magnétique en marque blanche, sac bandoulière à sangle amovible, fournisseur de sacs à dos à quincaillerie dorée',
    b2bDescription:
      'Un sac à dos antivol pour femme tendance qui associe une structure en polyester à des accents en similicuir PU, des boucles et anneaux en D dorés, un rabat avant à bouton-pression magnétique et une bandoulière amovible. Le porte-clés pompon amovible en fausse fourrure blanche et perles offre aux acheteurs en marque blanche une pièce prête à la vente pour les collections saisonnières.',
    bodyParagraphs: [
      'ATSB26002 s’adresse aux gammes mode et accessoires à la recherche d’un sac à dos compact à la ligne de rabat affirmée. Le rabat avant se ferme par un bouton-pression magnétique ; les boucles et anneaux en D dorés apportent une touche d’accent, tandis qu’une bandoulière amovible permet de passer du sac à dos au sac porté à l’épaule.',
      'Le pompon ornemental en fausse fourrure blanche et perles est amovible et peut être remplacé par votre propre marque, une autre couleur ou une version sans ornement. L’association matières polyester et PU, la finition de la quincaillerie et la doublure sont confirmées avec les échantillons de tissu lors de l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 9.8,
      max: 14.2,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard à 200–1 000 pièces ; l’offre finale dépend de la part de PU, du détail de l’ornement, de la finition de la quincaillerie et de l’emballage.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Lancements mode saisonniers nécessitant une itération rapide sur les pompons, la quincaillerie dorée et l’alignement du rabat en petites séries de 200 pièces.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux programmes mode de plus petite taille et à cadence rapide.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Broderie, plaque métallique ou transfert thermique sur le rabat avant ou la garniture en PU, positionnés autour du bouton-pression magnétique afin que le rabat reste bien plat.',
        options: ['Broderie', 'Plaque métallique', 'Transfert thermique'],
      },
      {
        title: 'Porte-clés pompon',
        description:
          'Le porte-clés pompon en fausse fourrure blanche et perles est amovible ; vous pouvez le remplacer par votre propre marque ou une autre couleur, ou le supprimer pour un SKU saisonnier plus épuré.',
        options: ['Fausse fourrure blanche et perles', 'Marque personnalisée', 'Sans ornement'],
      },
      {
        title: 'Garnitures en PU et jeu de couleurs',
        description:
          'Les couleurs de la structure et des accents se combinent à partir de notre bibliothèque d’échantillons PU en un jeu bicolore ou tricolore adapté à votre palette saisonnière.',
        options: ['Couleur d’accent PU', 'Couleur de structure', 'Jeu de couleurs en blocs'],
      },
      {
        title: 'Quincaillerie dorée et rabat',
        description:
          'Les boucles métalliques et anneaux en D dorés sont de série ; le profil des boucles, la force de la fermeture magnétique ou la fixation de la sangle amovible sont personnalisables.',
        options: ['Finition dorée', 'Style de boucle', 'Fermeture magnétique'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'Le tracé du rabat, la fixation de l’ornement et l’emplacement de la broderie sont validés sur une maquette 3D avant la découpe d’un échantillon physique à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'ATSB26002' },
      {
        label: 'Matière extérieure',
        value:
          'Structure en polyester avec accents en similicuir PU ; composition exacte des matières confirmée avec le PPS',
      },
      { label: 'Doublure', value: 'Polyester' },
      {
        label: 'Dimensions',
        value:
          'Dimensions finales confirmées sur l’échantillon PPS',
      },
      {
        label: 'Fermeture et mode de port',
        value: 'Rabat avant à bouton-pression magnétique ; bretelles réglables et bandoulière amovible',
      },
      { label: 'Quincaillerie', value: 'Boucles métalliques et anneaux en D dorés' },
      { label: 'Détail décoratif', value: 'Porte-clés pompon en fausse fourrure blanche et perles (amovible)' },
      { label: 'Sécurité', value: 'Construction antivol selon spécification' },
      {
        label: 'Fermetures éclair et poids',
        value:
          'Marque de fermeture éclair et poids confirmés sur l’échantillon PPS ; options YKK/SBS proposées sur demande',
      },
      {
        label: 'Couleurs',
        value:
          'Noir et beige selon les échantillons actuels ; coloris spéciaux disponibles',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux sur les accents PU et la doublure lors du PPS ; doublure en RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 pièces ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage. Les estimations peuvent être fournies sur demande avec le devis.',
    },
    compliance: [
      'Tests matériaux sur les accents PU et la doublure lors du PPS',
      'Doublure en RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'De quelle matière est constitué l’ATSB26002 ?',
        answer:
          'Le sac à dos associe une structure en polyester à des accents en similicuir PU. Nous confirmons la composition exacte de la structure et des garnitures à partir de votre Tech Pack et la fixons au PPS avec une carte d’échantillons de matières.',
      },
      {
        question: 'Le porte-clés pompon blanc est-il déjà fixé ?',
        answer:
          'Oui, le porte-clés pompon en fausse fourrure blanche et perles fait partie de la livraison comme élément décoratif amovible. Pour les commandes OEM, il peut être remplacé par votre propre marque, adapté en couleur ou supprimé.',
      },
      {
        question: 'Quel type de fermeture et quelle quincaillerie équipent ce sac à dos mode ?',
        answer:
          'Il dispose d’un rabat avant à bouton-pression magnétique, de boucles métalliques et d’anneaux en D dorés, de bretelles réglables ainsi que d’une bandoulière amovible. La finition de la quincaillerie peut être modifiée pour s’accorder à votre gamme.',
      },
      {
        question: 'Comment commander l’ATSB26002 en marque blanche ?',
        answer:
          'Le MOQ est de 200 pièces par modèle. Les échantillons sont réalisés en 7–15 jours ouvrés dans notre centre R&D de Jiangmen, la production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte, et la fourchette FOB de référence est de 9,80–14,20 USD par pièce.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester avec garnitures en PU',
      lining: 'Polyester',
      capacity: '–',
      size: '–',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  ATSB26003: {
    sku: 'ATSB26003',
    slug: 'casual-unisex-laptop',
    title: 'ATSB26003 Sac à dos pour ordinateur portable unisexe décontracté 16 pouces — Polyester déperlant',
    cardTitle: 'Sac à dos pour ordinateur portable unisexe décontracté 16 pouces — Polyester déperlant',
    metaTitle: 'ATSB26003 Fabricant OEM de sac à dos pour ordinateur portable 16 pouces | Royalbudd',
    metaDescription:
      'ATSB26003 Sac à dos pour ordinateur portable 16 pouces : polyester haute densité déperlant, bande réfléchissante, poches latérales en mesh. Échantillons en 7–15 jours ouvrés ; FOB 6,90–9,80 USD.',
    metaKeywords:
      'sac à dos pour ordinateur portable 16 pouces OEM, fabricant de sacs à dos unisexes décontractés, fournisseur de sacs à dos à bande réfléchissante, sac à dos en polyester haute densité avec logo personnalisé, sac à dos déperlant pour ordinateur portable Chine',
    b2bDescription:
      'Un sac à dos unisexe décontracté pour ordinateur portable jusqu’à 16 pouces, confectionné en polyester haute densité déperlant avec une bande réfléchissante pour une meilleure visibilité, un grand compartiment principal à fermeture éclair, une poche avant et des poches latérales en mesh. Une base polyvalente du quotidien pour les marques qui recherchent la réactivité ODM ainsi que des options personnalisées sur la matière, la doublure et le marquage.',
    bodyParagraphs: [
      'ATSB26003 est un sac à dos journalier unisexe épuré pour les trajets domicile-travail, le campus et les loisirs. Le compartiment principal à fermeture éclair, une poche avant et deux poches latérales en mesh offrent une organisation claire ; la bande réfléchissante améliore la visibilité en faible luminosité.',
      'Le tissu extérieur en polyester haute densité déperlant peut être remplacé par du RPET recyclé conforme GRS ; le compartiment ordinateur jusqu’à 16 pouces peut être regarni de mousse ou de polaire. Les coloris actuels des échantillons sont noir, vert, gris et bleu ; des coloris spéciaux sont possibles après validation.',
    ],
    fobRange: {
      min: 6.9,
      max: 9.8,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard à 200–1 000 pièces ; l’offre finale dépend du denier de polyester confirmé, de la doublure, de la bande réfléchissante et du procédé de marquage.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Lancement d’un sac à dos pour ordinateur portable 16 pouces avec doublure personnalisée ou bande réfléchissante modifiée ; la production pilote de 200 pièces accélère les échantillons et les modifications.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; cette origine convient lorsque l’itération rapide prime sur l’optimisation douanière.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Sérigraphie, broderie ou patch en caoutchouc sur la poche avant ou le panneau supérieur, placés à l’écart de la bande réfléchissante afin de ne pas nuire à la visibilité.',
        options: ['Sérigraphie', 'Broderie', 'Patch en caoutchouc'],
      },
      {
        title: 'Compartiment ordinateur et doublure',
        description:
          'Le compartiment pour ordinateur 16 pouces peut être regarni de mousse ou de polaire ; choisissez la couleur de la doublure, les séparations de poches et la position de l’étiquette intérieure.',
        options: ['Compartiment ordinateur matelassé', 'Doublure en polaire', 'Couleur de doublure personnalisée'],
      },
      {
        title: 'Disposition de la bande réfléchissante',
        description:
          'La bande réfléchissante standard peut être étendue aux bretelles ou aux panneaux latéraux pour les programmes de sécurité campus et trajets domicile-travail.',
        options: ['Bande frontale', 'Bande réfléchissante sur bretelles', 'Accents sur panneaux latéraux'],
      },
      {
        title: 'Matières et variantes de couleur',
        description:
          'Choisissez le polyester haute densité ou passez au RPET recyclé conforme GRS ; les coloris actuels sont noir, vert, gris et bleu, et les coloris spéciaux peuvent être validés.',
        options: ['Polyester haute densité', 'Option RPET conforme GRS', 'Coloris spécial'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'La répartition des compartiments, l’ajustement du compartiment ordinateur 16 pouces et la position du logo sont validés sur une maquette 3D avant la réalisation de l’échantillon physique en 7–15 jours ouvrés à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'ATSB26003' },
      {
        label: 'Matière extérieure',
        value:
          'Polyester haute densité ; denier exact confirmé avec le PPS',
      },
      { label: 'Doublure', value: 'Confirmée avec l’échantillon de pré-production (PPS)' },
      { label: 'Compatibilité ordinateur portable', value: 'Conçu pour les ordinateurs portables jusqu’à 16 pouces' },
      { label: 'Poches', value: 'Compartiment principal à fermeture éclair, poche avant, poches latérales en mesh' },
      { label: 'Visibilité', value: 'Bande réfléchissante pour la visibilité et le design' },
      {
        label: 'Caractère déperlant',
        value:
          'Tissu déperlant durable ; revêtement exact et niveau de test confirmés avec le PPS',
      },
      {
        label: 'Dimensions et poids',
        value:
          'Mesurés et confirmés sur l’échantillon PPS',
      },
      {
        label: 'Couleurs',
        value:
          'Noir, vert, gris et bleu selon les échantillons actuels',
      },
      {
        label: 'Fermeture éclair et quincaillerie',
        value: 'Options YKK/SBS proposées sur demande',
      },
      {
        label: 'Conformité et tests',
        value:
          'Options de matières conformes aux exigences réglementaires lors du PPS ; RPET conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 pièces ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage. Les estimations sont disponibles sur demande avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Un ordinateur portable de 16 pouces entre-t-il dans l’ATSB26003 ?',
        answer:
          'Oui, le sac à dos est conçu pour les ordinateurs portables jusqu’à 16 pouces. Nous vérifions le compartiment matelassé sur l’échantillon PPS par rapport aux dimensions réelles de votre appareil cible.',
      },
      {
        question: 'De quelle matière est constitué ce sac à dos pour ordinateur portable ?',
        answer:
          'Le sac à dos est fabriqué en polyester haute densité déperlant. Nous confirmons le denier exact et le revêtement lors du PPS à l’aide d’un échantillon de tissu.',
      },
      {
        question: 'Pouvez-vous ajouter des éléments réfléchissants pour la sécurité des trajets domicile-travail ?',
        answer:
          'Une bande réfléchissante fait partie de l’équipement standard pour la visibilité et le design. Pour les programmes OEM, nous pouvons également l’étendre aux bretelles ou aux panneaux latéraux sans modifier la coupe principale.',
      },
      {
        question: 'Quelles options de couleur et de MOQ sont disponibles pour l’ATSB26003 ?',
        answer:
          'Les coloris actuels sont noir, vert, gris et bleu ; nous confirmons votre variante de couleur sur la base d’échantillons physiques. Le MOQ est de 200 pièces, le délai d’échantillonnage de 7–15 jours ouvrés, la production en série de 30–55 jours ouvrés après approbation de l’échantillon et acompte ; la référence FOB est de 6,90–9,80 USD par pièce.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester haute densité déperlant',
      lining: '–',
      capacity: '–',
      size: 'Pour ordinateur portable 16 pouces',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  ATSB26005: {
    sku: 'ATSB26005',
    slug: 'minimalist-womens-backpack',
    title: 'ATSB26005 Sac à dos antivol minimaliste pour femme 28 × 16 × 10 cm — Similicuir PU',
    cardTitle: 'Sac à dos antivol minimaliste pour femme 28 × 16 × 10 cm — Similicuir PU',
    metaTitle: 'ATSB26005 Sac à dos antivol minimaliste pour femme en similicuir PU | Royalbudd',
    metaDescription:
      'ATSB26005 Sac à dos antivol pour femme en similicuir PU, env. 28 × 16 × 10 cm, quincaillerie noir mat, pompon amovible. Échantillons en 7–15 jours ouvrés ; FOB 9,50–13,80 USD.',
    metaKeywords:
      'sac à dos minimaliste en similicuir PU OEM, fabricant de sacs à dos antivol pour femme, sac à dos à pompon amovible en marque blanche, fournisseur de sacs à dos à quincaillerie noir mat, petit sac à dos PU avec logo',
    b2bDescription:
      'Un sac à dos compact et minimaliste pour femme en similicuir PU lisse, d’environ 28 × 16 × 10 cm, avec deux poignées supérieures, des bretelles réglables et un accessoire pompon amovible. Les fermetures éclair et fermoirs noir mat maintiennent la quincaillerie discrète afin que la silhouette antivol reste lisible en rayon.',
    bodyParagraphs: [
      'ATSB26005 est un petit sac à dos d’accompagnement pour femme, axé sur une ligne claire et épurée. Deux poignées supérieures et des bretelles réglables permettent de varier les modes de port ; l’accessoire pompon amovible apporte une touche saisonnière sans modifier la coupe.',
      'Le similicuir PU lisse associé aux fermetures éclair et fermoirs noir mat donne une apparence discrète. Les coloris actuels sont noir et kaki ; la doublure, les étiquettes, la finition de la quincaillerie et l’ornement se valident sur une maquette virtuelle et sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 9.5,
      max: 13.8,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard en PU lisse à 200–1 000 pièces ; l’offre finale dépend de la finition de la quincaillerie, du détail de l’ornement, de la doublure et de l’emballage.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Sacs à dos compacts en PU avec un ornement défini ou une finition de quincaillerie noir mat ; Jiangmen produit rapidement des petites séries de 200 pièces et des retouches de détail.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux séries d’accessoires plus petites et axées sur le détail.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Impression du logo, gaufrage ou petite plaque métallique sur la face avant en PU lisse ; l’emplacement est vérifié sur une épreuve numérique par rapport au contour avant.',
        options: ['Impression du logo', 'Logo gaufré', 'Plaque métallique'],
      },
      {
        title: 'Pompon et ornement amovibles',
        description:
          'Conservez le pompon amovible ou remplacez-le par votre marque ou une houppette via la boucle de fixation existante sur la poignée.',
        options: ['Pompon', 'Marque personnalisée', 'Houppette'],
      },
      {
        title: 'Finition de la quincaillerie',
        description:
          'Fermetures éclair et fermoirs métalliques noir mat de série ; les finitions gunmetal, nickel noir ou dorée peuvent être proposées pour votre gamme.',
        options: ['Noir mat', 'Gunmetal', 'Finition dorée'],
      },
      {
        title: 'Intérieur et étiquetage',
        description:
          'Doublure, étiquette de marque et emballage personnalisés ; les porte-cartes ou séparations de poches s’adaptent à partir de votre Tech Pack.',
        options: ['Organisation intérieure', 'Étiquette de marque', 'Emballage'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'La finition lisse du PU, la fixation de l’ornement et la couleur de la quincaillerie sont validées sur une maquette virtuelle avant la réalisation de l’échantillon en 7–15 jours ouvrés à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'ATSB26005' },
      { label: 'Matière extérieure', value: 'Similicuir PU de qualité supérieure à finition lisse' },
      { label: 'Doublure', value: 'Polyester' },
      {
        label: 'Dimensions',
        value: 'Env. 28 × 16 × 10 cm (estimé ; dimensions finales confirmées avec le PPS)',
      },
      {
        label: 'Mode de port et caractéristiques',
        value:
          'Deux poignées supérieures, bretelles réglables, accessoire pompon amovible, construction antivol',
      },
      { label: 'Quincaillerie', value: 'Fermetures éclair et fermoirs métalliques noir mat' },
      {
        label: 'Marque de fermeture éclair et poids',
        value:
          'Confirmés sur l’échantillon PPS ; options YKK/SBS proposées sur demande',
      },
      {
        label: 'Couleurs',
        value:
          'Noir et kaki selon les échantillons actuels ; options de coloris spéciaux disponibles',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux sur le PU lisse et la doublure lors du PPS ; doublure en RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 pièces ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '40 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage ; les estimations sont disponibles sur demande avec le devis.',
    },
    compliance: [
      'Tests matériaux sur le PU lisse et la doublure lors du PPS',
      'Doublure en RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelles sont les dimensions et les options de port de l’ATSB26005 ?',
        answer:
          'Le sac à dos mesure environ 28 × 16 × 10 cm et dispose de deux poignées supérieures ainsi que de bretelles réglables. Les dimensions sont estimées ; nous mesurons et fixons les valeurs finales sur l’échantillon PPS.',
      },
      {
        question: 'Pouvons-nous remplacer le pompon par notre propre marque ?',
        answer:
          'Oui. Le pompon est amovible et peut être remplacé par une marque personnalisée, une houppette ou un porte-clés métallique sans modifier la coupe du sac à dos ; la boucle de fixation reste sur la poignée.',
      },
      {
        question: 'Quelle finition de quincaillerie utilise ce sac à dos minimaliste ?',
        answer:
          'La version standard utilise des fermetures éclair et fermoirs métalliques noir mat. Les finitions gunmetal, nickel noir ou dorée peuvent être utilisées pour les commandes OEM et sont confirmées lors de l’échantillonnage.',
      },
      {
        question: 'Quels sont le MOQ, le délai d’échantillonnage et la référence FOB de l’ATSB26005 ?',
        answer:
          'Le MOQ est de 200 pièces par modèle/couleur. Les échantillons sont réalisés en 7–15 jours ouvrés à Jiangmen, la production en série dure 30–55 jours ouvrés après approbation de l’échantillon et acompte, et la fourchette FOB de référence pour cette version en PU lisse est de 9,50–13,80 USD par pièce.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Similicuir PU lisse',
      lining: 'Polyester',
      capacity: '–',
      size: '28 × 16 × 10 cm (env.)',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  ATSB26006: {
    sku: 'ATSB26006',
    slug: 'fashion-womens-color-block',
    title: 'ATSB26006 Sac cabas antivol à blocs de couleur 30 × 25 × 12 cm — Similicuir PU',
    cardTitle: 'Sac cabas antivol à blocs de couleur 30 × 25 × 12 cm — Similicuir PU',
    metaTitle: 'ATSB26006 Sac cabas antivol à blocs de couleur en similicuir PU | Royalbudd',
    metaDescription:
      'ATSB26006 Sac cabas à blocs de couleur en similicuir PU avec protection antivol, env. 30 × 25 × 12 cm, poignée supérieure et bandoulière amovible. Échantillons en 7–15 jours ouvrés ; FOB 10,80–15,50 USD.',
    metaKeywords:
      'sac cabas à blocs de couleur OEM, fabricant de sacs cabas antivol en similicuir PU, sac cabas femme en marque blanche, fournisseur de sacs cabas en PU patchwork, sac cabas personnalisé à bandoulière amovible',
    b2bDescription:
      'Un sac cabas femme de taille moyenne avec façade patchwork à blocs de couleur, poignée supérieure et bandoulière amovible, construit selon une conception antivol. Les panneaux en PU soigneusement cousus et les dimensions de 30 × 25 × 12 cm en font une pièce forte en marque blanche pour les détaillants mode et lifestyle qui recherchent des lignes de cabas coordonnées.',
    bodyParagraphs: [
      'ATSB26006 associe la contenance d’un cabas à une façade patchwork en similicuir PU clairement structurée. La poignée supérieure convient au port à la main, la bandoulière amovible au port à l’épaule ; les compartiments intérieurs peuvent être réorganisés selon le Tech Pack.',
      'La répartition des couleurs des panneaux patchwork est choisie dans notre bibliothèque d’échantillons PU ; les échantillons actuels comprennent gris, bleu et noir, les anciens échantillons beige et marron. Le tracé des coutures, la répartition des couleurs et la position du logo sont validés numériquement avant la couture de l’échantillon à Jiangmen.',
    ],
    fobRange: {
      min: 10.8,
      max: 15.5,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour le cabas standard en patchwork PU à 200–1 000 pièces ; l’offre finale dépend du nombre de panneaux, de la qualité du PU, de la quincaillerie des sangles et de l’emballage.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Développement de cabas à blocs de couleur dont la répartition des panneaux et la couture de la poignée doivent être échantillonnées rapidement, à partir de 200 pièces.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux tests en petites séries de cabas à blocs de couleur.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Logo et marquage',
        description:
          'Impression du logo, patch gaufré ou étiquette tissée sur le panneau avant en PU lisse ; l’emplacement est vérifié sur une maquette virtuelle autour des coutures du patchwork.',
        options: ['Impression du logo', 'Patch gaufré', 'Étiquette tissée'],
      },
      {
        title: 'Panneaux à blocs de couleur',
        description:
          'Choisissez les couleurs des panneaux patchwork dans notre bibliothèque d’échantillons PU ; les échantillons actuels comprennent gris, bleu et noir, les anciens échantillons beige et marron.',
        options: ['Couleurs du patchwork', 'Version unie', 'Validation sur échantillons PU'],
      },
      {
        title: 'Sangle et configuration de port',
        description:
          'La poignée supérieure et la bandoulière amovible sont de série ; adaptez la longueur de la bandoulière ou la hauteur de la poignée, ou ajoutez une option bandoulière pour votre marché.',
        options: ['Poignée supérieure', 'Bandoulière amovible', 'Longueur de sangle personnalisée'],
      },
      {
        title: 'Organisation intérieure et emballage',
        description:
          'Réorganisez les poches intérieures, ajoutez une doublure de marque ou un emballage commercial prêt pour le cadeau pour les programmes grands magasins et boutiques.',
        options: ['Organisation intérieure', 'Doublure de marque', 'Emballage commercial'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'La position des coutures du patchwork, la répartition des couleurs et la position du logo sont validées numériquement avant la couture de l’échantillon en 7–15 jours ouvrés à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'ATSB26006' },
      {
        label: 'Matière extérieure',
        value:
          'Similicuir PU avec panneaux patchwork à blocs de couleur ; échantillons actuels en gris, bleu et noir',
      },
      { label: 'Doublure', value: 'Polyester' },
      { label: 'Dimensions', value: 'Env. 30 × 25 × 12 cm (cabas de taille moyenne)' },
      {
        label: 'Mode de port et caractéristiques',
        value:
          'Poignée supérieure, bandoulière amovible, coutures soignées, construction antivol',
      },
      {
        label: 'Marque de fermeture éclair et quincaillerie',
        value:
          'Confirmées sur l’échantillon de pré-production (PPS) ; options YKK/SBS proposées sur demande',
      },
      {
        label: 'Poids',
        value: 'Confirmé sur l’échantillon PPS',
      },
      {
        label: 'Couleurs',
        value:
          'Gris, bleu et noir selon les échantillons actuels ; variantes de coloris spéciaux disponibles',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux sur les panneaux PU et la doublure lors du PPS ; doublure en RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 pièces ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage ; les estimations sont disponibles sur demande.',
    },
    compliance: [
      'Tests matériaux sur les panneaux PU et la doublure lors du PPS',
      'Doublure en RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Le cabas ATSB26006 est-il disponible en beige et marron ?',
        answer:
          'Les échantillons actuels comprennent gris, bleu et noir, et les anciens échantillons un patchwork beige-marron. Nous validons vos couleurs souhaitées sur des échantillons PU et fixons la variante finale sur l’échantillon PPS.',
      },
      {
        question: 'Quelle est la taille du cabas ATSB26006 et comment se porte-t-il ?',
        answer:
          'C’est un cabas de taille moyenne d’environ 30 × 25 × 12 cm, avec une poignée supérieure et une bandoulière amovible pour un port à la main ou à l’épaule. L’organisation intérieure s’adapte à partir de votre Tech Pack.',
      },
      {
        question: 'L’ATSB26006 comporte-t-il des fonctions de protection antivol ?',
        answer:
          'Oui, le cabas est conçu comme un modèle antivol. Nous convenons avec vous de la fermeture et du positionnement des poches lors de l’échantillonnage afin que la disposition finale réponde aux exigences de votre marché.',
      },
      {
        question: 'Quels sont le MOQ et la référence FOB de ce cabas ?',
        answer:
          'Le MOQ commence à 200 pièces par modèle/couleur, les échantillons sont réalisés en 7–15 jours ouvrés à Jiangmen, la production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte. La référence FOB est de 10,80–15,50 USD par pièce pour la version standard en patchwork PU.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Similicuir PU à blocs de couleur',
      lining: 'Polyester',
      capacity: '–',
      size: '30 × 25 × 12 cm (env.)',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },
  BB26001: {
    sku: 'BB26001',
    slug: 'business-unisex-multi-pocket',
    title: 'BB26001 Ensemble de sac à dos professionnel 3 pièces (grand sac à dos + sac bandoulière + pochette) — Polyester haute densité',
    cardTitle: 'Ensemble de sac à dos professionnel 3 pièces (grand sac à dos + sac bandoulière + pochette) — Polyester haute densité',
    metaTitle: 'BB26001 Ensemble de sac à dos professionnel 3 pièces OEM | Royalbudd',
    metaDescription:
      'BB26001 Ensemble professionnel 3 pièces : grand sac à dos, sac bandoulière et petite pochette en polyester haute densité avec panneau dorsal matelassé. Échantillons en 7–15 jours ouvrés ; FOB 11,50–16,20 USD.',
    metaKeywords:
      'ensemble de sac à dos professionnel 3 pièces OEM, fabricant d’ensembles coordonnés sac bandoulière et pochette, ensemble de sac à dos cadeau d’entreprise en marque blanche, fournisseur d’ensembles de sacs à dos en polyester haute densité, ensemble de sac à dos professionnel multi-poches',
    b2bDescription:
      'Un ensemble professionnel coordonné de trois pièces — grand sac à dos multi-poches, sac bandoulière de taille moyenne et petite pochette — en polyester haute densité avec coutures renforcées et panneau dorsal matelassé. Conçu pour les cadeaux d’entreprise en marque blanche, le travel retail et les collections d’accessoires professionnels qui souhaitent proposer plusieurs niveaux de prix au sein d’une famille coordonnée.',
    bodyParagraphs: [
      'BB26001 réunit trois sacs coordonnés dans une même gamme de couleurs : un grand sac à dos à plusieurs compartiments à fermeture éclair, un sac bandoulière de taille moyenne et une petite pochette. Les coutures renforcées, les fermetures éclair et boucles noires ainsi que le panneau dorsal matelassé à bretelles réglables répondent aux programmes de cadeaux d’entreprise et de vente au détail.',
      'L’impression ou la broderie du logo peut être appliquée sur les trois pièces avec une couleur de fil coordonnée. La composition de l’ensemble, les couleurs de la structure et des garnitures ainsi que l’emballage cadeau sont développés avec le jeu d’étiquettes et confirmés sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 11.5,
      max: 16.2,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence par ensemble de 3 pièces à 200–1 000 ensembles ; l’offre finale dépend des tailles des pièces, de la qualité des matières, du procédé de marquage et de l’emballage cadeau.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Coordination de trois pièces assorties dans une même gamme de couleurs pour des pilotes de cadeaux d’entreprise, avec des lots d’essai de 200 ensembles dans le cadre du MOQ de 200 pièces.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux ensembles cadeaux à cadence rapide et aux petites déclinaisons de couleurs.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Impression ou broderie du logo sur le sac à dos, le sac bandoulière et la pochette afin que les trois pièces portent une marque commune ; la couleur du fil est assortie aux garnitures.',
        options: ['Impression du logo', 'Broderie', 'Couleur de fil coordonnée'],
      },
      {
        title: 'Composition de l’ensemble 3 pièces',
        description:
          'Conservez la combinaison grand sac à dos, sac bandoulière de taille moyenne et petite pochette, ou adaptez les tailles des pièces et l’emballage en boîte cadeau pour un autre niveau d’ensemble.',
        options: ['Ensemble 3 pièces', 'Assortiment de tailles', 'Ensemble avec boîte cadeau'],
      },
      {
        title: 'Garnitures et variante de couleur',
        description:
          'Fermetures éclair, boucles et garnitures noires sont de série ; choisissez les couleurs de la structure, les couleurs contrastées des garnitures ou des applications de marquage dorées.',
        options: ['Couleur de structure', 'Garnitures contrastées', 'Coutures renforcées'],
      },
      {
        title: 'Doublure et étiquettes',
        description:
          'Doublure intérieure, étiquette imprimée et étiquette d’entretien personnalisées pour les trois pièces ; le visuel de l’emballage est développé avec le jeu d’étiquettes.',
        options: ['Doublure personnalisée', 'Étiquettes de marque', 'Visuel d’emballage'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'L’ensemble complet de trois pièces est décliné en maquette numérique pour harmoniser les couleurs et les garnitures avant la couture des échantillons à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BB26001' },
      {
        label: 'Matière extérieure',
        value: 'Polyester haute densité au tissage résistant avec coutures renforcées',
      },
      { label: 'Doublure', value: 'Polyester' },
      { label: 'Contenu de l’ensemble', value: 'Grand sac à dos, sac bandoulière de taille moyenne, petite pochette' },
      { label: 'Panneau dorsal et bretelles', value: 'Panneau dorsal matelassé, bretelles réglables' },
      { label: 'Poches', value: 'Plusieurs compartiments à fermeture éclair' },
      { label: 'Quincaillerie', value: 'Fermetures éclair et boucles noires' },
      {
        label: 'Dimensions et poids',
        value:
          'Confirmés pièce par pièce sur l’échantillon PPS',
      },
      {
        label: 'Couleurs',
        value:
          'Gris, rouge et noir selon les échantillons actuels ; autres couleurs et marquages sur demande',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 ensembles ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 ensembles / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage cadeau ; les estimations sont disponibles sur demande.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Que comprend l’ensemble trois pièces BB26001 ?',
        answer:
          'L’ensemble comprend un grand sac à dos, un sac bandoulière de taille moyenne et une petite pochette de la même famille de matières avec un langage de garnitures coordonné. Les tailles des pièces et l’emballage peuvent être adaptés pour les programmes de cadeaux d’entreprise ou de vente au détail.',
      },
      {
        question: 'Les trois pièces peuvent-elles porter le même logo ?',
        answer:
          'Oui. L’impression ou la broderie du logo peut être appliquée sur chaque pièce avec une couleur de fil coordonnée ; l’emplacement sur le sac à dos, le sac bandoulière et la pochette est vérifié conjointement.',
      },
      {
        question: 'Quelles matières et quel rembourrage utilise le sac à dos ?',
        answer:
          'Le sac à dos principal est en polyester haute densité au tissage résistant, avec coutures renforcées, fermetures éclair et boucles noires, panneau dorsal matelassé et bretelles réglables.',
      },
      {
        question: 'Quels sont le MOQ et la référence FOB de l’ensemble ?',
        answer:
          'Le MOQ est de 200 ensembles par modèle. Les échantillons sont réalisés en 7–15 jours ouvrés à Jiangmen, la production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte, et la fourchette FOB de référence est de 11,50–16,20 USD par ensemble.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester haute densité',
      lining: 'Polyester',
      capacity: 'Ensemble 3 pièces',
      size: '–',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  BB26004: {
    sku: 'BB26004',
    slug: 'business-unisex-multi-pocket-backpack',
    title: 'BB26004 Ensemble de sac à dos professionnel géométrique 3 pièces 30 × 15 × 45 cm — Polyester déperlant',
    cardTitle: 'Ensemble de sac à dos professionnel géométrique 3 pièces 30 × 15 × 45 cm — Polyester déperlant',
    metaTitle: 'BB26004 Ensemble de sac à dos professionnel géométrique 3 pièces | Royalbudd',
    metaDescription:
      'BB26004 Ensemble géométrique 3 pièces : sac à dos en polyester déperlant, 30 × 15 × 45 cm, plus sac bandoulière et petite pochette. Échantillons en 7–15 jours ouvrés ; FOB 11,80–16,50 USD.',
    metaKeywords:
      'ensemble de sac à dos professionnel géométrique OEM, fabricant d’ensembles 3 pièces sac à dos, sac bandoulière et pochette, ensemble de sac à dos en polyester déperlant en marque blanche, fournisseur de sacs à dos à panneaux assemblés, ensemble de sacs professionnels modulaires',
    b2bDescription:
      'Un ensemble professionnel modulaire de trois pièces articulé autour d’un sac à dos principal au format 30 × 15 × 45 cm avec un design à panneaux géométriques assemblés, accompagné d’un sac bandoulière assorti et d’une petite pochette. Le polyester haute densité déperlant, le panneau dorsal matelassé et plusieurs compartiments à fermeture éclair offrent aux acheteurs entreprises et travel retail un ensemble coordonné à l’identité visuelle plus forte qu’un simple sac à dos.',
    bodyParagraphs: [
      'BB26004 réunit un sac à dos principal à panneaux géométriques assemblés, un sac bandoulière assorti et une petite pochette en un ensemble modulaire. Les compartiments à fermeture éclair et le panneau dorsal matelassé accompagnent aussi bien les trajets quotidiens que les déplacements professionnels.',
      'Le tissu extérieur en polyester haute densité déperlant peut être amélioré avec du RPET recyclé conforme GRS ou un denier plus lourd. La répartition des couleurs des panneaux, le logo sur la surface assemblée et les proportions de la pochette sont validés sur une épreuve 3D avant l’échantillon à Jiangmen.',
    ],
    fobRange: {
      min: 11.8,
      max: 16.5,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence par ensemble de 3 pièces à 200–1 000 ensembles ; l’offre finale dépend de la complexité de l’assemblage des panneaux, de la qualité du tissu, du procédé de marquage et de l’emballage.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Test de panneaux géométriques assemblés et de garnitures coordonnées sur un ensemble trois pièces ; les lots de départ de 200 ensembles sont fabriqués à Jiangmen.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux échantillons à forte valeur de design avec panneaux assemblés.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Broderie, transfert thermique ou patch en caoutchouc sur le panneau géométrique ; les coutures d’assemblage sont évitées afin que le logo reste bien à plat.',
        options: ['Broderie', 'Transfert thermique', 'Patch en caoutchouc'],
      },
      {
        title: 'Assemblage et motif des panneaux',
        description:
          'Les panneaux géométriques assemblés peuvent être réorganisés en nouveaux blocs de couleur ou réduits à un jeu bicolore plus épuré selon votre positionnement de marque.',
        options: ['Variante assemblée colorée', 'Panneaux bicolores', 'Géométrie des panneaux'],
      },
      {
        title: 'Matière et caractère déperlant',
        description:
          'Le polyester haute densité déperlant est de série ; pour les programmes premium, il peut être remplacé par du RPET recyclé conforme GRS ou un denier plus lourd.',
        options: ['Polyester haute densité', 'Tissu extérieur RPET conforme GRS', 'Denier plus lourd'],
      },
      {
        title: 'Pièces modulaires de l’ensemble',
        description:
          'Conservez la configuration sac à dos principal, sac bandoulière et pochette, ou adaptez les proportions de la pochette et les garnitures au prix de vente cible de l’ensemble.',
        options: ['Ensemble modulaire 3 pièces', 'Taille de la pochette', 'Garnitures coordonnées'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'L’assemblage des panneaux, le jeu de blocs de couleur et la position du logo sont validés sur une épreuve 3D avant la couture de l’échantillon à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BB26004' },
      { label: 'Matière extérieure', value: 'Polyester haute densité à finition déperlante' },
      { label: 'Doublure', value: 'Polyester' },
      { label: 'Dimensions', value: 'Env. 30 × 15 × 45 cm (sac à dos principal)' },
      { label: 'Contenu de l’ensemble', value: 'Sac à dos principal, sac bandoulière assorti, petite pochette' },
      { label: 'Design et dos', value: 'Construction géométrique à panneaux assemblés, panneau dorsal matelassé' },
      { label: 'Poches', value: 'Plusieurs compartiments à fermeture éclair' },
      {
        label: 'Quincaillerie et fermeture éclair',
        value: 'Confirmées avec l’échantillon de pré-production (PPS) ; options YKK/SBS proposées sur demande',
      },
      {
        label: 'Poids',
        value: 'Confirmé sur l’échantillon PPS',
      },
      {
        label: 'Couleurs',
        value: 'Rouge, bleu, noir et gris selon les échantillons actuels',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 ensembles ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 ensembles / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage ; les estimations peuvent être jointes au devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelle est la taille du sac à dos principal du BB26004 ?',
        answer:
          'Le sac à dos principal mesure environ 30 × 15 × 45 cm, complété par un sac bandoulière assorti et une petite pochette. Les dimensions exactes des deux pièces complémentaires sont confirmées sur l’échantillon PPS.',
      },
      {
        question: 'Que signifie le panneau géométrique assemblé pour le marquage OEM ?',
        answer:
          'Le panneau avant est assemblé géométriquement ; nous maintenons donc les coutures hors de la zone du logo pour la broderie, le transfert thermique ou le patch en caoutchouc. Les couleurs des panneaux peuvent être adaptées à votre palette.',
      },
      {
        question: 'Le BB26004 est-il déperlant ?',
        answer:
          'Oui, le tissu extérieur en polyester haute densité est conçu pour la durabilité et le caractère déperlant. Le revêtement exact et le niveau de test sont confirmés lors du PPS avec un échantillon de tissu.',
      },
      {
        question: 'Quels sont le MOQ et la référence FOB de cet ensemble trois pièces ?',
        answer:
          'Le MOQ est de 200 ensembles par modèle à Jiangmen, en Chine ; la production en série en Indonésie démarre à 500 ensembles dans notre usine agréée en zone franche sous douane. Les échantillons sont réalisés en 7–15 jours ouvrés à Jiangmen, la production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte. La référence FOB est de 11,80–16,50 USD par ensemble pour la version standard en polyester déperlant.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester haute densité déperlant',
      lining: 'Polyester',
      capacity: 'Ensemble 3 pièces',
      size: '30 × 15 × 45 cm (sac à dos principal)',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  BP26002: {
    sku: 'BP26002',
    slug: 'unisex-multi-compartment-backpack-custom',
    title: 'BP26002 Sac à dos minimaliste multi-compartiments pour ordinateur portable 18 × 12 × 7 pouces — Nylon déperlant',
    cardTitle: 'Sac à dos minimaliste multi-compartiments pour ordinateur portable 18 × 12 × 7 pouces — Nylon déperlant',
    metaTitle: 'BP26002 Sac à dos multi-compartiments pour ordinateur portable OEM | Royalbudd',
    metaDescription:
      'BP26002 Sac à dos multi-compartiments pour ordinateur portable, env. 18 × 12 × 7 pouces, nylon déperlant, compartiment ordinateur matelassé, poche avant à fermeture éclair. Échantillons en 7–15 jours ouvrés ; FOB 7,20–10,40 USD.',
    metaKeywords:
      'sac à dos multi-compartiments pour ordinateur portable OEM, fabricant de sacs à dos minimalistes en nylon, sac à dos déperlant en marque blanche, fournisseur de sacs à dos à compartiment ordinateur matelassé, sac à dos journalier unisexe avec logo personnalisé',
    b2bDescription:
      'Un sac à dos léger et multi-compartiments au format d’environ 18 × 12 × 7 pouces pour les besoins quotidiens et les voyages, avec compartiment ordinateur matelassé, plusieurs compartiments intérieurs d’organisation et poche avant à fermeture éclair. Le tissu extérieur en nylon déperlant et la silhouette minimaliste conviennent aux programmes de distributeurs et de détaillants à la recherche d’un sac à dos journalier unisexe clair.',
    bodyParagraphs: [
      'BP26002 est conçu comme un sac à dos léger pour le quotidien et les voyages. À l’intérieur, un compartiment ordinateur matelassé assure le transport sécurisé de l’ordinateur, tandis que plusieurs compartiments d’organisation et une poche avant à fermeture éclair accueillent les petits objets et accessoires.',
      'La façade minimaliste offre une surface sobre pour l’application du logo ; un patch en cuir gaufré, une broderie ou une étiquette tissée mettent clairement le marquage en valeur. La fabrication du tissu extérieur en nylon ou en polyester est définie à partir du Tech Pack et confirmée lors de l’échantillon de pré-production (PPS) avec un échantillon de tissu.',
    ],
    fobRange: {
      min: 7.2,
      max: 10.4,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard à 200–1 000 pièces ; l’offre finale dépend de la fibre extérieure confirmée (nylon ou polyester), de la doublure, du rembourrage du compartiment ordinateur et du procédé de marquage.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Commandes pilotes pour lesquelles la profondeur du compartiment ordinateur matelassé et l’organisation intérieure doivent être ajustées rapidement avant un déploiement de 200 pièces.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux itérations rapides en petites séries de sacs à dos journaliers.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Patch en cuir gaufré, broderie ou étiquette tissée sur le panneau avant ; la façade minimaliste rend le marquage clair et lisible.',
        options: ['Patch en cuir', 'Broderie', 'Étiquette tissée'],
      },
      {
        title: 'Nylon et garnitures contrastées',
        description:
          'Conservez la structure en nylon déperlant ou ajoutez des accents contrastés marron façon cuir ; les coloris spéciaux peuvent être validés sur échantillons.',
        options: ['Nylon déperlant', 'Accents contrastés', 'Coloris spécial'],
      },
      {
        title: 'Compartiment ordinateur et organisation',
        description:
          'Adaptez le compartiment ordinateur matelassé et les séparations intérieures ; la taille maximale d’ordinateur est confirmée lors du PPS par rapport à votre appareil de référence.',
        options: ['Compartiment ordinateur matelassé', 'Répartition des séparations', 'Doublure en polaire'],
      },
      {
        title: 'Validation des matières et RPET',
        description:
          'Passez le tissu extérieur ou la doublure au RPET recyclé conforme GRS pour les collections durables ; polyester et nylon sont disponibles, la fibre finale étant convenue dans le Tech Pack.',
        options: ['Tissu extérieur RPET conforme GRS', 'Doublure RPET', 'Validation des matières'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'La répartition des compartiments, la position du patch et l’échantillon de matière sont validés numériquement avant le lancement de la production d’échantillons à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BP26002' },
      {
        label: 'Matière extérieure',
        value:
          'Nylon déperlant ; fibre extérieure exacte confirmée avec le PPS',
      },
      { label: 'Doublure', value: 'Confirmée avec l’échantillon de pré-production (PPS)' },
      {
        label: 'Dimensions',
        value: 'Env. 18 × 12 × 7 pouces (≈ 45,7 × 30,5 × 17,8 cm)',
      },
      {
        label: 'Rangement ordinateur',
        value:
          'Compartiment ordinateur matelassé (taille maximale d’ordinateur confirmée avec votre appareil lors du PPS)',
      },
      { label: 'Poches', value: 'Plusieurs compartiments intérieurs, poche avant à fermeture éclair' },
      {
        label: 'Poids',
        value:
          'Construction légère (poids confirmé sur l’échantillon PPS)',
      },
      {
        label: 'Couleurs',
        value:
          'Gris et noir selon les échantillons actuels ; autres variantes de couleur sur demande',
      },
      {
        label: 'Quincaillerie et fermeture éclair',
        value: 'Options YKK/SBS proposées sur demande',
      },
      {
        label: 'Conformité et tests',
        value:
          'Options de matières conformes aux exigences réglementaires lors du PPS ; RPET conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 pièces ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage ; les estimations peuvent être fournies sur demande.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelles sont les dimensions extérieures exactes du BP26002 ?',
        answer:
          'Le sac à dos mesure environ 18 × 12 × 7 pouces (environ 45,7 × 30,5 × 17,8 cm). Comme il s’agit de dimensions nominales, nous mesurons le sac à dos fini et confirmons les tolérances sur l’échantillon PPS.',
      },
      {
        question: 'Quelle taille d’ordinateur portable entre dans le compartiment matelassé ?',
        answer:
          'Un compartiment ordinateur matelassé est inclus ; nous confirmons la taille maximale d’ordinateur à partir de votre appareil cible. Communiquez-nous les dimensions afin que nous vérifiions l’ajustement du compartiment sur le premier échantillon.',
      },
      {
        question: 'Le tissu extérieur est-il en nylon ou en polyester ?',
        answer:
          'Le tissu extérieur prévu est un nylon déperlant résistant ; nous confirmons la composition exacte des fibres et le revêtement lors du PPS avec un échantillon de tissu.',
      },
      {
        question: 'Quels sont le MOQ et la référence FOB du BP26002 ?',
        answer:
          'Le MOQ est de 200 pièces par modèle, avec un délai d’échantillonnage de 7–15 jours ouvrés et une production en série de 30–55 jours ouvrés après approbation de l’échantillon et acompte. La fourchette FOB de référence est de 7,20–10,40 USD par pièce pour la version standard légère.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Nylon déperlant',
      lining: '–',
      capacity: '–',
      size: '18 × 12 × 7 pouces (env.)',
      weight: 'Poids léger',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  BP26003: {
    sku: 'BP26003',
    slug: 'multifunctional-multi-compartment',
    title: 'BP26003 Sac à dos pour ordinateur portable à trois compartiments 15,6 pouces — Nylon déperlant',
    cardTitle: 'Sac à dos pour ordinateur portable à trois compartiments 15,6 pouces — Nylon déperlant',
    metaTitle: 'BP26003 Sac à dos pour ordinateur portable 15,6 pouces à trois compartiments OEM | Royalbudd',
    metaDescription:
      'BP26003 Sac à dos pour ordinateur portable à trois compartiments pour 15,6 pouces en nylon déperlant, avec poignée supérieure, poignées latérales et bretelles matelassées. Échantillons en 7–15 jours ouvrés ; FOB 7,60–10,80 USD.',
    metaKeywords:
      'sac à dos pour ordinateur portable à trois compartiments OEM, fabricant de sacs à dos 15,6 pouces, sac à dos en nylon déperlant en marque blanche, fournisseur de sacs à dos avec poignée, sac à dos minimaliste personnalisé',
    b2bDescription:
      'Un sac à dos pour le quotidien et les voyages à trois compartiments, construit autour d’une enveloppe claire et minimaliste avec compartiment matelassé pour ordinateurs portables jusqu’à 15,6 pouces. Le nylon déperlant, les poignées supérieure et latérales ainsi que les bretelles matelassées en font une base OEM simple pour les marques qui recherchent un rangement organisé dans une silhouette sobre.',
    bodyParagraphs: [
      'BP26003 organise le rangement en trois compartiments principaux dans une enveloppe profilée et minimaliste. La poignée supérieure et les poignées latérales facilitent l’extraction rapide depuis le coffre à bagages ou le siège de voiture ; les bretelles matelassées répartissent le poids sur le trajet.',
      'Le sac à dos est conçu pour les ordinateurs portables jusqu’à 15,6 pouces. Le tissu extérieur prévu est un nylon déperlant résistant ; la fibre finale, le denier et la finition déperlante sont fixés lors de l’échantillon de pré-production (PPS) avec une carte d’échantillons.',
    ],
    fobRange: {
      min: 7.6,
      max: 10.8,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard à 200–1 000 pièces ; l’offre finale dépend de la fibre extérieure confirmée, de la construction des compartiments, de la doublure et du procédé de marquage.',
    },
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Affinement d’une organisation en trois compartiments et de la position des poignées à partir du Tech Pack ; les lots pilotes de 200 pièces sont fabriqués rapidement à Jiangmen.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux pilotes orientés design avant une répartition des volumes.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Plaque métallique gaufrée, broderie ou sérigraphie nette sur le panneau supérieur, alignées sur la poignée et la ligne principale de fermeture éclair.',
        options: ['Plaque métallique', 'Broderie', 'Sérigraphie'],
      },
      {
        title: 'Organisation en trois compartiments',
        description:
          'Conservez les trois compartiments principaux ou redistribuez les volumes avant et arrière ; les séparations et le rembourrage du compartiment ordinateur s’adaptent à votre gamme.',
        options: ['3 compartiments principaux', 'Répartition des séparations', 'Compartiment ordinateur'],
      },
      {
        title: 'Poignées et bretelles',
        description:
          'Poignée supérieure, poignées latérales et bretelles matelassées sont de série ; adaptez la hauteur de poignée ou ajoutez une sangle pour valise ou une sangle pectorale.',
        options: ['Poignée supérieure', 'Poignées latérales', 'Bretelles matelassées'],
      },
      {
        title: 'Nylon et montée en gamme couleur',
        description:
          'Passez au RPET recyclé conforme GRS ou à un denier plus lourd ; les échantillons actuels sont gris, crème, rose et noir, et les coloris spéciaux sont possibles après validation.',
        options: ['Option RPET conforme GRS', 'Coloris spécial', 'Finition déperlante'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'Le volume des compartiments, la position des poignées et l’emplacement du logo sont vérifiés sur une maquette 3D avant la découpe de l’échantillon en 7–15 jours ouvrés.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BP26003' },
      {
        label: 'Matière extérieure',
        value:
          'Nylon déperlant ; fibre extérieure exacte confirmée avec le PPS',
      },
      { label: 'Doublure', value: 'Polyester' },
      { label: 'Compatibilité ordinateur portable', value: 'Convient aux ordinateurs portables jusqu’à 15,6 pouces' },
      { label: 'Compartiments', value: 'Trois compartiments principaux ; esthétique profilée et minimaliste' },
      { label: 'Mode de port', value: 'Poignée supérieure, poignées latérales, bretelles matelassées' },
      {
        label: 'Dimensions et poids',
        value:
          'Mesurés et confirmés sur l’échantillon PPS',
      },
      {
        label: 'Couleurs',
        value:
          'Gris, crème, rose et noir selon les échantillons actuels ; autres couleurs sur demande',
      },
      {
        label: 'Quincaillerie et fermeture éclair',
        value: 'Options YKK/SBS proposées sur demande',
      },
      {
        label: 'Conformité et tests',
        value:
          'Options de matières conformes aux exigences réglementaires lors du PPS ; RPET conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value: 'MOQ 200 pièces ; échantillons en 7–15 jours ouvrés (Jiangmen) ; production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage ; les estimations sont disponibles sur demande avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelles tailles d’ordinateur portable entrent dans le BP26003 ?',
        answer:
          'Le sac à dos accueille les ordinateurs portables jusqu’à 15,6 pouces ainsi que les affaires du quotidien et les accessoires de voyage. Nous vérifions le compartiment matelassé lors de l’échantillonnage par rapport à votre appareil de référence.',
      },
      {
        question: 'En quoi le BP26003 diffère-t-il d’un sac à dos journalier standard ?',
        answer:
          'Il utilise trois compartiments principaux dans une enveloppe profilée et minimaliste, ainsi que des poignées supérieure et latérales pour une extraction rapide depuis le coffre à bagages ou le siège de voiture. Ces trois zones peuvent être reproportionnées pour votre gamme.',
      },
      {
        question: 'Le tissu extérieur du BP26003 est-il en nylon ou en polyester ?',
        answer:
          'Le tissu extérieur prévu est un nylon déperlant résistant. La fibre finale, le denier et la finition déperlante sont fixés lors du PPS avec une carte d’échantillons.',
      },
      {
        question: 'Quels sont le MOQ et la fourchette de prix du BP26003 ?',
        answer:
          'Le MOQ est de 200 pièces par couleur/design, les échantillons sont disponibles en 7–15 jours ouvrés depuis Jiangmen, la production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte. La référence FOB est de 7,60–10,80 USD par pièce pour la version standard à trois compartiments.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Nylon déperlant',
      lining: 'Polyester',
      capacity: 'Pour ordinateur portable 15,6 pouces',
      size: '–',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },
  'RB-BP-001': {
    sku: 'RB-BP-001',
    slug: 'waterproof-business-laptop-backpack-rb-bp-001',
    title: 'RB-BP-001 Sac à dos professionnel déperlant pour ordinateur portable Taille sur spécification client — Polyester déperlant',
    cardTitle: 'Sac à dos professionnel déperlant pour ordinateur portable',
    metaTitle: 'RB-BP-001 Sac à dos professionnel déperlant pour ordinateur portable | Royalbudd',
    metaDescription:
      'RB-BP-001 : sac à dos professionnel déperlant pour ordinateur portable avec poignée latérale, sangle pour valise et grand compartiment principal. Taille sur spécification client ; OEM/ODM.',
    metaKeywords:
      'sac à dos professionnel déperlant pour ordinateur portable OEM, fabricant de sacs à dos professionnels minimalistes, sac à dos pour ordinateur portable taille sur spécification client, sac à dos avec poignée latérale, sac à dos avec sangle pour valise',
    b2bDescription:
      'RB-BP-001 est un sac à dos professionnel déperlant noir minimaliste pour les trajets quotidiens et les déplacements professionnels. Il associe une poignée latérale pour le transport horizontal ou l’usage en sac à dos, une sangle pour valise permettant de le glisser sur une valise à roulettes, ainsi qu’un grand compartiment principal à large ouverture avec compartiment ordinateur et plusieurs poches d’organisation. Le polyester déperlant est le tissu extérieur standard ; une montée en gamme en nylon en option et un RPET recyclé conforme GRS sont disponibles en personnalisation. La taille et la compatibilité ordinateur sont adaptées à vos spécifications et aux dimensions de votre ordinateur cible.',
    bodyParagraphs: [
      'RB-BP-001 est un sac à dos professionnel noir épuré en polyester déperlant pour les trajets et les déplacements professionnels. La poignée latérale permet le transport horizontal, la sangle pour valise fixe le sac au manche d’une valise à roulettes, et le compartiment principal à large ouverture offre un compartiment ordinateur ainsi que plusieurs poches d’organisation.',
      'Le tissu extérieur standard est le polyester déperlant ; une montée en gamme en nylon et un RPET recyclé conforme GRS sont disponibles en option. La taille et le compartiment ordinateur sont adaptés sur spécification client et selon l’ordinateur cible, puis confirmés avec un échantillon de matière et sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB-BP-001 (sac à dos professionnel déperlant pour ordinateur portable) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations rapides sur le logo, la couleur ou la matière.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries rapides et aux itérations d’échantillons.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Montée en gamme en nylon en option',
        description:
          'Faites passer le tissu extérieur standard en polyester déperlant à un nylon personnalisé au toucher et à la finition de surface différents ; le poids du tissu, la couleur et le revêtement sont confirmés avec un échantillon de matière lors du PPS.',
        options: ['Polyester déperlant (standard)', 'Montée en gamme en nylon en option'],
      },
      {
        title: 'Option de tissu RPET conforme GRS',
        description:
          'Passez le tissu extérieur ou la doublure au RPET recyclé conforme GRS tout en conservant la silhouette professionnelle ; la documentation GRS est émise pour le périmètre de votre commande.',
        options: ['Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Application du logo',
        description:
          'Plaque métallique, sérigraphie, broderie ou patch en caoutchouc sur le panneau avant épuré ou la patte latérale ; l’emplacement et le visuel sont confirmés sur une épreuve virtuelle avant le prototypage.',
        options: ['Plaque métallique', 'Sérigraphie', 'Broderie', 'Patch en caoutchouc'],
      },
      {
        title: 'Doublure et organisation personnalisées',
        description:
          'Définissez la couleur de la doublure, les dimensions de la housse d’ordinateur et la répartition de l’organiseur multiple selon la taille de votre ordinateur cible et vos spécifications.',
        options: ['Doublure personnalisée', 'Dimensions du compartiment ordinateur', 'Répartition de l’organiseur'],
      },
      {
        title: 'Poignée latérale et détails de voyage',
        description:
          'La couleur de la poignée latérale, la sangle pour valise, les tirettes de fermeture éclair et la finition de la quincaillerie s’adaptent à votre gamme ; les détails sont confirmés dans la maquette 3D.',
        options: ['Poignée latérale', 'Sangle pour valise', 'Tirettes de fermeture éclair et quincaillerie'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'Vérification du Tech Pack, maquette 3D et validation du visuel avant le prototypage physique à Jiangmen ; la taille, la structure et l’emplacement du logo sont fixés au PPS.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-BP-001' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester déperlant (standard) ; montée en gamme en nylon en option ou RPET recyclé conforme GRS disponible via les options de personnalisation',
      },
      { label: 'Doublure', value: 'Confirmée avec le PPS' },
      { label: 'Fermetures éclair', value: 'Confirmées avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Caractère déperlant',
        value:
          'Tissu extérieur en polyester déperlant selon spécification ; poids du revêtement et valeur d’essai confirmés avec le PPS',
      },
      {
        label: 'Taille et compatibilité ordinateur portable',
        value:
          'Adaptable sur spécification client et selon l’ordinateur cible ; dimensions finales confirmées avec le PPS',
      },
      {
        label: 'Structure et fonction de port',
        value:
          'Silhouette noire épurée ; poignée latérale pour transport horizontal ou port en sac à dos ; sangle pour valise ; grand compartiment principal à large ouverture avec compartiment ordinateur et plusieurs poches d’organisation',
      },
      { label: 'Capacité et poids', value: 'Confirmés avec le PPS' },
      { label: 'Couleurs', value: 'Noir' },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillons en 7–15 jours ouvrés ; Indonésie : 500 pièces dans l’usine agréée en zone franche sous douane, production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'De quelle matière est constitué le RB-BP-001 ?',
        answer:
          'Le tissu extérieur standard est le polyester déperlant. Pour les commandes OEM/ODM, le tissu extérieur peut être remplacé par un nylon personnalisé (montée en gamme en nylon en option) ou par du RPET recyclé conforme GRS. Le poids du tissu, le revêtement et la couleur sont confirmés avec un échantillon de matière lors du PPS.',
      },
      {
        question: 'Le RB-BP-001 peut-il être adapté à notre ordinateur portable cible ?',
        answer:
          'Oui. La taille et les dimensions du compartiment ordinateur sont adaptées sur spécification client et selon l’ordinateur cible. Transmettez-nous votre Tech Pack ou les dimensions de l’appareil ; nous confirmons les dimensions finales sur l’échantillon PPS. Aucune dimension fixe n’est prédéfinie pour ce modèle.',
      },
      {
        question: 'Quelles fonctions de port et de voyage offre le RB-BP-001 ?',
        answer:
          'RB-BP-001 dispose d’une poignée latérale pour le transport horizontal ou l’usage en sac à dos, d’une sangle pour valise permettant de le glisser sur la poignée d’une valise à roulettes, ainsi que d’un grand compartiment principal à large ouverture avec compartiment ordinateur et plusieurs poches d’organisation.',
      },
      {
        question: 'Comment le RB-BP-001 est-il chiffré ?',
        answer:
          'Ce modèle est chiffré selon la nomenclature (BOM) sur devis personnalisé, et non proposé avec une fourchette FOB fixe, car le choix du tissu extérieur (polyester déperlant, montée en gamme en nylon en option ou RPET conforme GRS), l’adaptation de la taille et le marquage influencent le coût. Communiquez-nous votre quantité cible et votre Tech Pack pour obtenir un devis et un plan d’échantillonnage.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester déperlant',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  'RB-BP-002': {
    sku: 'RB-BP-002',
    slug: 'waterproof-business-laptop-backpack-rb-bp-002',
    title: 'RB-BP-002 Sac à dos professionnel déperlant minimaliste pour ordinateur portable Taille sur spécification client — Polyester déperlant',
    cardTitle: 'Sac à dos professionnel déperlant minimaliste pour ordinateur portable',
    metaTitle: 'RB-BP-002 Sac à dos déperlant minimaliste pour ordinateur portable | Royalbudd',
    metaDescription:
      'RB-BP-002 Sac à dos professionnel déperlant minimaliste avec poche avant à fermeture éclair, poches latérales et bretelles matelassées. Taille sur spécification client ; 3 coloris ; OEM/ODM.',
    metaKeywords:
      'sac à dos déperlant minimaliste pour ordinateur portable OEM, fabricant de sacs à dos professionnels taille sur spécification client, sac à dos professionnel 3 coloris en marque blanche, fournisseur de sacs à dos à poche avant',
    b2bDescription:
      'RB-BP-002 est un sac à dos professionnel déperlant à la coupe nette, proposé en noir, gris et bleu marine. La poche avant à fermeture éclair, deux poches latérales et des bretelles matelassées accueillent les affaires quotidiennes, tandis que l’enveloppe minimaliste laisse les surfaces de marquage libres pour les logos en marque blanche. Conçu comme une base OEM/ODM à taille adaptable, avec montée en gamme en nylon en option et options RPET conformes GRS pour le tissu extérieur.',
    bodyParagraphs: [
      'RB-BP-002 s’adresse aux navetteurs et aux programmes professionnels qui souhaitent un sac à dos ordonné à façade claire. Une poche avant à fermeture éclair et deux poches latérales pour bouteilles ou petits accessoires complètent le compartiment principal ; la poignée supérieure et les bretelles matelassées facilitent le quotidien.',
      'De série, le tissu extérieur est en polyester déperlant ; une montée en gamme en nylon en option ainsi que du RPET recyclé conforme GRS pour le tissu extérieur ou la doublure sont également disponibles. La taille et le compartiment ordinateur sont adaptés sur spécification client et confirmés avec un échantillon de matière ainsi que sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB-BP-002 (sac à dos professionnel déperlant minimaliste pour ordinateur portable) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations rapides sur le logo, la couleur ou la matière.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries rapides et aux itérations d’échantillons.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Montée en gamme en nylon en option',
        description:
          'Faites passer le tissu extérieur standard en polyester déperlant du RB-BP-002 à un nylon personnalisé au toucher et à la finition de surface différents ; le poids, la couleur et le revêtement sont fixés au PPS avec un échantillon de matière.',
        options: ['Polyester déperlant (standard)', 'Montée en gamme en nylon en option'],
      },
      {
        title: 'Option de tissu RPET conforme GRS',
        description:
          'Passez le tissu extérieur ou la doublure du RB-BP-002 au RPET recyclé conforme GRS tout en conservant la coupe minimaliste et la construction déperlante ; la documentation GRS suit le périmètre de votre commande.',
        options: ['Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Application du logo',
        description:
          'Plaque métallique, sérigraphie, broderie ou patch en caoutchouc sur le panneau avant épuré ; l’emplacement est choisi à l’écart de la ligne de fermeture éclair avant et confirmé sur une épreuve virtuelle.',
        options: ['Plaque métallique', 'Sérigraphie', 'Broderie', 'Patch en caoutchouc'],
      },
      {
        title: 'Harmonisation du coloris et des garnitures',
        description:
          'Les coloris standard sont noir, gris et bleu marine ; les tirettes de fermeture éclair, le passepoil des poches latérales et la doublure peuvent être adaptés à d’autres couleurs de marque à partir de notre bibliothèque d’échantillons.',
        options: ['Noir', 'Gris', 'Bleu marine', 'Coloris spécial'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'Vérification du Tech Pack, maquette 3D et validation du visuel pour RB-BP-002 avant la couture d’un échantillon physique à Jiangmen ; la taille et l’emplacement du logo sont fixés au PPS.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-BP-002' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester déperlant (standard) ; montée en gamme en nylon en option ou RPET recyclé conforme GRS disponible',
      },
      { label: 'Doublure', value: 'Confirmée avec le PPS' },
      { label: 'Fermetures éclair', value: 'Confirmées avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Caractère déperlant',
        value:
          'Tissu extérieur en polyester déperlant selon spécification ; poids du revêtement et valeur d’essai confirmés avec le PPS',
      },
      {
        label: 'Taille et compatibilité ordinateur portable',
        value:
          'Adaptable sur spécification client et selon l’ordinateur cible ; dimensions finales confirmées avec le PPS',
      },
      {
        label: 'Structure et fonction de port',
        value:
          'Panneau avant minimaliste ; poche avant à fermeture éclair ; deux poches latérales ; bretelles matelassées ; poignée supérieure',
      },
      { label: 'Capacité et poids', value: 'Confirmés avec le PPS' },
      { label: 'Couleurs', value: 'Noir, gris, bleu marine' },
      {
        label: 'Conformité et tests',
        value:
          'Tests lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillons en 7–15 jours ouvrés ; Indonésie : 500 pièces dans l’usine agréée en zone franche sous douane, production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelles couleurs sont disponibles pour le RB-BP-002 ?',
        answer:
          'RB-BP-002 est disponible en noir, gris et bleu marine. Une harmonisation de coloris spéciaux pour les tirettes de fermeture éclair, le passepoil et la doublure peut être organisée ; les couleurs finales sont confirmées au PPS sur des échantillons de matière.',
      },
      {
        question: 'Quelles poches extérieures possède le RB-BP-002 ?',
        answer:
          'Il dispose d’une poche avant à fermeture éclair et de deux poches latérales pour bouteilles ou petits accessoires. Le panneau avant minimaliste offre une surface propre pour l’application du logo ; les dimensions des poches s’adaptent à votre Tech Pack.',
      },
      {
        question: 'Le RB-BP-002 peut-il être adapté à nos tailles d’ordinateur portable ?',
        answer:
          'Oui. La taille et les dimensions du compartiment ordinateur sont adaptées sur spécification client et selon l’ordinateur cible. Communiquez-nous les dimensions de l’appareil ou votre Tech Pack ; nous confirmons les dimensions finales sur l’échantillon PPS.',
      },
      {
        question: 'Le RB-BP-002 peut-il utiliser du nylon ou du RPET conforme GRS au lieu du polyester ?',
        answer:
          'Oui. Le polyester déperlant est standard ; la montée en gamme en nylon en option et le RPET recyclé conforme GRS sont disponibles pour le tissu extérieur ou la doublure. Le poids du tissu, le revêtement et la couleur sont confirmés au PPS avec une carte d’échantillons ; le chiffrage fait l’objet d’un devis sur mesure selon la nomenclature (BOM).',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester déperlant',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  'RB-BP-003': {
    sku: 'RB-BP-003',
    slug: 'waterproof-business-laptop-backpack-rb-bp-003',
    title: 'RB-BP-003 Sac à dos professionnel déperlant à rabat pour ordinateur portable Taille sur spécification client — Polyester déperlant',
    cardTitle: 'Sac à dos professionnel déperlant à rabat pour ordinateur portable',
    metaTitle: 'RB-BP-003 Sac à dos professionnel à rabat pour ordinateur portable | Royalbudd',
    metaDescription:
      'RB-BP-003 Sac à dos professionnel déperlant à rabat pour ordinateur portable avec boutons-pression, sangle pour valise et grand rangement multiple à large ouverture. Taille sur spécification client ; OEM/ODM.',
    metaKeywords:
      'sac à dos professionnel à rabat pour ordinateur portable OEM, fabricant de sacs à dos déperlants, sac à dos avec sangle pour valise en marque blanche, fournisseur de sacs à dos à rabat à boutons-pression, sac à dos professionnel minimaliste personnalisé',
    b2bDescription:
      'RB-BP-003 est un sac à dos professionnel minimaliste à rabat pour ordinateur portable, avec rabat avant structuré, fermeture éclair verticale sur l’avant et deux poches latérales. Une sangle pour valise à l’arrière permet de le glisser sur une valise à roulettes, tandis que le compartiment principal à large ouverture et l’organisation multiple accueillent l’ordinateur et le matériel de bureau. Le tissu extérieur standard est le polyester déperlant ; une montée en gamme en nylon en option et un RPET recyclé conforme GRS sont disponibles, et la taille est adaptée sur spécification client.',
    bodyParagraphs: [
      'RB-BP-003 affiche une ligne à rabat avec boutons-pression au-dessus d’un compartiment principal à large ouverture. Une fermeture éclair verticale sur l’avant et deux poches latérales maintiennent la façade ordonnée, tandis que la sangle pour valise à l’arrière fixe le sac à dos sur la poignée d’une valise à roulettes.',
      'La version standard utilise du polyester déperlant ; une montée en gamme en nylon ou du RPET recyclé conforme GRS sont possibles en option pour le tissu extérieur ou la doublure. La couleur du rabat, la finition des boutons-pression, les tirettes de fermeture éclair et le rembourrage des sangles sont personnalisables et confirmés sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB-BP-003 (sac à dos professionnel déperlant à rabat pour ordinateur portable) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations rapides sur le logo, la couleur ou la matière.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries rapides et aux itérations d’échantillons.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Montée en gamme en nylon en option',
        description:
          'Faites passer le RB-BP-003 du polyester déperlant à un tissu extérieur en nylon personnalisé au toucher et à l’éclat de surface différents ; le poids du tissu, la couleur et le revêtement sont validés au PPS sur un échantillon.',
        options: ['Polyester déperlant (standard)', 'Montée en gamme en nylon en option'],
      },
      {
        title: 'Option de tissu RPET conforme GRS',
        description:
          'Fabriquez le tissu extérieur ou la doublure du RB-BP-003 en RPET recyclé conforme GRS tout en conservant la coupe du rabat et la construction déperlante ; la documentation GRS est fournie pour le périmètre de la commande.',
        options: ['Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Rabat, boutons-pression et finition de la quincaillerie',
        description:
          'Adaptez la couleur du rabat avant, la finition des boutons-pression et la couleur de la tirette de fermeture éclair verticale à votre marque ; la forme du rabat et la position des poches sont confirmées sur une maquette 3D.',
        options: ['Couleur du rabat', 'Finition des boutons-pression', 'Couleur de la tirette de fermeture éclair'],
      },
      {
        title: 'Sangle pour valise et fonction de port',
        description:
          'Conservez la sangle pour valise pour la fixation sur valise ; adaptez la couleur de la sangle, la poignée supérieure ou le rembourrage des bretelles pour les programmes travel retail.',
        options: ['Couleur de la sangle pour valise', 'Poignée supérieure', 'Rembourrage des bretelles'],
      },
      {
        title: 'Application du logo',
        description:
          'Plaque métallique, gaufrage ou sérigraphie sur le rabat ou la surface avant épurée ; l’emplacement est vérifié sur une épreuve virtuelle autour des boutons-pression.',
        options: ['Plaque métallique', 'Gaufrage', 'Sérigraphie'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'La géométrie du rabat, la position des boutons-pression et l’agencement du compartiment à large ouverture du RB-BP-003 sont validés numériquement avant la réalisation de l’échantillon physique à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-BP-003' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester déperlant (standard) ; montée en gamme en nylon en option ou RPET recyclé conforme GRS disponible',
      },
      { label: 'Doublure', value: 'Confirmée avec le PPS' },
      { label: 'Fermetures éclair', value: 'Confirmées avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Caractère déperlant',
        value:
          'Tissu extérieur en polyester déperlant selon spécification ; poids du revêtement et valeur d’essai confirmés avec le PPS',
      },
      {
        label: 'Taille et compatibilité ordinateur portable',
        value:
          'Adaptable sur spécification client et selon l’ordinateur cible ; dimensions finales confirmées avec le PPS',
      },
      {
        label: 'Structure et fonction de port',
        value:
          'Forme à rabat avec rabat avant et boutons-pression ; poche avant verticale à fermeture éclair ; deux poches latérales ; sangle pour valise ; compartiment principal à large ouverture avec organiseur multiple',
      },
      { label: 'Capacité et poids', value: 'Confirmés avec le PPS' },
      { label: 'Couleurs', value: 'Noir, gris' },
      { label: 'Quincaillerie', value: 'Boutons-pression et tirettes de fermeture éclair ; finition confirmée avec le PPS' },
      {
        label: 'Conformité et tests',
        value:
          'Tests lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillons en 7–15 jours ouvrés ; Indonésie : 500 pièces dans l’usine agréée en zone franche sous douane, production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'En quoi le RB-BP-003 diffère-t-il d’un sac à dos standard ?',
        answer:
          'RB-BP-003 utilise un rabat supérieur minimaliste à boutons-pression au-dessus d’un compartiment principal à large ouverture avec rangement multiple. Une sangle pour valise à l’arrière permet de le glisser sur la poignée d’une valise à roulettes ; le rabat et la fermeture éclair verticale sur l’avant gardent une silhouette ordonnée.',
      },
      {
        question: 'Le RB-BP-003 s’adapte-t-il à une poignée de valise ?',
        answer:
          'Oui, RB-BP-003 possède une sangle pour valise à l’arrière, conçue pour être glissée sur la poignée d’une valise à roulettes. La couleur et la longueur de la sangle s’adaptent à votre programme voyage et sont confirmées sur l’échantillon PPS.',
      },
      {
        question: 'Quelles couleurs et matières sont proposées pour le RB-BP-003 ?',
        answer:
          'Les coloris standard sont noir et gris, et le tissu extérieur standard est le polyester déperlant. Une montée en gamme en nylon en option et du RPET recyclé conforme GRS sont disponibles ; le poids exact du tissu, le revêtement et la couleur sont confirmés au PPS avec un échantillon de matière.',
      },
      {
        question: 'La taille du RB-BP-003 est-elle adaptable ?',
        answer:
          'Oui. La taille et les dimensions du compartiment ordinateur sont adaptées sur spécification client et selon l’ordinateur cible ; nous confirmons les dimensions finales sur l’échantillon PPS. Le chiffrage fait l’objet d’un devis sur mesure selon la nomenclature (BOM).',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester déperlant',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },
  'RB-BP-004': {
    sku: 'RB-BP-004',
    slug: 'waterproof-business-laptop-backpack-rb-bp-004',
    title: 'RB-BP-004 Sac à dos de navetteur déperlant multi-compartiments pour ordinateur portable Taille sur spécification client — Polyester déperlant',
    cardTitle: 'Sac à dos de navetteur déperlant multi-compartiments pour ordinateur portable',
    metaTitle: 'RB-BP-004 Sac à dos de navetteur multi-compartiments pour ordinateur portable | Royalbudd',
    metaDescription:
      'RB-BP-004 Sac à dos de navetteur multi-compartiments pour ordinateur portable, poches avant 3D à fermeture éclair et grand rangement à large ouverture. Taille sur spécification client ; 5 coloris ; OEM/ODM.',
    metaKeywords:
      'sac à dos de navetteur multi-compartiments OEM, fabricant de sacs à dos professionnels pour ordinateur portable, sac à dos de navetteur 5 coloris en marque blanche, fournisseur de sacs à dos à poche avant 3D à fermeture éclair, sac à dos de navetteur déperlant personnalisé',
    b2bDescription:
      'RB-BP-004 est un sac à dos de navetteur multi-compartiments pour ordinateur portable pensé pour un quotidien organisé : poche avant en relief 3D à fermeture éclair, poches d’organisation supplémentaires sur l’avant, deux poches latérales et compartiment principal à large ouverture. La palette de cinq teintes (noir, rose, gris, blanc cassé et kaki) couvre les programmes d’entreprise, campus et lifestyle ; le tissu extérieur standard en polyester déperlant peut être remplacé par du nylon ou du RPET recyclé conforme GRS, et la taille est adaptée sur spécification client.',
    bodyParagraphs: [
      'RB-BP-004 est destiné aux navetteurs et aux programmes campus qui souhaitent ranger proprement de nombreux petits objets. La poche avant en relief 3D à fermeture éclair, d’autres poches avant à fermeture éclair, deux poches latérales et le compartiment principal à large ouverture avec organiseur multiple créent des zones claires ; une poignée supérieure complète les options de port.',
      'Les cinq coloris standard noir, rose, gris, blanc cassé et kaki sont choisis dans la bibliothèque d’échantillons et peuvent être harmonisés avec les tirettes de fermeture éclair, le passepoil et la doublure. La profondeur de la poche 3D, les séparations intérieures et l’emplacement du logo sont confirmés sur une maquette 3D et sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB-BP-004 (sac à dos de navetteur déperlant multi-compartiments pour ordinateur portable) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations rapides sur le logo, la couleur ou la matière.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries rapides et aux itérations d’échantillons.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Montée en gamme en nylon en option',
        description:
          'Faites passer le tissu extérieur du RB-BP-004 du polyester déperlant à un nylon personnalisé au toucher et au profil de résistance différents ; le poids, la couleur et le revêtement sont validés au PPS.',
        options: ['Polyester déperlant (standard)', 'Montée en gamme en nylon en option'],
      },
      {
        title: 'Option de tissu RPET conforme GRS',
        description:
          'Fabriquez le tissu extérieur ou la doublure du RB-BP-004 en RPET recyclé conforme GRS tout en conservant l’agencement multi-compartiments ; la documentation GRS suit le périmètre de votre commande.',
        options: ['Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Poche avant 3D et agencement multi-compartiments',
        description:
          'Adaptez la poche avant en relief 3D à fermeture éclair, les poches d’organisation supplémentaires et les séparations intérieures à vos besoins pour ordinateur, tablette et accessoires ; les profondeurs des poches sont vérifiées sur l’échantillon.',
        options: ['Poche en relief 3D', 'Séparations intérieures', 'Profondeur des poches latérales'],
      },
      {
        title: 'Harmonisation du coloris et des garnitures',
        description:
          'Choisissez noir, rose, gris, blanc cassé ou kaki en standard, ou validez des coloris spéciaux pour la structure, les tirettes de fermeture éclair, le passepoil des poches latérales et la doublure.',
        options: ['Noir', 'Rose', 'Gris', 'Blanc cassé', 'Kaki', 'Coloris spécial'],
      },
      {
        title: 'Application du logo',
        description:
          'Patch en caoutchouc, plaque métallique, broderie ou sérigraphie sur la poche avant en relief ou le panneau supérieur ; la zone du logo reste dégagée des coutures de fermeture éclair et est confirmée sur une épreuve virtuelle.',
        options: ['Patch en caoutchouc', 'Plaque métallique', 'Broderie', 'Sérigraphie'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'L’agencement multi-compartiments, la profondeur de la poche 3D et l’emplacement du logo du RB-BP-004 sont vérifiés sur une maquette 3D avant la réalisation de l’échantillon physique à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-BP-004' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester déperlant (standard) ; montée en gamme en nylon en option ou RPET recyclé conforme GRS disponible',
      },
      { label: 'Doublure', value: 'Confirmée avec le PPS' },
      { label: 'Fermetures éclair', value: 'Confirmées avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Caractère déperlant',
        value:
          'Tissu extérieur en polyester déperlant selon spécification ; poids du revêtement et valeur d’essai confirmés avec le PPS',
      },
      {
        label: 'Taille et compatibilité ordinateur portable',
        value:
          'Adaptable sur spécification client et selon l’ordinateur cible ; dimensions finales confirmées avec le PPS',
      },
      {
        label: 'Structure et poches',
        value:
          'Poche avant en relief 3D à fermeture éclair ; autres poches avant à fermeture éclair ; deux poches latérales ; compartiment principal à large ouverture avec organiseur multiple ; poignée supérieure',
      },
      { label: 'Capacité et poids', value: 'Confirmés avec le PPS' },
      { label: 'Couleurs', value: 'Noir, rose, gris, blanc cassé, kaki' },
      {
        label: 'Conformité et tests',
        value:
          'Tests lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillons en 7–15 jours ouvrés ; Indonésie : 500 pièces dans l’usine agréée en zone franche sous douane, production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quel agencement de rangement offre le RB-BP-004 ?',
        answer:
          'RB-BP-004 associe une poche avant en relief 3D à fermeture éclair, d’autres poches avant à fermeture éclair, deux poches latérales et un compartiment principal à large ouverture avec organiseur multiple. Les profondeurs et séparations des poches s’adaptent à votre Tech Pack.',
      },
      {
        question: 'Quelles couleurs sont disponibles pour ce sac à dos de navetteur ?',
        answer:
          'Les échantillons standard comprennent noir, rose, gris, blanc cassé et kaki. Une harmonisation de coloris spéciaux pour le tissu extérieur, les tirettes de fermeture éclair, le passepoil des poches latérales et la doublure est possible et confirmée au PPS sur échantillons.',
      },
      {
        question: 'Le RB-BP-004 peut-il être commandé en taille spéciale ?',
        answer:
          'Oui. La taille et les dimensions du compartiment ordinateur sont adaptées sur spécification client et selon l’ordinateur cible ; les dimensions finales sont confirmées sur l’échantillon PPS et le chiffrage fait l’objet d’un devis sur mesure selon la nomenclature (BOM).',
      },
      {
        question: 'Le RB-BP-004 peut-il être fabriqué en matière recyclée ou en nylon ?',
        answer:
          'Le polyester déperlant est standard ; la montée en gamme en nylon en option et le RPET recyclé conforme GRS sont disponibles pour le tissu extérieur ou la doublure. Le poids du tissu et le revêtement sont confirmés au PPS avec un échantillon et documentés par commande.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester déperlant',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  'RB-BP-005': {
    sku: 'RB-BP-005',
    slug: 'waterproof-business-laptop-backpack-rb-bp-005',
    title: 'RB-BP-005 Sac à dos professionnel rolltop déperlant pour ordinateur portable Taille sur spécification client — Polyester déperlant',
    cardTitle: 'Sac à dos professionnel rolltop déperlant pour ordinateur portable',
    metaTitle: 'RB-BP-005 Sac à dos professionnel rolltop pour ordinateur portable | Royalbudd',
    metaDescription:
      'RB-BP-005 Sac à dos professionnel rolltop déperlant pour ordinateur portable avec fermeture à boucle et poches verticales à fermeture éclair pour un accès rapide. Taille sur spécification client ; 5 coloris ; OEM/ODM.',
    metaKeywords:
      'sac à dos professionnel rolltop OEM, fabricant de sacs à dos déperlants pour ordinateur portable, sac à dos rolltop à boucle en marque blanche, fournisseur de sacs à dos à poche verticale à fermeture éclair, sac à dos de navetteur minimaliste personnalisé',
    b2bDescription:
      'RB-BP-005 est un sac à dos professionnel rolltop pour ordinateur portable à la ligne épurée, avec fermeture à boucle et sangle réglable pour la protection contre la pluie, poches verticales à fermeture éclair pour un accès rapide sur l’avant et une silhouette de navetteur profilée. Disponible en bleu marine, vert olive, gris, beige et vieux rose ; le tissu extérieur standard en polyester déperlant peut être remplacé par du nylon ou du RPET recyclé conforme GRS, et la taille est adaptée sur spécification client.',
    bodyParagraphs: [
      'RB-BP-005 associe l’ouverture rolltop extensible à une sangle réglable et une boucle latérale qui protège le contenu de la pluie. Deux poches verticales à fermeture éclair sur l’avant donnent un accès rapide au smartphone, au carnet ou aux documents de voyage ; des bretelles matelassées portent le sac au quotidien.',
      'Les cinq coloris standard bleu marine, vert olive, gris, beige et vieux rose peuvent être harmonisés avec le passepoil, la boucle et la doublure. La hauteur du rolltop, la couleur de la sangle, la profondeur des poches et l’emplacement du logo sont vérifiés sur une maquette 3D et confirmés sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB-BP-005 (sac à dos professionnel rolltop déperlant pour ordinateur portable) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations rapides sur le logo, la couleur ou la matière.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries rapides et aux itérations d’échantillons.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Montée en gamme en nylon en option',
        description:
          'Faites passer le RB-BP-005 du polyester déperlant à un nylon personnalisé à la finition de surface et au profil de résistance différents ; le poids du tissu, la couleur et le revêtement sont confirmés au PPS.',
        options: ['Polyester déperlant (standard)', 'Montée en gamme en nylon en option'],
      },
      {
        title: 'Option de tissu RPET conforme GRS',
        description:
          'Fabriquez le tissu extérieur ou la doublure du RB-BP-005 en RPET recyclé conforme GRS tout en conservant la coupe rolltop et la fermeture à boucle ; la documentation GRS suit le périmètre de la commande.',
        options: ['Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Fermeture rolltop et quincaillerie à boucle',
        description:
          'Harmonisez la hauteur du rolltop, la couleur de la sangle et la finition de la boucle latérale ; l’ouverture enroulée et la boucle sont vérifiées sur une maquette 3D avant le prototypage.',
        options: ['Hauteur du rolltop', 'Couleur de la sangle', 'Finition de la boucle'],
      },
      {
        title: 'Poches verticales à fermeture éclair pour accès rapide',
        description:
          'Conservez les deux poches avant verticales à fermeture éclair ou adaptez leur profondeur et la couleur des tirettes ; des fermetures éclair à spirale inversée ou étanches peuvent être proposées.',
        options: ['Profondeur des poches', 'Couleur des tirettes de fermeture éclair', 'Fermeture éclair étanche'],
      },
      {
        title: 'Harmonisation du coloris et des garnitures',
        description:
          'Les coloris standard sont bleu marine, vert olive, gris, beige et vieux rose ; le passepoil, la boucle et la doublure peuvent être adaptés en couleur à votre collection.',
        options: ['Bleu marine', 'Vert olive', 'Gris', 'Beige', 'Vieux rose', 'Coloris spécial'],
      },
      {
        title: 'Application du logo',
        description:
          'Plaque métallique, sérigraphie ou patch en caoutchouc sur le panneau rolltop ou le bas de la façade ; l’emplacement reste dégagé des fermetures éclair verticales et est vérifié numériquement.',
        options: ['Plaque métallique', 'Sérigraphie', 'Patch en caoutchouc'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-BP-005' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester déperlant (standard) ; montée en gamme en nylon en option ou RPET recyclé conforme GRS disponible',
      },
      { label: 'Doublure', value: 'Confirmée avec le PPS' },
      { label: 'Fermetures éclair', value: 'Confirmées avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Caractère déperlant',
        value:
          'Tissu extérieur en polyester déperlant avec fermeture rolltop à boucle pour la protection contre la pluie ; poids du revêtement et valeur d’essai confirmés avec le PPS',
      },
      {
        label: 'Taille et compatibilité ordinateur portable',
        value:
          'Adaptable sur spécification client et selon l’ordinateur cible ; dimensions finales confirmées avec le PPS',
      },
      {
        label: 'Structure et fonction de port',
        value:
          'Ouverture principale rolltop avec sangle réglable et boucle ; deux poches avant verticales à fermeture éclair pour accès rapide ; bretelles matelassées ; silhouette de navetteur profilée',
      },
      { label: 'Capacité et poids', value: 'Confirmés avec le PPS' },
      { label: 'Couleurs', value: 'Bleu marine, vert olive, gris, beige, vieux rose' },
      {
        label: 'Conformité et tests',
        value:
          'Tests lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillons en 7–15 jours ouvrés ; Indonésie : 500 pièces dans l’usine agréée en zone franche sous douane, production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Comment fonctionne la fermeture rolltop du RB-BP-005 ?',
        answer:
          'Le compartiment principal se ferme par un rabat rolltop sécurisé par une sangle réglable et une boucle, protégeant ainsi le contenu de la pluie. La hauteur d’enroulement, la couleur de la sangle et la finition de la boucle sont définies et confirmées sur l’échantillon.',
      },
      {
        question: 'Quelles poches avant possède le RB-BP-005 ?',
        answer:
          'Il dispose de deux poches avant verticales à fermeture éclair pour un accès rapide au smartphone, au carnet ou aux documents de voyage. La profondeur des poches et la couleur des tirettes de fermeture éclair s’adaptent à votre Tech Pack.',
      },
      {
        question: 'Quelles couleurs sont disponibles pour le sac à dos rolltop ?',
        answer:
          'RB-BP-005 est disponible en bleu marine, vert olive, gris, beige et vieux rose. Une harmonisation de coloris spéciaux pour le tissu, le passepoil et la quincaillerie à boucle est possible et confirmée au PPS.',
      },
      {
        question: 'Le RB-BP-005 peut-il être fabriqué en nylon ou en matière recyclée et en taille spéciale ?',
        answer:
          'Oui. Le polyester déperlant est standard, la montée en gamme en nylon en option et le RPET recyclé conforme GRS sont disponibles ; la taille et les dimensions du compartiment ordinateur sont adaptées sur spécification client. Le chiffrage fait l’objet d’un devis sur mesure selon la nomenclature (BOM).',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester déperlant',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  'RB-BP-006': {
    sku: 'RB-BP-006',
    slug: 'waterproof-business-laptop-backpack-rb-bp-006',
    title: 'RB-BP-006 Sac à dos professionnel vintage angulaire pour ordinateur portable Taille sur spécification client — Similicuir PU vintage (végan)',
    cardTitle: 'Sac à dos professionnel vintage angulaire pour ordinateur portable',
    metaTitle: 'RB-BP-006 Sac à dos professionnel vintage angulaire en similicuir PU végan | Royalbudd',
    metaDescription:
      'RB-BP-006 Sac à dos professionnel vintage angulaire pour ordinateur portable en similicuir PU végan déperlant avec poche avant minimaliste. Taille sur spécification client ; 4 coloris ; option cuir véritable.',
    metaKeywords:
      'sac à dos professionnel vintage OEM, fabricant de sacs à dos en cuir végan pour ordinateur portable, sac à dos angulaire en cuir en marque blanche, fournisseur de sacs à dos avec option cuir véritable, sac à dos en cuir avec poche avant minimaliste',
    b2bDescription:
      'RB-BP-006 est un sac à dos professionnel pour ordinateur portable à la texture vintage, à la silhouette angulaire nette, avec poche avant minimaliste et quatre coloris classiques : noir, marron vintage, brun foncé et espresso. Le similicuir PU végan déperlant standard offre un grain intemporel ; les acheteurs peuvent opter pour une option cuir véritable, un PU microfibre ou une montée en gamme en nylon en option, et la taille est adaptée sur spécification client.',
    bodyParagraphs: [
      'RB-BP-006 mise sur une forme angulaire nette avec poche avant minimaliste, poignée supérieure, deux poches latérales et bretelles matelassées. Le grain du similicuir PU végan d’aspect vintage confère au sac à dos une allure classique pour les programmes professionnels et loisirs.',
      'Outre la version standard en similicuir PU végan déperlant, une option cuir véritable, un PU microfibre et une montée en gamme en nylon en option sont disponibles. Le gaufrage à froid, la marque à chaud, la plaque métallique ou la gravure laser sur le panneau avant épuré sont vérifiés numériquement avant le prototypage et confirmés sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB-BP-006 (sac à dos professionnel vintage angulaire pour ordinateur portable) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations rapides sur le logo, la couleur ou la matière.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries rapides et aux itérations d’échantillons.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Option cuir véritable',
        description:
          'Définissez pour le RB-BP-006 un tissu extérieur en cuir véritable à la place du PU végan standard ; le type de cuir, l’épaisseur et le grain sont choisis au PPS sur échantillons physiques.',
        options: ['Similicuir PU vintage (végan, standard)', 'Option cuir véritable'],
      },
      {
        title: 'PU microfibre',
        description:
          'Choisissez le PU microfibre pour un toucher plus doux et un grain plus profond, tout en conservant la finition déperlante et la coupe vintage angulaire.',
        options: ['PU microfibre'],
      },
      {
        title: 'Montée en gamme en nylon en option',
        description:
          'Passez le tissu extérieur à un nylon personnalisé pour un transport plus léger et plus technique, tout en conservant la silhouette angulaire et l’agencement minimaliste des poches.',
        options: ['Montée en gamme en nylon en option'],
      },
      {
        title: 'Logo et gaufrage',
        description:
          'Gaufrage à froid, marque à chaud, plaque métallique ou gravure laser sur le panneau avant épuré ; la profondeur et l’emplacement du visuel sont vérifiés avant le prototypage.',
        options: ['Gaufrage à froid', 'Marque à chaud', 'Plaque métallique', 'Gravure laser'],
      },
      {
        title: 'Coutures, quincaillerie et doublure',
        description:
          'Harmonisez le fil des coutures décoratives, les tirettes de fermeture éclair et la finition de la quincaillerie métallique avec votre palette de marque ; le tissu et la couleur de la doublure sont confirmés sur l’échantillon PPS.',
        options: ['Couleur du fil de couture', 'Finition de la quincaillerie', 'Tissu de doublure'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'Le grain, les proportions de la silhouette et le gaufrage du logo du RB-BP-006 sont vérifiés numériquement avant la réalisation de l’échantillon physique à Jiangmen.',
        options: ['Mock-up 3D', 'Échantillon de matière', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-BP-006' },
      {
        label: 'Tissu extérieur',
        value:
          'Similicuir PU vintage déperlant (végan, standard) ; option cuir véritable, PU microfibre ou montée en gamme en nylon en option disponible',
      },
      { label: 'Doublure', value: 'Confirmée avec le PPS' },
      { label: 'Fermetures éclair', value: 'Confirmées avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Caractère déperlant',
        value:
          'Similicuir PU vintage végan déperlant selon spécification ; revêtement et valeur d’essai confirmés avec le PPS',
      },
      {
        label: 'Taille et compatibilité ordinateur portable',
        value:
          'Adaptable sur spécification client et selon l’ordinateur cible ; dimensions finales confirmées avec le PPS',
      },
      {
        label: 'Structure et fonction de port',
        value:
          'Silhouette angulaire nette ; poche avant minimaliste ; poignée supérieure ; deux poches latérales ; bretelles matelassées',
      },
      { label: 'Capacité et poids', value: 'Confirmés avec le PPS' },
      { label: 'Couleurs', value: 'Noir, marron vintage, brun foncé, espresso' },
      { label: 'Quincaillerie', value: 'Tirettes de fermeture éclair et quincaillerie ; finition confirmée avec le PPS' },
      {
        label: 'Conformité et tests',
        value:
          'Tests lors du PPS ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillons en 7–15 jours ouvrés ; Indonésie : 500 pièces dans l’usine agréée en zone franche sous douane, production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelles matières en cuir sont disponibles pour le RB-BP-006 ?',
        answer:
          'Le tissu extérieur standard est le similicuir PU vintage végan déperlant. Les acheteurs peuvent choisir une option cuir véritable, un PU microfibre ou une montée en gamme en nylon en option ; l’épaisseur, le grain et la couleur sont confirmés au PPS sur échantillons physiques.',
      },
      {
        question: 'En quelles couleurs le sac à dos professionnel vintage angulaire est-il disponible ?',
        answer:
          'RB-BP-006 est proposé en noir, marron vintage, brun foncé et espresso. Le fil des coutures décoratives, la doublure et la finition de la quincaillerie peuvent être harmonisés selon vos demandes de coloris spéciaux et sont confirmés sur l’échantillon PPS.',
      },
      {
        question: 'Le panneau avant du RB-BP-006 peut-il porter un logo gaufré ?',
        answer:
          'Oui. La poche avant minimaliste et le panneau angulaire net se prêtent au gaufrage à froid, à la marque à chaud, à la plaque métallique ou à la gravure laser. La profondeur et l’emplacement du visuel sont vérifiés numériquement avant le prototypage.',
      },
      {
        question: 'Le RB-BP-006 est-il déperlant et sa taille est-elle adaptable ?',
        answer:
          'Le tissu extérieur standard en similicuir PU vintage végan est déperlant. La taille et les dimensions du compartiment ordinateur sont adaptées sur spécification client et selon l’ordinateur cible ; les dimensions finales sont confirmées sur l’échantillon PPS et le chiffrage fait l’objet d’un devis sur mesure selon la nomenclature (BOM).',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Similicuir PU vintage déperlant (végan)',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  'RB-WM-001': {
    sku: 'RB-WM-001',
    slug: 'womens-laptop-backpack-rb-wm-001',
    title: 'RB-WM-001 Sac à dos professionnel à rabat pour femme avec ordinateur portable Taille sur spécification client — Similicuir PU lisse végan',
    cardTitle: 'Sac à dos professionnel à rabat pour femme avec ordinateur portable',
    metaTitle: 'RB-WM-001 Sac à dos pour ordinateur portable pour femme en similicuir PU végan | Royalbudd',
    metaDescription:
      'RB-WM-001 Sac à dos professionnel à rabat pour femme avec ordinateur portable en similicuir PU lisse végan, fermoir métallique et coupe navetteur soignée. Taille sur spécification client ; 4 coloris.',
    metaKeywords:
      'sac à dos professionnel pour femme OEM, fabricant de sacs à dos en similicuir PU végan, sac à dos à rabat à fermoir métallique en marque blanche, fournisseur de sacs à dos de navetteur minimalistes pour femme, sac à dos pour ordinateur portable de qualité supérieure personnalisé',
    b2bDescription:
      'RB-WM-001 est un sac à dos professionnel à rabat pour femme avec ordinateur portable, de qualité supérieure, doté d’un fermoir métallique sur le rabat, de proportions de navetteur équilibrées et d’un similicuir PU lisse végan standard. La palette de quatre teintes (brun foncé, gris, noir et caramel) convient aux collections professionnelles et commerciales axées mode ; les acheteurs peuvent choisir un cuir microfibre, une montée en gamme en nylon en option ou du RPET conforme GRS pour la doublure ou le tissu extérieur, et la taille est adaptée sur spécification client.',
    bodyParagraphs: [
      'RB-WM-001 s’adresse aux professionnelles qui recherchent un sac à dos de navetteur fin à l’allure de rabat. Le fermoir avant en métal et les coutures décoratives contrastées apportent des accents discrets ; la poignée supérieure et les bretelles réglables sont adaptées au transport quotidien.',
      'De série, le sac est fabriqué en similicuir PU lisse végan ; le cuir microfibre, une montée en gamme en nylon en option ainsi que du RPET recyclé conforme GRS pour la doublure ou le tissu extérieur sont disponibles. La courbe du rabat, la position du fermoir et les proportions de port sont vérifiées sur une maquette 3D et confirmées sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces',
    moqId: '500 pièces',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – développement interne et prototypage rapide',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB-WM-001 (sac à dos professionnel à rabat pour femme avec ordinateur portable) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations rapides sur le logo, la couleur ou la matière.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries rapides et aux itérations d’échantillons.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA/PPh 22.',
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane permet l’importation de matières premières en exonération de droits d’importation et de TVA/PPh 22, ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Cuir microfibre',
        description:
          'Faites passer le RB-WM-001 du similicuir PU lisse végan au cuir microfibre pour un toucher plus souple et un grain plus fin, tout en conservant la silhouette à rabat.',
        options: ['Similicuir PU lisse végan (standard)', 'Cuir microfibre'],
      },
      {
        title: 'Montée en gamme en nylon en option',
        description:
          'Passez le tissu extérieur à un nylon personnalisé pour un sac à dos de navetteur plus léger, tout en conservant la forme du rabat et l’aspect du fermoir métallique.',
        options: ['Montée en gamme en nylon en option'],
      },
      {
        title: 'Doublure RPET conforme GRS / changement de tissu',
        description:
          'Définissez du RPET recyclé conforme GRS pour la doublure ou le tissu extérieur afin d’étayer les allégations de durabilité ; le périmètre de la documentation GRS suit la commande confirmée.',
        options: ['Doublure RPET conforme GRS', 'Tissu extérieur RPET conforme GRS'],
      },
      {
        title: 'Fermoir métallique et quincaillerie du rabat',
        description:
          'Choisissez la finition du fermoir métallique (doré, doré clair, argenté ou gunmetal) et la couleur des coutures décoratives sur le bord du rabat ; les échantillons de quincaillerie sont validés avant la production en série.',
        options: ['Doré', 'Doré clair', 'Argenté', 'Gunmetal'],
      },
      {
        title: 'Application du logo',
        description:
          'Logo métallique, marque à chaud, sérigraphie ou petite plaque métallique sur le rabat ; l’emplacement est vérifié autour du fermoir et confirmé sur une épreuve virtuelle.',
        options: ['Logo métallique', 'Marque à chaud', 'Sérigraphie', 'Plaque métallique'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'La courbe du rabat, la position du fermoir et les proportions de port du RB-WM-001 sont vérifiées sur une maquette 3D avant la réalisation de l’échantillon physique à Jiangmen.',
        options: ['Mock-up 3D', 'Épreuve graphique', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-WM-001' },
      {
        label: 'Tissu extérieur',
        value:
          'Similicuir PU lisse végan (standard) ; cuir microfibre, montée en gamme en nylon en option ou RPET recyclé conforme GRS pour la doublure/tissu extérieur disponibles',
      },
      {
        label: 'Doublure',
        value: 'Confirmée avec le PPS (doublure en RPET recyclé conforme GRS disponible en option)',
      },
      { label: 'Fermetures éclair', value: 'Confirmées avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Caractère déperlant',
        value:
          'Tissu extérieur en similicuir PU lisse végan ; revêtement et valeur d’essai du caractère déperlant confirmés avec le PPS',
      },
      {
        label: 'Taille et compatibilité ordinateur portable',
        value:
          'Adaptable sur spécification client et selon l’ordinateur cible ; dimensions finales confirmées avec le PPS',
      },
      {
        label: 'Structure et fonction de port',
        value:
          'Fermeture à rabat avec fermoir métallique avant ; coutures décoratives contrastées ; silhouette de navetteur élancée ; poignée supérieure ; bretelles réglables',
      },
      { label: 'Capacité et poids', value: 'Confirmés avec le PPS' },
      { label: 'Couleurs', value: 'Brun foncé, gris, noir, caramel' },
      {
        label: 'Quincaillerie',
        value: 'Fermoir métallique avant et tirettes de fermeture éclair ; finition confirmée avec le PPS',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers possibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillons en 7–15 jours ouvrés ; Indonésie : 500 pièces dans l’usine agréée en zone franche sous douane, production en série sous 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et l’approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Qu’est-ce qui fait du RB-WM-001 un sac à dos professionnel pour femme ?',
        answer:
          'RB-WM-001 associe une silhouette de navetteur élancée et un design à rabat avec un fermoir métallique et des coutures décoratives contrastées pour un aspect soigné destiné aux collections professionnelles féminines. Les bretelles et la poignée supérieure sont proportionnées pour un transport quotidien confortable.',
      },
      {
        question: 'De quelle matière est constitué le RB-WM-001 ?',
        answer:
          'Le tissu extérieur standard est un similicuir PU lisse végan. Le cuir microfibre, une montée en gamme en nylon en option ainsi que du RPET recyclé conforme GRS pour la doublure ou le tissu extérieur sont disponibles ; la matière et la couleur exactes sont confirmées au PPS sur échantillons.',
      },
      {
        question: 'Quelles couleurs sont disponibles pour le sac à dos à rabat pour femme ?',
        answer:
          'RB-WM-001 est proposé en brun foncé, gris, noir et caramel. La finition du fermoir métallique (doré, doré clair, argenté ou gunmetal) et la couleur des coutures s’adaptent à votre gamme et sont confirmées sur l’échantillon.',
      },
      {
        question: 'Le RB-WM-001 peut-il être adapté en taille et en doublure ?',
        answer:
          'Oui. La taille et les dimensions du compartiment ordinateur sont adaptées sur spécification client, et la doublure peut être réalisée en RPET recyclé conforme GRS. Les dimensions et matières finales sont fixées sur l’échantillon PPS ; le chiffrage fait l’objet d’un devis sur mesure selon la nomenclature (BOM).',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Similicuir PU lisse végan',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },
};

export default businessProductOverlays;
