import type { FrenchProductOverlay } from '../../../types';

// Groupe C : sacs à dos polyvalents et de voyage — couche de contenu française, 5 produits
// BP26005, RB26003, D26001, RB-RP-001, RB26010
const ID_ORIGIN_BEST_FOR =
  'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane (Kawasan Berikat) de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA (VAT/PPh 22 Exemption). L’inspection finale est réalisée selon AQL 2.5.';

const ID_ORIGIN_TARIFF_NOTE =
  'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane (Kawasan Berikat) permet l’importation de matières premières en exonération de droits d’importation et de TVA (VAT/PPh 22 Exemption), ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.';

export const everydayProductOverlays: Record<string, FrenchProductOverlay> = {
  BP26005: {
    sku: 'BP26005',
    slug: 'professional-unisex-water-resistant',
    title: 'BP26005 Sac à dos unisexe professionnel déperlant 25 L — Polyester enduit PU',
    cardTitle: 'Sac à dos unisexe professionnel déperlant 25 L — Polyester enduit PU',
    metaTitle: 'BP26005 Sac à dos professionnel déperlant 25 L | Royalbudd',
    metaDescription:
      'BP26005 Sac à dos de navetteur professionnel déperlant unisexe, env. 25 L, polyester enduit PU, panneau dorsal rembourré. Échantillon en 7–15 jours ouvrés ; FOB 6,60–9,40 USD.',
    metaKeywords:
      'fabricant OEM sac à dos navetteur déperlant, fabricant sac à dos ordinateur 25 L, sac à dos professionnel unisexe marque blanche, fournisseur sac à dos polyester enduit PU, sac à dos navetteur léger logo personnalisé',
    b2bDescription:
      'BP26005 est un sac à dos de navetteur léger d’environ 25 L pour ordinateur portable et affaires quotidiennes, fabriqué en polyester déperlant enduit PU. Une poche avant zippée, des poches latérales, un panneau dorsal rembourré ainsi que des rivets et fermetures éclair métalliques argentés en font une base OEM pratique pour les besoins quotidiens et les gammes dédiées au bureau moderne.',
    bodyParagraphs: [
      'BP26005 est un sac à dos de navetteur léger pour les trajets domicile-travail et le nécessaire quotidien. Sa capacité d’environ 25 L accueille un ordinateur portable et les effets personnels ; une poche avant zippée et des poches latérales gardent les petits objets à portée de main. Le panneau dorsal rembourré ainsi que les rivets et fermetures éclair métalliques argentés définissent l’allure sobre et professionnelle.',
      'Le tissu extérieur est un polyester déperlant enduit PU ; en option, du RPET recyclé conforme GRS est disponible pour le tissu extérieur ou la doublure. Le grammage de l’enduction, la couleur de la doublure, la housse d’ordinateur assortie et les accessoires sont confirmés par échantillons de tissu et sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 6.6,
      max: 9.4,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard en polyester enduit PU à partir de 200–1 000 pièces ; l’offre finale dépend du grammage de l’enduction, de la doublure, de la marque de fermeture éclair, du procédé de marquage et de l’emballage.',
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
          'Tests de ce sac à dos navetteur 25 L avec enduction personnalisée, couleur de rivets ou dimensions de housse d’ordinateur, en quantités pilotes de 200 pièces avant un lancement saisonnier.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries du segment navetteur et aux modifications du plan de poches.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor: ID_ORIGIN_BEST_FOR,
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote: ID_ORIGIN_TARIFF_NOTE,
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Impression de logo ou plaque métallique sur la poche avant, positionnées à distance des rivets argentés ; l’emplacement est vérifié sur une maquette virtuelle avant le prototypage.',
        options: ['Sérigraphie', 'Plaque métallique', 'Transfert thermique'],
      },
      {
        title: 'Enduction et passage au RPET conforme GRS',
        description:
          'Le tissu extérieur en polyester enduit PU peut être remplacé par du RPET conforme GRS avec une finition déperlante assortie ; le grammage de l’enduction et la couleur sont fixés avec un échantillon de tissu lors du PPS.',
        options: ['Polyester enduit PU', 'Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Poches et housse d’ordinateur',
        description:
          'Adaptez la poche avant zippée et les poches latérales ; ajoutez une housse d’ordinateur rembourrée dont les dimensions sont vérifiées sur l’appareil de référence lors du PPS.',
        options: ['Poche avant zippée', 'Poches latérales', 'Housse d’ordinateur rembourrée'],
      },
      {
        title: 'Accessoires et finitions',
        description:
          'Les rivets et fermetures éclair métalliques argentés avec coutures résistantes font partie de la version standard ; la couleur des accessoires et la marque de fermeture éclair (YKK ou SBS) se définissent selon le marché.',
        options: ['Accessoires argentés', 'Fermeture éclair YKK', 'Fermeture éclair SBS'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'La coupe, le plan de poches et les accessoires sont vérifiés sur une maquette 3D avant la fabrication de l’échantillon physique sous 7–15 jours ouvrés à Jiangmen.',
        options: ['Maquette 3D', 'Validation du visuel', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BP26005' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester avec enduction PU déperlante',
      },
      { label: 'Doublure', value: 'Polyester' },
      {
        label: 'Capacité',
        value:
          'Env. 25 L, adapté à un ordinateur portable et aux affaires quotidiennes (taille maximale d’ordinateur à confirmer avec le PPS)',
      },
      { label: 'Poches', value: 'Poche avant zippée, poches latérales' },
      { label: 'Panneau dorsal', value: 'Panneau dorsal rembourré' },
      { label: 'Accessoires', value: 'Rivets et fermetures éclair métalliques argentés, coutures résistantes' },
      {
        label: 'Dimensions et poids',
        value: 'Mesure et confirmation sur l’échantillon PPS',
      },
      {
        label: 'Coloris',
        value:
          'Gris et noir selon les échantillons de couleur actuels ; autres variantes sur demande',
      },
      {
        label: 'Déperlance',
        value:
          'Enduction PU déperlante ; grammage exact de l’enduction et niveau de test à confirmer avec le PPS',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers disponibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'MOQ 200 pièces ; échantillon en 7–15 jours ouvrés (Jiangmen) ; production en série 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '25 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et la approbation de l’emballage. Les estimations sont disponibles avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelle capacité et quelle compatibilité ordinateur offre le BP26005 ?',
        answer:
          'Le sac à dos offre environ 25 L de rangement pour un ordinateur portable et les affaires quotidiennes. Communiquez-nous les dimensions de votre appareil cible ; nous vérifions l’ajustement de la housse d’ordinateur rembourrée sur l’échantillon.',
      },
      {
        question: 'Quel est le niveau de déperlance du sac à dos navetteur BP26005 ?',
        answer:
          'Il est fabriqué en polyester avec une enduction PU déperlante. Le grammage exact de l’enduction et le niveau de test de déperlance sont confirmés avec un échantillon de tissu lors du PPS.',
      },
      {
        question: 'Le BP26005 peut-il être fabriqué en matériau recyclé ?',
        answer:
          'Oui. Le tissu extérieur en polyester enduit PU ou la doublure en polyester peuvent être remplacés par du RPET conforme GRS tout en conservant la finition déperlante et la coupe ; la documentation GRS est établie pour le volume de votre commande.',
      },
      {
        question: 'Qu’est-ce qui rend le BP26005 adapté aux trajets légers ?',
        answer:
          'Sa capacité d’environ 25 L, son panneau dorsal rembourré, ses poches latérales et sa poche avant zippée couvrent le nécessaire quotidien sans volume superflu. Les rivets et fermetures éclair métalliques argentés sont associés à des coutures résistantes ; le MOQ est de 200 pièces avec une référence FOB de 6,60–9,40 USD par pièce.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester déperlant enduit PU',
      lining: 'Polyester',
      capacity: '25 L (env.)',
      size: '–',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  RB26003: {
    sku: 'RB26003',
    slug: 'custom-nylon-travel',
    title: 'RB26003 Sac de voyage duffel 40 L — Polyester',
    cardTitle: 'Sac de voyage duffel 40 L — Polyester',
    metaTitle: 'RB26003 Sac de voyage duffel 40 L fabricant OEM | Royalbudd',
    metaDescription:
      'RB26003 Sac de voyage duffel 40 L en polyester avec doublure 210D, échantillons de coloris noir et rouge. Échantillon OEM en 7–15 jours ouvrés ; FOB 5,80–8,90 USD.',
    metaKeywords:
      'fabricant OEM sac de voyage duffel 40 L, fabricant sac de voyage duffel léger, sac de voyage duffel nylon marque blanche, fournisseur sac de voyage polyester, sac de voyage duffel personnalisé Chine',
    b2bDescription:
      'RB26003 est un sac de voyage duffel de 40 L en polyester avec doublure en polyester 210D, conçu pour les bagages compacts et les escapades de week-end. Ses 40 L offrent aux marques de voyage et de sport un format duffel moyen pratique ; la fibre du tissu extérieur peut être confirmée en polyester ou en nylon et remplacée lors du PPS par du RPET recyclé conforme GRS.',
    bodyParagraphs: [
      'RB26003 est un sac de voyage duffel de 40 L pour un rangement compact lors des courts séjours et des escapades de week-end. Le tissu extérieur en polyester et la doublure en polyester 210D constituent la base ; les échantillons de couleur actuels sont disponibles en noir et rouge.',
      'Les dimensions extérieures, le poids ainsi que les poignées et sangles sont définis à partir de votre Tech Pack et confirmés sur l’échantillon de pré-production (PPS). Le tissu extérieur peut être remplacé en option par du nylon ou du RPET recyclé conforme GRS ; des tests de conformité pour les programmes jeunesse et sport sont disponibles sur demande.',
    ],
    fobRange: {
      min: 5.8,
      max: 8.9,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard du duffel 40 L en polyester à partir de 200–1 000 pièces ; l’offre finale dépend du tissu confirmé, de la doublure, des poignées et sangles, du procédé de marquage et de l’emballage.',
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
          'Tests de duffels 40 L légers dont la couleur, les poignées et l’emballage doivent être validés rapidement avant une quantité de départ de 200 pièces.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites séries de duffels et aux changements de coloris rapides.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor: ID_ORIGIN_BEST_FOR,
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote: ID_ORIGIN_TARIFF_NOTE,
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Impression de logo, broderie ou étiquette tissée sur le devant ou le panneau d’extrémité du duffel ; le visuel est positionné à distance du curseur de fermeture éclair et des coutures des poignées.',
        options: ['Sérigraphie', 'Broderie', 'Étiquette tissée'],
      },
      {
        title: 'Options de poignées et sangles',
        description:
          'Ajoutez une bande de portage amovible, un enroulement de poignée auto-agrippant ou une couleur de sangle personnalisée selon votre Tech Pack.',
        options: ['Configuration des poignées', 'Bande de portage amovible', 'Couleur de sangle'],
      },
      {
        title: 'Tissu et passage au RPET',
        description:
          'Le tissu extérieur en polyester et la doublure en polyester 210D constituent la version standard. Choisissez polyester, nylon ou RPET conforme GRS et confirmez le tissu avec un échantillon lors du PPS.',
        options: ['Tissu extérieur polyester', 'Tissu extérieur nylon', 'Tissu extérieur/doublure RPET conforme GRS'],
      },
      {
        title: 'Configuration 40 L et variantes de coloris',
        description:
          'Conservez les 40 L prévus ou adaptez à une taille voisine ; les échantillons de couleur actuels sont noir et rouge, les coloris personnalisés sont calés sur échantillons.',
        options: ['Capacité 40 L', 'Noir / rouge', 'Couleur personnalisée'],
      },
      {
        title: 'Conformité et emballage',
        description:
          'Ajoutez des tests de conformité pour les programmes jeunesse et sport et définissez l’emballage en sachet poly, étiquette volante ou carton.',
        options: ['Tests de conformité réglementaire', 'Emballage commercial', 'Étiquette volante'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB26003' },
      {
        label: 'Tissu extérieur',
        value: 'Polyester ; fibre définitive du tissu extérieur à confirmer lors du PPS',
      },
      { label: 'Doublure', value: 'Polyester 210D' },
      { label: 'Capacité', value: '40 L' },
      {
        label: 'Dimensions et poids',
        value: 'Mesure et confirmation sur l’échantillon PPS',
      },
      { label: 'Coloris', value: 'Noir, rouge selon les échantillons de couleur actuels' },
      {
        label: 'Poignées, sangles et accessoires',
        value:
          'Définis par le Tech Pack ; options de fermeture éclair et de sangle YKK/SBS chiffrées sur demande',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers disponibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'MOQ 200 pièces ; échantillon en 7–15 jours ouvrés (Jiangmen) ; production en série 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '20 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et la approbation de l’emballage. Les estimations sont disponibles avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelle capacité offre le sac de voyage duffel RB26003 ?',
        answer:
          'Le duffel offre 40 L pour des bagages de voyage compacts. Les dimensions extérieures et le poids exacts sont mesurés et confirmés sur l’échantillon PPS.',
      },
      {
        question: 'Le RB26003 est-il en nylon ou en polyester ?',
        answer:
          'Le duffel est en polyester avec une doublure en polyester 210D. La fibre du tissu extérieur est confirmée lors du PPS et nous proposons du RPET conforme GRS comme option durable.',
      },
      {
        question: 'Quelles poignées ou sangles sont incluses avec le RB26003 ?',
        answer:
          'La configuration des poignées, la couleur de sangle et la bande de portage amovible sont confirmées à partir de votre Tech Pack et réalisées sur l’échantillon.',
      },
      {
        question: 'Quels sont le MOQ et la référence FOB pour ce duffel 40 L ?',
        answer:
          'Le MOQ est de 200 pièces, le prototypage à Jiangmen prend 7–15 jours ouvrés et la production en série dure 30–55 jours ouvrés après approbation de l’échantillon et acompte. La référence FOB est de 5,80–8,90 USD par pièce ; les quantités à partir de 500 pièces sont fabriquées dans notre usine de production agréée en zone franche sous douane à Java central, en Indonésie (exemptée de la Section 301 américaine).',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester',
      lining: 'Polyester 210D',
      capacity: '40 L',
      size: '–',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  D26001: {
    sku: 'D26001',
    slug: 'gym-bag-duffle',
    title: 'D26001 Sac de sport duffel 28 L — Polyester',
    cardTitle: 'Sac de sport duffel 28 L — Polyester',
    metaTitle: 'D26001 Sac de sport duffel 28 L fabricant OEM | Royalbudd',
    metaDescription:
      'D26001 Sac de sport duffel 28 L en polyester avec doublure 210D, orange/bleu ciel/rose pâle. MOQ 200 pièces ; échantillon en 7–15 jours ouvrés ; FOB 3,00–5,00 USD.',
    metaKeywords:
      'fabricant OEM sac de sport duffel, fabricant sac de sport 28 L, sac de sport polyester marque blanche, fournisseur sac de sport promotionnel, sac de sport logo personnalisé Chine',
    b2bDescription:
      'D26001 est un sac de sport duffel de 28 L en polyester avec doublure en polyester 210D, disponible en orange, bleu ciel et rose pâle. Avec un MOQ de 200 pièces par modèle à Jiangmen et une fourchette de prix indicative de 3,00–5,00 USD, il est positionné pour les réseaux de salles de sport, les programmes promotionnels et les volumes moyens de la distribution sportive ; logo, couleur et emballage sont personnalisés via notre centre R&D de Jiangmen, et une option de doublure RPET conforme GRS est disponible.',
    bodyParagraphs: [
      'D26001 est un sac de sport duffel de 28 L destiné au sport, aux opérations promotionnelles et à la distribution sportive de volume moyen. Le tissu extérieur en polyester et la doublure en polyester 210D sont disponibles en orange, bleu ciel et rose pâle et peuvent être adaptés à votre programme avec logo, variantes de coloris et emballage.',
      'Le MOQ est de 200 pièces par modèle à Jiangmen, en Chine, et de 500 pièces par modèle dans notre usine de production agréée en zone franche sous douane à Java central, en Indonésie ; la fourchette de prix indicative de 3,00–5,00 USD par pièce s’applique aux lots pilotes au centre R&D de Jiangmen. Le tissu extérieur et la doublure peuvent être remplacés en option par du RPET recyclé conforme GRS ; tous les détails sont confirmés sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 3.0,
      max: 5.0,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard (3,00–5,00 USD / pièce) ; l’offre finale dépend de la BOM, de la doublure, du procédé de marquage, de l’emballage et de la quantité commandée.',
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
          'Lots pilotes fitness et promotionnels à partir d’un MOQ de 200 pièces, avec développement rapide des coloris et du logo pour les duffels de sport 28 L à Jiangmen.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux tests promotionnels à partir de 200 pièces et aux gammes multicolores.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – production en série en zone franche sous douane',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor: ID_ORIGIN_BEST_FOR,
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote: ID_ORIGIN_TARIFF_NOTE,
      },
    ],
    customizationOptions: [
      {
        title: 'Application du logo',
        description:
          'Impression de logo, transfert thermique ou patch en caoutchouc sur le devant ou le panneau d’extrémité du duffel ; l’emplacement est vérifié sur la couture avant le prototypage.',
        options: ['Sérigraphie', 'Transfert thermique', 'Patch en caoutchouc'],
      },
      {
        title: 'Variantes de coloris et finitions',
        description:
          'Les échantillons de couleur actuels sont orange, bleu ciel et rose pâle ; harmonisez vos couleurs de marque avec des coloris polyester personnalisés et des finitions contrastées de fermeture éclair ou de sangle.',
        options: ['Orange', 'Bleu ciel', 'Rose pâle', 'Couleur personnalisée'],
      },
      {
        title: 'Options de poignées et sangles',
        description:
          'Définissez le type de poignée, la bande de portage amovible et la couleur des accessoires selon votre Tech Pack.',
        options: ['Configuration des poignées', 'Bande de portage amovible', 'Couleur des accessoires'],
      },
      {
        title: 'Doublure et passage au RPET',
        description:
          'La doublure en polyester 210D est de série ; remplacez le tissu extérieur ou la doublure par du RPET conforme GRS pour les programmes sportifs et promotionnels durables.',
        options: ['Doublure polyester 210D', 'Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Emballage et conformité',
        description:
          'Définissez l’emballage en sachet poly, étiquette volante ou carton ; des tests de conformité peuvent être organisés pour le sport jeunesse et les goodies promotionnels.',
        options: ['Sachet poly / étiquette volante', 'Tests de conformité réglementaire', 'Emballage en carton'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'D26001' },
      { label: 'Tissu extérieur', value: 'Polyester' },
      { label: 'Doublure', value: 'Polyester 210D' },
      { label: 'Capacité', value: '28 L' },
      { label: 'MOQ', value: '200 pièces (Chine) / 500 pièces (Indonésie)' },
      {
        label: 'Dimensions et poids',
        value: 'Mesure et confirmation sur l’échantillon PPS',
      },
      { label: 'Coloris', value: 'Orange, bleu ciel, rose pâle selon les échantillons de couleur actuels' },
      {
        label: 'Poignées, sangles et accessoires',
        value:
          'Définis par le Tech Pack et confirmés lors du PPS ; options de fermeture éclair chiffrées sur demande',
      },
      {
        label: 'Référence FOB',
        value: '3,00–5,00 USD / pièce (référence FOB pour la version standard)',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande ; audits tiers disponibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillon en 7–15 jours ouvrés ; Indonésie : 500 pièces en usine de production agréée en zone franche sous douane, production en série en 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '40 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et la approbation de l’emballage. Les estimations sont disponibles sur demande avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'RPET recyclé conforme GRS en option',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelle capacité et quel MOQ propose le sac de sport duffel D26001 ?',
        answer:
          'Le duffel a une capacité de 28 L et un MOQ Chine de 200 pièces par modèle (Indonésie : 500 pièces dans l’usine de production agréée en zone franche sous douane). Les échantillons sont disponibles en 7–15 jours ouvrés depuis notre site de Jiangmen et la production en série dure 30–55 jours ouvrés après approbation de l’échantillon et acompte.',
      },
      {
        question: 'Quelle fourchette de prix et quels coloris sont disponibles pour le D26001 ?',
        answer:
          'La fourchette FOB indicative est de 3,00–5,00 USD par pièce pour la version standard ; les échantillons de couleur actuels sont orange, bleu ciel et rose pâle. Les coloris et finitions personnalisés peuvent être calés ; le prix final est confirmé sur la base de la BOM.',
      },
      {
        question: 'Le D26001 peut-il être fabriqué en matériau recyclé conforme GRS ?',
        answer:
          'Oui. Le tissu extérieur standard en polyester et la doublure en polyester 210D peuvent être remplacés par du RPET conforme GRS tout en conservant la coupe, les options de coloris et la capacité de 28 L ; la documentation GRS dépend du périmètre de la commande.',
      },
      {
        question: 'Quelles options de personnalisation sont disponibles pour ce sac de sport duffel ?',
        answer:
          'L’impression de logo, le transfert thermique ou les patches en caoutchouc, les variantes de coloris personnalisées, la doublure et l’emballage sont pris en charge. Les détails de poignées, sangles et accessoires sont spécifiés à partir de votre Tech Pack et confirmés sur l’échantillon PPS ; des tests de conformité peuvent être organisés sur demande.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester',
      lining: 'Polyester 210D',
      capacity: '28 L',
      size: '–',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  'RB-RP-001': {
    sku: 'RB-RP-001',
    slug: 'large-capacity-rpet-backpack-rb-rp-001',
    title: 'RB-RP-001 Sac à dos rolltop grand volume en RPET Taille sur spécification client — RPET recyclé conforme GRS',
    cardTitle: 'Sac à dos rolltop grand volume en RPET',
    metaTitle: 'RB-RP-001 Sac à dos rolltop RPET conforme GRS | Royalbudd',
    metaDescription:
      'RB-RP-001 Sac à dos rolltop grand volume en RPET recyclé conforme GRS avec cordon élastique frontal. Taille sur spécification client ; 4 coloris ; OEM/ODM.',
    metaKeywords:
      'fabricant OEM sac à dos rolltop RPET conforme GRS, fabricant sac à dos recyclé, sac à dos navetteur grand volume marque blanche, sac à dos cordon élastique, sac à dos RPET déperlant personnalisé',
    b2bDescription:
      'RB-RP-001 est un sac à dos rolltop grand volume en RPET recyclé conforme GRS, destiné aux navetteurs urbains et aux courts séjours. Un système de cordon élastique sur le devant offre un rangement externe rapide ; la fermeture rolltop s’étend pour les volumes plus importants. Disponible en gris anthracite, bleu pétrole, vert olive et bleu, avec une enduction déperlante écologique et un nylon haute densité déperlant (option Nylon Upgrade) ainsi qu’une taille adaptable.',
    bodyParagraphs: [
      'RB-RP-001 est un sac à dos rolltop grand volume en RPET recyclé conforme GRS pour les marques des segments navetteur urbain, campus et courts séjours.',
      'Le système de cordon élastique sur le devant offre un rangement externe rapide pour une veste ou une bouteille ; l’ouverture rolltop s’étend pour les volumes plus importants. Quatre variantes de coloris sont proposées – gris anthracite, bleu pétrole, vert olive et bleu –, complétées par une enduction déperlante écologique et un nylon haute densité déperlant (option Nylon Upgrade). La taille est adaptée sur spécification client.',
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
          'Prototypage et petites séries pour RB-RP-001 (Sac à dos rolltop grand volume en RPET) depuis Jiangmen, avec des quantités pilotes de 200 pièces et des itérations courtes sur le logo, la couleur ou le matériau.',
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
        bestFor: ID_ORIGIN_BEST_FOR,
        moq: '500 pièces',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote: ID_ORIGIN_TARIFF_NOTE,
      },
    ],
    customizationOptions: [
      {
        title: 'Tissus RPET conformes GRS et variantes de coloris',
        description:
          'RB-RP-001 est fabriqué de série en RPET recyclé conforme GRS ; les coloris gris anthracite, bleu pétrole, vert olive et bleu sont disponibles. La documentation de transaction GRS est fournie pour le périmètre de commande confirmé.',
        options: ['Gris anthracite', 'Bleu pétrole', 'Vert olive', 'Bleu', 'Couleur RPET personnalisée'],
      },
      {
        title: 'Option Nylon Upgrade',
        description:
          'Passage du tissu extérieur à un nylon haute densité déperlant pour une meilleure déperlance et résistance à l’abrasion ; la coupe et le système de cordon restent inchangés.',
        options: ['RPET recyclé conforme GRS (standard)', 'Nylon haute densité déperlant (option Nylon Upgrade)'],
      },
      {
        title: 'Enduction déperlante écologique',
        description:
          'Spécifiez une enduction déperlante écologique sur le tissu RPET pour une meilleure protection contre la pluie ; le type d’enduction, le grammage et l’objectif de test sont confirmés sur échantillons de tissu lors du PPS.',
        options: ['Enduction déperlante écologique', 'Finition standard'],
      },
      {
        title: 'Système de cordon frontal',
        description:
          'La couleur du cordon, son épaisseur et la position des ancrages de sangle sur le panneau avant sont personnalisables ; la tension et la disposition sont vérifiées sur l’échantillon.',
        options: ['Couleur du cordon', 'Épaisseur du cordon', 'Position des ancrages'],
      },
      {
        title: 'Fermeture rolltop et détails de boucle',
        description:
          'La hauteur de la fermeture rolltop, la couleur de la sangle et la finition de la boucle à clipser s’adaptent à votre marque ; le volume rolltop est vérifié dans la maquette 3D.',
        options: ['Hauteur de la fermeture rolltop', 'Couleur de sangle', 'Finition de la boucle'],
      },
      {
        title: 'Logo et validation en échantillonnage virtuel',
        description:
          'Sérigraphie, étiquette tissée, patch en caoutchouc ou broderie sur le panneau rolltop ; le visuel et le placement pour RB-RP-001 sont validés numériquement avant l’échantillon à Jiangmen.',
        options: ['Sérigraphie', 'Étiquette tissée', 'Patch en caoutchouc', 'Broderie'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB-RP-001' },
      {
        label: 'Tissu extérieur',
        value:
          'RPET recyclé conforme GRS (standard) ; option Nylon Upgrade (nylon haute densité déperlant) disponible ; enduction déperlante écologique en option',
      },
      {
        label: 'Taux de recyclé',
        value:
          'RPET recyclé conforme GRS selon spécification ; taux de recyclé et périmètre de la documentation de transaction GRS confirmés par commande',
      },
      { label: 'Doublure', value: 'À confirmer avec le PPS' },
      { label: 'Fermetures éclair', value: 'À confirmer avec le PPS (YKK / SBS proposés sur demande)' },
      {
        label: 'Déperlance',
        value:
          'Enduction déperlante écologique en option ; grammage de l’enduction et valeur de test à confirmer avec le PPS',
      },
      {
        label: 'Taille et capacité',
        value:
          'Adaptable sur spécification client ; corps rolltop grand volume ; dimensions définitives et capacité en litres à confirmer avec le PPS',
      },
      {
        label: 'Structure et poches',
        value:
          'Fermeture principale rolltop avec boucle ; système de cordon élastique frontal ; bretelles rembourrées',
      },
      { label: 'Poids', value: 'À confirmer avec le PPS' },
      { label: 'Coloris', value: 'Gris anthracite, bleu pétrole, vert olive, bleu' },
      {
        label: 'Conformité et tests',
        value:
          'Documentation GRS selon le périmètre de la commande ; tests matériaux conformes aux exigences réglementaires lors du PPS ; tests tiers sur demande ; audits tiers disponibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillon en 7–15 jours ouvrés ; Indonésie : 500 pièces en usine de production agréée en zone franche sous douane, production en série en 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Après approbation du PPS',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et la approbation de l’emballage.',
    },
    compliance: [
      'Documentation GRS selon le périmètre de la commande',
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'Tests tiers sur demande',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Le RB-RP-001 est-il fabriqué en matériau recyclé ?',
        answer:
          'Oui. RB-RP-001 est fabriqué de série en RPET recyclé conforme GRS et non en polyester vierge. Le taux de recyclé et le périmètre de la documentation de transaction GRS sont confirmés par commande lors du PPS.',
      },
      {
        question: 'Quelle est la fonction du cordon frontal sur le RB-RP-001 ?',
        answer:
          'Le système de cordon élastique sur le panneau avant offre un rangement externe rapide pour les objets légers comme une veste de pluie ou une bouteille. La couleur, l’épaisseur et la position des ancrages sont personnalisables et confirmées sur l’échantillon.',
      },
      {
        question: 'Quels coloris et options de déperlance sont proposés ?',
        answer:
          'Disponibles en gris anthracite, bleu pétrole, vert olive et bleu. Une enduction déperlante écologique est disponible ; le tissu extérieur peut passer au nylon haute densité déperlant via l’option Nylon Upgrade. La finition et l’enduction sont confirmées avec des échantillons de tissu lors du PPS.',
      },
      {
        question: 'Le RB-RP-001 peut-il être adapté en taille et en marquage ?',
        answer:
          'Oui. La taille et la capacité sont adaptées sur spécification client ; les logos peuvent être appliqués par sérigraphie, étiquette tissée, patch en caoutchouc ou broderie. Les dimensions définitives et le placement du logo sont fixés sur l’échantillon PPS ; le chiffrage est établi sous forme de devis personnalisé selon la BOM.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'RPET recyclé conforme GRS',
      lining: '–',
      capacity: '–',
      size: 'Taille sur spécification client',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  RB26010: {
    sku: 'RB26010',
    slug: 'waterproof-vacuum-compression-storage-bag-tpu',
    title: 'Sac de rangement à compression sous vide à fermeture éclair étanche — Nylon ripstop TPU',
    cardTitle: 'Sac de rangement à compression sous vide à fermeture éclair étanche — Nylon ripstop TPU',
    metaTitle: 'Sac de rangement à compression sous vide à fermeture éclair étanche | Royalbudd',
    metaDescription:
      'Sac de rangement à compression sous vide en nylon ripstop à stratification TPU double face et fermeture éclair étanche à l’air et à l’eau. OEM/ODM.',
    metaKeywords:
      'fabricant OEM sac de rangement à compression sous vide, fabricant sac de rangement étanche, sac en nylon ripstop marque blanche, fournisseur sac sous vide avec mini-pompe électrique, sac sous vide personnalisé logo',
    b2bDescription:
      'Fabriqué en nylon ripstop haute résistance avec stratification TPU double face et fermeture éclair étanche à l’air et à l’eau, il permet une compression sous vide gain d’espace et une protection contre l’humidité, en option avec une mini-pompe électrique compacte.',
    bodyParagraphs: [
      'RB26010 est un sac de rangement à compression sous vide en nylon ripstop haute résistance avec stratification TPU double face et fermeture éclair haute résistance étanche à l’air et à l’eau. La compression sous vide libère de la place dans les bagages, tandis que la construction étanche à l’air et à l’eau protège le contenu sur tout le pourtour ; une mini-pompe électrique en option facilite l’aspiration de l’air.',
      'Les dimensions et la capacité s’adaptent à vos spécifications pour les programmes OEM/ODM. Les coloris standard sont noir et gris ; des coloris Pantone personnalisés sont disponibles pour les commandes OEM. Le grammage du tissu, l’épaisseur du TPU, la fermeture éclair et les dimensions définitives sont à confirmer sur la base d’échantillons de tissu et sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: null,
    samplingLeadTime: '7–15 jours ouvrés',
    moqChina: '200 pièces / modèle',
    moqId: '500 pièces / modèle',
    originOptions: [
      {
        code: 'CN',
        label: 'Chine · Jiangmen – Royalbudd Bags (Jiangmen) Co., Ltd.',
        badge: 'Développement interne et prototypage rapide',
        bestFor:
          'Prototypage et petites séries pour RB26010 chez Royalbudd Bags (Jiangmen) Co., Ltd. à Jiangmen : MOQ 200 pièces / modèle, évaluation 3D et technique sous 48 heures et échantillons physiques en 7–15 jours ouvrés.',
        moq: '200 pièces / modèle',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen assure la R&D interne, l’évaluation 3D et technique sous 48 heures, le prototypage et les petites séries de qualité.',
      },
      {
        code: 'ID',
        label: 'Indonésie · Java central – PT Playworks Industry Indonesia',
        badge: 'Zone franche sous douane (Kawasan Berikat) · Exempté de la Section 301 américaine',
        bestFor:
          'Production en série pour le marché américain et les commandes commerciales internationales chez PT Playworks Industry Indonesia, notre usine agréée en zone franche sous douane (Kawasan Berikat) à Java central. Statut social : Audit amfori BSCI inopiné (Note B), ID 360-000493-001, valable jusqu’au 2028-06-03 ; MOQ 500 pièces / modèle, production en série en 30–55 jours ouvrés, inspection finale AQL 2.5.',
        moq: '500 pièces / modèle',
        sampling: '7–15 jours ouvrés (échantillons depuis Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais sont exemptées de la Section 301 américaine et ne supportent pas le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane (Kawasan Berikat) permet l’importation de matières premières en exonération de droits d’importation et de TVA (VAT/PPh 22 Exemption), ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.',
      },
    ],
    customizationOptions: [
      {
        title: 'Dimensions et capacité (OEM/ODM)',
        description:
          'Les dimensions et la capacité s’adaptent à votre assortiment et au volume de rangement prévu ; les dimensions définitives sont confirmées sur l’échantillon PPS.',
        options: ['Dimensions personnalisées', 'Capacité personnalisée'],
      },
      {
        title: 'Mini-pompe électrique en option',
        description:
          'RB26010 est compatible avec une mini-pompe électrique en option pour une aspiration de l’air plus rapide ; spécification, type de prise et option d’emballage sont confirmés lors du PPS.',
        options: ['Sac sans pompe', 'En option avec mini-pompe électrique'],
      },
      {
        title: 'Tissu et stratification TPU – variantes de coloris',
        description:
          'La version standard est en nylon ripstop haute résistance avec stratification TPU double face ; noir et gris sont les coloris standard, des coloris Pantone personnalisés sont disponibles pour les commandes OEM et sont calés sur des échantillons physiques lors du PPS.',
        options: ['Noir', 'Gris', 'Couleur Pantone personnalisée'],
      },
      {
        title: 'Fermeture éclair haute résistance étanche à l’air et à l’eau',
        description:
          'Une fermeture éclair haute résistance étanche à l’air et à l’eau fait partie de la version standard ; la couleur du ruban, la tirette et les butées sont confirmées lors du PPS.',
        options: ['Fermeture éclair standard (étanche à l’air et à l’eau)', 'Couleur de ruban personnalisée', 'Tirette personnalisée'],
      },
      {
        title: 'Logo et validation en échantillonnage virtuel',
        description:
          'Impression de logo, transfert thermique ou étiquette tissée sur le panneau avant ; le visuel, la variante de coloris et les dimensions pour RB26010 sont validés sur une maquette virtuelle avant l’échantillon physique à Jiangmen.',
        options: ['Impression de logo', 'Transfert thermique', 'Étiquette tissée', 'Maquette 3D', 'Approbation du PPS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'RB26010' },
      { label: 'Tissu extérieur', value: 'Nylon ripstop haute résistance avec stratification TPU double face' },
      { label: 'Fermeture éclair', value: 'Fermeture éclair haute résistance étanche à l’air et à l’eau' },
      {
        label: 'Fonctions clés',
        value: 'Compression sous vide · Construction étanche à l’air et à l’eau · Mini-pompe électrique en option',
      },
      {
        label: 'Résistance à l’eau',
        value: 'Construction étanche à l’air et à l’eau (test en laboratoire tiers disponible sur demande)',
      },
      { label: 'Doublure', value: 'Sans doublure (face intérieure TPU lisse double face)' },
      {
        label: 'Dimensions / capacité',
        value:
          'Dimensions et capacité adaptables selon les spécifications OEM/ODM ; dimensions définitives confirmées sur l’échantillon PPS',
      },
      { label: 'Coloris', value: 'Noir, gris (coloris Pantone personnalisés disponibles pour OEM)' },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; tests en laboratoire tiers disponibles sur demande ; tests tiers sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces / modèle chez Royalbudd Bags (Jiangmen) Co., Ltd., évaluation 3D et technique sous 48 heures, échantillon en 7–15 jours ouvrés ; Indonésie : 500 pièces / modèle chez PT Playworks Industry Indonesia (usine de production agréée en zone franche sous douane Kawasan Berikat, exemptée de la Section 301 américaine), production en série en 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: 'Emballage à plat / spécification des cartons d’export finalisée selon la commande OEM',
      cartonSize: 'Finalisé selon la commande OEM',
      grossWeight: 'Finalisé selon la commande OEM',
      netWeight: 'Finalisé selon la commande OEM',
      cartonsPer20GP: 'Finalisé selon la commande OEM',
      note: 'Les sacs sont emballés à plat ; la spécification des cartons d’export, les poids et le chargement en conteneur 20GP sont finalisés par commande OEM après approbation du PPS et de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'Tests en laboratoire tiers disponibles sur demande',
      'Usine en Indonésie : Audit amfori BSCI inopiné (Note B), ID 360-000493-001, valable jusqu’au 2028-06-03',
      'Tests tiers sur demande',
    ],
    faqs: [
      {
        question: 'En quels matériaux le sac de rangement à compression sous vide RB26010 est-il fabriqué ?',
        answer:
          'RB26010 est fabriqué en nylon ripstop haute résistance avec stratification TPU double face et fermeture éclair haute résistance étanche à l’air et à l’eau. Le grammage du tissu, l’épaisseur du TPU et la couleur sont confirmés à l’aide d’une fiche d’échantillons de tissu lors du PPS.',
      },
      {
        question: 'Comment fonctionne la compression sous vide sur le RB26010 ?',
        answer:
          'La fermeture éclair étanche à l’air et à l’eau referme le sac pour la compression sous vide ; RB26010 est compatible avec une mini-pompe électrique en option qui aspire l’air. La spécification et le contenu de l’emballage de la pompe sont confirmés lors du PPS.',
      },
      {
        question: 'Le RB26010 est-il entièrement étanche à l’eau ?',
        answer:
          'Oui. La stratification TPU double face et la fermeture éclair étanche à l’air et à l’eau constituent une construction étanche à l’air et à l’eau pour une protection sur tout le pourtour. Un test en laboratoire tiers est disponible sur demande ; le périmètre du test est confirmé par commande.',
      },
      {
        question: 'Quels sont le MOQ et les délais pour le RB26010 ?',
        answer:
          'Le MOQ est de 200 pièces / modèle chez Royalbudd Bags (Jiangmen) Co., Ltd. à Jiangmen, en Chine ; l’évaluation 3D et technique est réalisée sous 48 heures et les échantillons sont produits en 7–15 jours ouvrés. La production en série est assurée chez PT Playworks Industry Indonesia à Java central (usine de production agréée en zone franche sous douane Kawasan Berikat, exemptée de la Section 301 américaine) à partir de 500 pièces / modèle en 30–55 jours ouvrés après approbation de l’échantillon et acompte. Le chiffrage est établi sous forme de devis personnalisé selon la BOM.',
      },
      {
        question: 'Les dimensions, la capacité et les coloris sont-ils personnalisables ?',
        answer:
          'Oui. Les dimensions et la capacité s’adaptent pour les programmes OEM/ODM ; les coloris standard sont noir et gris et des coloris Pantone personnalisés sont disponibles pour OEM. Logo, variantes de coloris et emballage sont confirmés sur une maquette virtuelle avant le prototypage.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces / modèle',
      fabric: 'Nylon ripstop haute résistance avec stratification TPU double face',
      lining: 'Sans doublure (face intérieure TPU lisse double face)',
      capacity: 'Adaptable (OEM/ODM)',
      size: 'Dimensions adaptables (OEM/ODM)',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },
};

export default everydayProductOverlays;
