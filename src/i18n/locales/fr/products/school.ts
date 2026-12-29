import type { FrenchProductOverlay } from '../../../types';

// Sacs à dos scolaires et étudiants : couche de contenu française pour les 5 produits B2B actifs
// BP26004, BB26003, BB26002, BP26006, BP26001
const ID_ORIGIN_BEST_FOR =
  'Programmes en série pour le marché américain et commandes commerciales internationales. La production dans notre usine agréée en zone franche sous douane (Kawasan Berikat) de Java central maintient cette commande hors du supplément de 25 % au titre de la Section 301 américaine ; les tissus, fermetures éclair et accessoires importés entrent dans la zone franche sous douane avec exonération des droits d’importation et de la TVA (VAT/PPh 22 Exemption). L’inspection finale est réalisée selon AQL 2.5.';

const ID_ORIGIN_TARIFF_NOTE =
  'Les exportations depuis l’Indonésie restent soumises au taux de droit NMF de base, mais évitent le supplément de 25 % au titre de la Section 301 américaine. Notre usine agréée en zone franche sous douane (Kawasan Berikat) permet l’importation de matières premières en exonération de droits d’importation et de TVA (VAT/PPh 22 Exemption), ainsi qu’un dédouanement accéléré. Veuillez confirmer le code SH et le traitement douanier avec votre commissionnaire en douane.';

export const schoolProductOverlays: Record<string, FrenchProductOverlay> = {
  BP26004: {
    sku: 'BP26004',
    slug: 'minimalist-unisex-usb',
    title: 'BP26004 Sac à dos scolaire à charge USB 15,6″ — Nylon déperlant',
    cardTitle: 'Sac à dos scolaire à charge USB 15,6″ — Nylon déperlant',
    metaTitle: 'BP26004 Sac à dos scolaire à charge USB 15,6″ | Royalbudd',
    metaDescription:
      'BP26004 Sac à dos scolaire à charge USB : compartiment ordinateur 15,6″, nylon déperlant, bandes réfléchissantes en option, conçu pour répondre aux exigences réglementaires des marchés américain et européen. Échantillon OEM en 7–15 jours ouvrés.',
    metaKeywords:
      'fabricant OEM sac à dos scolaire, fournisseur sac à dos étudiant, sac à dos scolaire avec port USB, sac à dos scolaire conforme aux normes, sac à dos scolaire personnalisé Chine',
    b2bDescription:
      'BP26004 est un sac à dos scolaire léger destiné aux programmes de rentrée scolaire, à la distribution sur les campus et aux opérations promotionnelles. Il associe un compartiment ordinateur rembourré pour appareil 15,6 pouces, un port de charge USB latéral, un organiseur multi-poches et des bandes réfléchissantes en option ; des améliorations ergonomiques du panneau dorsal sont disponibles pour répondre aux cahiers des charges scolaires.',
    bodyParagraphs: [
      'BP26004 est un sac à dos scolaire léger conçu pour les programmes de rentrée scolaire, la distribution sur les campus et les opérations promotionnelles. Il combine un compartiment rembourré pour ordinateur portable jusqu’à 15,6 pouces, un port de charge USB latéral, un organiseur multi-poches et des bandes réfléchissantes en option.',
      'Le tissu extérieur est un nylon déperlant avec enduction PU ; en option, le RPET recyclé conforme GRS, des mousses dorsales ergonomiques, une sangle thoracique et des bandes réfléchissantes à 360° sont disponibles. Toutes les spécifications sont confirmées sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 5.6,
      max: 8.4,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard à partir de 200–1 000 pièces. L’offre finale dépend du tissu confirmé, du procédé de marquage, des tests de conformité et de l’emballage.',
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
          'Lots pilotes, répartitions de coloris par niveau scolaire et développement de marquage pour les appels d’offres scolaires dès 200 pièces depuis Jiangmen.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne. Jiangmen convient aux cycles de développement courts, aux petites séries et aux tests de conformité avant la production en série.',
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
          'Plaque métallique, sérigraphie, broderie ou patch en caoutchouc sur le panneau avant, l’attache latérale ou la sangle de maintien ; l’emplacement est validé sur une maquette virtuelle.',
        options: ['Plaque métallique', 'Sérigraphie', 'Broderie', 'Patch en caoutchouc'],
      },
      {
        title: 'Tirettes de fermeture éclair personnalisées',
        description:
          'Tirettes en plastique ou cordons tissés à la marque, sur fermetures éclair YKK ou SBS, sélectionnées selon votre marché et votre prix cible.',
        options: ['Tirettes à la marque', 'Fermeture éclair YKK', 'Fermeture éclair SBS'],
      },
      {
        title: 'Doublure personnalisée',
        description:
          'Doublure en polyester 210D ou RPET recyclé ; ajoutez un panneau porte-nom imprimé ou une impression d’organiseur de poches pour les programmes scolaires.',
        options: ['Polyester 210D', 'Doublure RPET', 'Panneau porte-nom'],
      },
      {
        title: 'Passage au tissu RPET conforme GRS',
        description:
          'Remplacement du tissu extérieur et de la doublure en nylon déperlant par du RPET recyclé conforme GRS, à coupe et équipement identiques.',
        options: ['Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Validation en échantillonnage virtuel',
        description:
          'Revue du Tech Pack, maquette 3D et validation du placement des visuels, suivies d’un échantillon physique sous 7–15 jours ouvrés depuis Jiangmen avant la coupe de la série.',
        options: ['Maquette 3D', 'Validation du visuel', 'Approbation du PPS'],
      },
      {
        title: 'Sécurité et ergonomie des élèves',
        description:
          'Bandes réfléchissantes, panneau dorsal rembourré en mesh respirant, bretelles ergonomiques et option sangle thoracique conformes aux exigences de sécurité scolaire.',
        options: ['Bandes réfléchissantes', 'Panneau dorsal mesh respirant', 'Sangle thoracique'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BP26004' },
      { label: 'Tissu extérieur', value: 'Nylon déperlant avec enduction PU ; RPET recyclé conforme GRS en option' },
      { label: 'Doublure', value: 'Polyester 210D (RPET recyclé ou doublure scolaire imprimée en option)' },
      { label: 'Fermetures éclair', value: 'SBS standard ; option YKK' },
      {
        label: 'Déperlance',
        value:
          'Finition déperlante pour pluie légère ; test d’éclaboussure classe 3–4, rapport de pression hydrostatique disponible sur demande',
      },
      { label: 'Compartiment ordinateur', value: 'Poche intérieure rembourrée pour ordinateur portable jusqu’à 15,6 pouces ; pochette tablette intérieure' },
      {
        label: 'Ergonomie et sécurité',
        value:
          'Panneau dorsal rembourré et bretelles ergonomiques ; bandes réfléchissantes et sangle thoracique disponibles pour les exigences scolaires',
      },
      {
        label: 'USB et organisation',
        value:
          'Port de charge USB latéral (batterie externe non incluse), organiseur multi-poches et poches latérales pour bouteille',
      },
      { label: 'Capacité', value: '20 L' },
      { label: 'Dimensions et poids', value: '29 × 13 × 43 cm ; 0,62 kg net (version standard)' },
      {
        label: 'Conformité et tests',
        value:
          'Matériaux conçus pour répondre aux exigences réglementaires des marchés américain et européen (tests tiers sur demande) ; RPET recyclé conforme GRS en option ; audits tiers disponibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'Chine : 200 pièces, échantillon en 7–15 jours ouvrés ; Indonésie : 500 pièces en usine de production agréée en zone franche sous douane, production en série en 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 pièces / carton',
      cartonSize: '52 × 38 × 45 cm (valeur provisoire – confirmation après le PPS)',
      grossWeight: '14,5 kg (estimé)',
      netWeight: '13,8 kg (estimé)',
      cartonsPer20GP: '≈ 560 cartons (estimé)',
      note: 'Le nombre de cartons, les dimensions des cartons et les poids sont des valeurs provisoires pour le calcul. Les données d’emballage définitives sont fixées après l’échantillon de pré-production et la approbation de l’emballage.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'Tests tiers sur demande pour les marchés américain et européen',
      'Matériaux sélectionnés pour répondre aux exigences de sécurité applicables aux articles scolaires',
      'RPET recyclé conforme GRS en option',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Vos sacs à dos scolaires répondent-ils aux exigences réglementaires en vigueur sur les marchés américain et européen ?',
        answer:
          'Oui. Ce sac à dos scolaire est conçu pour répondre aux exigences réglementaires applicables aux articles scolaires sur les marchés américain et européen. Des tests tiers et la documentation de conformité peuvent être organisés pour votre marché cible selon les spécifications de la commande.',
      },
      {
        question: 'Ce modèle peut-il être fabriqué avec un tissu recyclé conforme GRS ?',
        answer:
          'Oui. Le tissu extérieur et la doublure peuvent être remplacés par du RPET recyclé conforme GRS, à coupe et équipement identiques. La documentation de transaction GRS est fournie pour le volume de votre commande.',
      },
      {
        question: 'Quel est le MOQ et comment fonctionne la production sur deux sites ?',
        answer:
          'La production en Chine démarre à 200 pièces par modèle, avec un échantillon en 7–15 jours ouvrés depuis Jiangmen. Pour les volumes plus importants, notre usine de production agréée en zone franche sous douane à Java central, en Indonésie, produit à partir de 500 pièces par modèle en 30–55 jours ouvrés après approbation de l’échantillon et acompte, et évite le supplément de 25 % au titre de la Section 301 américaine.',
      },
      {
        question: 'Que comprend la référence FOB pour le BP26004 ?',
        answer:
          'La fourchette indicative de 5,60–8,40 USD par pièce couvre la version standard avec compartiment ordinateur rembourré 15,6 pouces, port de charge USB, doublure en polyester 210D et organiseur multi-poches. Le procédé de marquage, la marque de fermeture éclair, les détails réfléchissants, les tests de conformité, l’emballage et la quantité commandée influencent l’offre finale.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Nylon déperlant',
      lining: 'Polyester 210D',
      capacity: '20 L',
      size: '29 × 13 × 43 cm',
      weight: '0,62 kg',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  BB26003: {
    sku: 'BB26003',
    slug: 'casual-womens-multi-pocket',
    title: 'BB26003 Sac à dos scolaire décontracté pour femme multi-poches ordinateur 15″ — Tissu Oxford et finitions PU',
    cardTitle: 'Sac à dos scolaire décontracté pour femme multi-poches ordinateur 15″ — Tissu Oxford et finitions PU',
    metaTitle: 'BB26003 Sac à dos scolaire pour femme 15″ OEM/ODM | Royalbudd',
    metaDescription:
      'BB26003 Sac à dos scolaire pour femme en tissu Oxford avec accents PU, compartiment pour ordinateur portable 15 pouces, panneau dorsal respirant rembourré. Échantillon en 7–15 jours ouvrés ; FOB 6,80–9,60 USD.',
    metaKeywords:
      'fabricant OEM sac à dos scolaire femme, fabricant sac à dos tissu Oxford, sac à dos ordinateur 15 pouces marque blanche, fournisseur sac à dos scolaire, sac à dos scolaire finitions PU logo personnalisé',
    b2bDescription:
      'BB26003 est un sac à dos scolaire décontracté pour femme, doté de multiples poches pour le quotidien sur le campus. Il associe un tissu Oxford à des accents en cuir PU et convient aux affaires de tous les jours comme aux ordinateurs portables jusqu’à 15 pouces. Le panneau dorsal respirant rembourré, la poche avant zippée et les poches latérales à liseré contrasté offrent aux acheteurs de la distribution scolaire et campus une option de marque blanche pragmatique. Des tests de conformité aux exigences des marchés américain et européen peuvent être commandés par votre intermédiaire pour vos programmes.',
    bodyParagraphs: [
      'BB26003 est un sac à dos scolaire décontracté pour femme en tissu Oxford avec finitions PU, destiné à l’école et au campus. Sa capacité moyenne couvre les besoins quotidiens et les ordinateurs portables jusqu’à 15 pouces ; une poche avant zippée et des poches latérales à liseré contrasté permettent de ranger bouteille, trousse et petits objets.',
      'Le panneau dorsal respirant rembourré est de série ; pour répondre aux exigences scolaires, vous pouvez ajouter un rembourrage en mesh respirant, des bandes réfléchissantes ou une sangle thoracique. Le tissu extérieur Oxford est disponible en beige, bleu et noir, et la doublure en polyester est proposée en option en RPET recyclé conforme GRS. La composition des fibres et la part de PU sont confirmées par une fiche tissu lors de l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 6.8,
      max: 9.6,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard en tissu Oxford et PU à partir de 200–1 000 pièces. L’offre finale dépend de la fibre du tissu extérieur confirmée, de la part de finitions PU, du rembourrage, du procédé de marquage et de l’emballage.',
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
          'Programmes pilotes de rentrée scolaire ainsi que tests de coloris et de marquage pour ce sac à dos femme en tissu Oxford dès 200 pièces depuis Jiangmen avant la haute saison.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux petites commandes de test scolaires et aux changements de coloris à court terme.',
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
          'Broderie, étiquette tissée ou patch en caoutchouc sur le panneau avant en Oxford ou sur l’accent PU ; l’emplacement est vérifié sur une maquette virtuelle avant le prototypage.',
        options: ['Broderie', 'Étiquette tissée', 'Patch en caoutchouc'],
      },
      {
        title: 'Nuancier tissu Oxford et finitions PU',
        description:
          'Les anciens échantillons présentent un blanc cassé avec des détails orange et marron ; les échantillons actuels sont beige, bleu et noir. En fonction de votre palette scolaire, nous composons le tissu extérieur et les finitions PU à partir des fiches tissu.',
        options: ['Couleur tissu extérieur Oxford', 'Couleur finitions PU', 'Surpiqûres contrastées'],
      },
      {
        title: 'Sécurité scolaire et rembourrage dorsal',
        description:
          'Le panneau dorsal respirant rembourré est de série ; pour les exigences de sécurité scolaire, ajoutez un rembourrage en mesh respirant, des bandes réfléchissantes ou une sangle thoracique.',
        options: ['Panneau dorsal mesh respirant', 'Bandes réfléchissantes', 'Sangle thoracique'],
      },
      {
        title: 'Compartiment ordinateur et rangement',
        description:
          'Adaptez le compartiment ordinateur 15 pouces, la poche avant zippée et les poches latérales ; pour les programmes scolaires, nous ajoutons un panneau porte-nom ou une profondeur accrue des poches bouteille.',
        options: ['Compartiment ordinateur 15″', 'Panneau porte-nom', 'Organisation des poches'],
      },
      {
        title: 'Conformité et option RPET',
        description:
          'Faites réaliser des tests de conformité pour votre marché cible et remplacez la doublure en polyester par du RPET recyclé conforme GRS sans modifier la coupe.',
        options: ['Tests matériaux conformes', 'Tests tiers sur demande', 'Tests de sécurité produits', 'Doublure RPET conforme GRS'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BB26003' },
      {
        label: 'Tissu extérieur',
        value:
          'Tissu Oxford avec accents en cuir PU ; fibre exacte à confirmer lors du PPS',
      },
      { label: 'Doublure', value: 'Polyester' },
      {
        label: 'Taille et compatibilité ordinateur',
        value:
          'Capacité moyenne ; adapté aux besoins quotidiens et aux ordinateurs portables jusqu’à 15 pouces (dimensions exactes confirmées avec le PPS)',
      },
      { label: 'Poches', value: 'Poche avant zippée, poches latérales à liseré contrasté' },
      { label: 'Panneau dorsal', value: 'Panneau dorsal respirant rembourré' },
      { label: 'Accessoires', value: 'Fermetures éclair argentées avec tirette' },
      {
        label: 'Coloris',
        value:
          'Beige, bleu et noir (échantillons actuels) ; anciens échantillons en blanc cassé avec détails orange et marron – coloris spéciaux disponibles',
      },
      { label: 'Poids', value: 'À confirmer avec le PPS' },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; tests tiers sur demande selon le marché cible ; doublure RPET conforme GRS en option ; audits tiers disponibles sur demande',
      },
      {
        label: 'MOQ et délais',
        value:
          'MOQ 200 pièces ; échantillon en 7–15 jours ouvrés (Jiangmen) ; production en série 30–55 jours ouvrés après approbation de l’échantillon et acompte',
      },
    ],
    cartonInfo: {
      unitsPerCarton: '30 pièces / carton (estimé)',
      cartonSize: 'Après approbation du PPS',
      grossWeight: 'Après approbation du PPS',
      netWeight: 'Après approbation du PPS',
      cartonsPer20GP: 'Après approbation du PPS',
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et la approbation de l’emballage. Les estimations sont disponibles avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'Tests tiers sur demande pour les marchés américain et européen',
      'Tests de conformité sur demande selon le marché cible',
      'Doublure RPET conforme GRS en option',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Le BB26003 convient-il aux programmes scolaires et universitaires ?',
        answer:
          'Oui. L’organisation à capacité moyenne offre de la place pour le quotidien et les ordinateurs portables jusqu’à 15 pouces, complétée par un panneau dorsal respirant rembourré ainsi que des poches avant et latérales pour bouteilles et trousses. Communiquez-nous vos exigences pour les appels d’offres scolaires ; nous ajoutons alors les panneaux porte-nom et les éléments réfléchissants.',
      },
      {
        question: 'Le BB26003 est-il en tissu Oxford ou en polyester ?',
        answer:
          'Le sac à dos associe un tissu Oxford à des accents en cuir PU. La fibre exacte pour votre commande est confirmée par une fiche tissu lors de l’échantillon de pré-production (PPS).',
      },
      {
        question: 'Le BB26003 peut-il être testé selon les exigences réglementaires des marchés américain et européen ?',
        answer:
          'Oui. Les tests de conformité pour les marchés américain et européen sont réalisés par des laboratoires accrédités pour les produits scolaires et les rapports vous sont délivrés selon les spécifications de la commande. Une doublure en RPET conforme GRS est disponible en option.',
      },
      {
        question: 'Quel est le MOQ pour les commandes de rentrée scolaire du BB26003 ?',
        answer:
          'Le MOQ est de 200 pièces par modèle à Jiangmen, en Chine, et de 500 pièces par modèle dans notre usine de production agréée en zone franche sous douane à Java central, en Indonésie. Les échantillons sont réalisés en 7–15 jours ouvrés après règlement des frais d’échantillonnage et validation des visuels ; la production en série en Indonésie évite le supplément de 25 % au titre de la Section 301 américaine. La référence FOB est de 6,80–9,60 USD par pièce.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Tissu Oxford + finitions PU',
      lining: 'Polyester',
      capacity: 'Compatible ordinateur 15″',
      size: 'Taille moyenne',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  BB26002: {
    sku: 'BB26002',
    slug: 'minimalist-unisex-backpack',
    title: 'BB26002 Sac à dos scolaire rolltop minimaliste — Polyester haute densité',
    cardTitle: 'Sac à dos scolaire rolltop minimaliste — Polyester haute densité',
    metaTitle: 'BB26002 Sac à dos scolaire rolltop minimaliste | Royalbudd',
    metaDescription:
      'BB26002 Sac à dos scolaire rolltop minimaliste en polyester haute densité avec doublure en mesh noir. Aucune poche extérieure. Échantillon en 7–15 jours ouvrés ; FOB 5,90–8,20 USD.',
    metaKeywords:
      'fabricant OEM sac à dos rolltop minimaliste, fabricant sac à dos scolaire, sac à dos sans poche extérieure marque blanche, sac à dos scolaire polyester haute densité, fournisseur sac à dos campus rolltop',
    b2bDescription:
      'BB26002 est un sac à dos scolaire rolltop épuré en polyester haute densité, avec une doublure en mesh noir respirant et une silhouette nette sans poche extérieure. La fermeture rolltop sécurise les livres et le nécessaire quotidien du campus, tandis que la face avant dégagée offre aux marques des segments scolaire et lifestyle un espace pour des impressions de logo grand format ou des étiquettes tissées. Des options de sécurité et de conformité peuvent être ajoutées pour les programmes de rentrée scolaire.',
    bodyParagraphs: [
      'BB26002 est un sac à dos scolaire rolltop volontairement épuré en polyester haute densité, avec une doublure en mesh noir respirant. La silhouette se passe de poches extérieures ; la fermeture rolltop maintient en sécurité livres, classeurs et accessoires de campus et laisse la face avant libre pour des impressions de logo, des étiquettes tissées ou un patch gaufré.',
      'L’échantillon actuel est gris ; d’autres teintes, dont le noir, sont possibles sur demande. Pour les programmes scolaires, vous pouvez ajouter un compartiment ordinateur rembourré, un panneau porte-nom, des bandes réfléchissantes et un rembourrage dorsal en mesh respirant ; la doublure est disponible en option en RPET recyclé conforme GRS et est confirmée lors de l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 5.9,
      max: 8.2,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard du sac à dos rolltop minimaliste à partir de 200–1 000 pièces ; l’offre finale dépend de la qualité du tissu, de la doublure, du procédé de marquage et de l’emballage.',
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
          'Lots pilotes en coupe et confection pour sacs à dos scolaires rolltop, lorsque le placement du logo, la hauteur du rolltop et la doublure exigent des échantillons rapides en quantités de départ de 200 pièces.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient au développement de modèles rolltop de marque blanche avec des adaptations rapides.',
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
          'Impression de logo, étiquette tissée ou patch gaufré sur le panneau avant dégagé ; la surface lisse se prête à des expressions de marque typographiques marquées ou grand format.',
        options: ['Impression de logo', 'Étiquette tissée', 'Patch gaufré'],
      },
      {
        title: 'Silhouette rolltop',
        description:
          'Conservez le design minimaliste sans poche extérieure et la fermeture rolltop, ou adaptez la hauteur du rolltop et la sangle de fermeture selon votre Tech Pack.',
        options: ['Hauteur du rolltop', 'Sangle de fermeture', 'Silhouette minimaliste'],
      },
      {
        title: 'Intérieur en mesh et doublure',
        description:
          'La doublure en mesh noir respirant est de série ; personnalisez la couleur de doublure et ajoutez un compartiment ordinateur rembourré ou un panneau porte-nom pour les programmes scolaires.',
        options: ['Doublure en mesh noir', 'Compartiment ordinateur', 'Panneau porte-nom'],
      },
      {
        title: 'Tissu et passage au RPET',
        description:
          'Conservez le polyester haute densité ou remplacez le tissu extérieur ou la doublure en mesh par du RPET recyclé conforme GRS ; des coloris spéciaux sont disponibles au-delà du gris actuel.',
        options: ['Polyester haute densité', 'Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Sécurité scolaire et équipements complémentaires',
        description:
          'Ajoutez des bandes réfléchissantes, un panneau dorsal rembourré en mesh respirant ou une sangle thoracique pour les exigences de rentrée scolaire ; les tests de conformité sont réalisés selon vos besoins.',
        options: ['Bandes réfléchissantes', 'Panneau dorsal mesh respirant', 'Sangle thoracique'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BB26002' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester haute densité à surface résistante',
      },
      {
        label: 'Intérieur / doublure',
        value: 'Doublure en mesh noir pour la respirabilité et la tenue de forme',
      },
      { label: 'Design', value: 'Silhouette rolltop minimaliste sans poche extérieure' },
      {
        label: 'Dimensions et poids',
        value: 'Mesure et confirmation sur l’échantillon PPS',
      },
      {
        label: 'Coloris',
        value: 'Gris (échantillon actuel) ; autres teintes sur demande',
      },
      {
        label: 'Accessoires et fermeture éclair',
        value: 'À confirmer avec le PPS ; options YKK/SBS proposées sur demande',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande selon le marché cible ; audits tiers disponibles sur demande',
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
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et la approbation de l’emballage. Les estimations sont disponibles sur demande avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'Tests tiers sur demande pour les marchés américain et européen',
      'Tests de conformité sur demande selon le marché cible',
      'RPET recyclé conforme GRS en option',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Le BB26002 possède-t-il des poches extérieures ?',
        answer:
          'Non. Le design ne comporte volontairement aucune poche extérieure afin de laisser la face avant libre pour votre impression de logo, votre étiquette tissée ou votre patch gaufré. À l’intérieur, une doublure en mesh assure la respirabilité et la tenue.',
      },
      {
        question: 'Le BB26002 convient-il aux programmes scolaires ?',
        answer:
          'Oui. La fermeture rolltop et le tissu extérieur en polyester haute densité conviennent aux livres, aux classeurs et au nécessaire quotidien du campus. Pour vos exigences scolaires, nous ajoutons un compartiment ordinateur rembourré, un panneau porte-nom, des bandes réfléchissantes et un rembourrage dorsal en mesh respirant.',
      },
      {
        question: 'Quelles options de coloris sont disponibles pour le BB26002 ?',
        answer:
          'L’échantillon actuel est gris ; d’autres teintes sont possibles sur demande. Votre teinte finale est calée sur la base d’échantillons de tissu et fixée lors du PPS.',
      },
      {
        question: 'Quelles conditions de conformité et de MOQ s’appliquent à ce sac à dos scolaire rolltop ?',
        answer:
          'Le MOQ pour votre commande est de 200 pièces, avec des échantillons en 7–15 jours ouvrés depuis Jiangmen. Les tests de conformité pour les commandes scolaires américaines et européennes sont réalisés sur demande ; les quantités à partir de 500 pièces sont fabriquées dans notre usine de production agréée en zone franche sous douane à Java central, en Indonésie (sans supplément au titre de la Section 301 américaine). La référence FOB pour le BB26002 est de 5,90–8,20 USD par pièce.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester haute densité',
      lining: 'Doublure en mesh noir',
      capacity: '–',
      size: '–',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  BP26006: {
    sku: 'BP26006',
    slug: 'minimalist-womens-roll-top',
    title: 'BP26006 Sac à dos scolaire rolltop minimaliste pour femme 45 × 30 × 15 cm — Polyester déperlant',
    cardTitle: 'Sac à dos scolaire rolltop minimaliste pour femme 45 × 30 × 15 cm — Polyester déperlant',
    metaTitle: 'BP26006 Sac à dos scolaire rolltop 45 × 30 × 15 cm | Royalbudd',
    metaDescription:
      'BP26006 Sac à dos scolaire rolltop pour femme, env. 45 × 30 × 15 cm, polyester déperlant, poches latérales zippées. Échantillon en 7–15 jours ouvrés ; FOB 6,40–9,20 USD.',
    metaKeywords:
      'fabricant OEM sac à dos scolaire rolltop femme, fabricant sac à dos scolaire minimaliste, sac à dos polyester déperlant marque blanche, fournisseur sac à dos poches latérales zippées, sac à dos campus rolltop personnalisé',
    b2bDescription:
      'BP26006 est un sac à dos scolaire rolltop léger pour femme en polyester haute densité déperlant, avec sangle rolltop réglable, deux poches latérales zippées et bretelles rembourrées. Avec environ 45 × 30 × 15 cm, il offre aux acheteurs de la distribution scolaire et campus une silhouette spacieuse et néanmoins légère, que vous pouvez adapter avec du RPET conforme GRS, une doublure personnalisée et des détails de sécurité scolaire.',
    bodyParagraphs: [
      'BP26006 est un sac à dos scolaire rolltop minimaliste pour femme en polyester haute densité déperlant, destiné à l’école, au campus et aux trajets quotidiens. La sangle rolltop réglable ajuste le volume, deux poches latérales zippées accueillent bouteille, trousse ou petits objets, et les bretelles rembourrées soulagent le dos.',
      'Les dimensions sont d’environ 45 × 30 × 15 cm ; la mesure exacte est confirmée sur l’échantillon de pré-production (PPS). Les échantillons de tissu actuels sont disponibles en abricot, rose, bleu et noir ; la doublure en polyester 210D est de série et le tissu extérieur peut être remplacé en option par du RPET recyclé conforme GRS. Pour les programmes scolaires, ajoutez un compartiment ordinateur rembourré, des bandes réfléchissantes et un panneau porte-nom.',
    ],
    fobRange: {
      min: 6.4,
      max: 9.2,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard en polyester déperlant à partir de 200–1 000 pièces ; l’offre finale dépend de la qualité du tissu, de la doublure, du rembourrage, du procédé de marquage et de l’emballage.',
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
          'Programmes scolaires avec sac à dos rolltop femme exigeant des échantillons de confection rapides, des changements de couleur de fil et des ajustements du rembourrage sur des lots de test de 200 pièces.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux lancements rapides de petites séries de modèles rolltop et aux tests de coloris.',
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
          'Impression de logo, étiquette tissée ou patch en caoutchouc sur le panneau rolltop ; la couleur du fil peut être assortie à la doublure ou aux finitions pour un rendu scolaire tonal.',
        options: ['Impression de logo', 'Étiquette tissée', 'Patch en caoutchouc'],
      },
      {
        title: 'Rolltop et poches latérales',
        description:
          'La sangle rolltop réglable et les deux poches latérales zippées sont de série ; adaptez la position des poches et la couleur des fermetures éclair à votre assortiment.',
        options: ['Sangle rolltop', 'Deux fermetures éclair latérales', 'Couleur des fermetures éclair'],
      },
      {
        title: 'Tissu déperlant et RPET',
        description:
          'Conservez le polyester haute densité déperlant ou passez au RPET recyclé conforme GRS sans modifier la coupe ; des coloris spéciaux sont possibles à partir des échantillons abricot, rose, bleu et noir.',
        options: ['Polyester haute densité', 'Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Doublure et rembourrage scolaire',
        description:
          'La doublure en polyester 210D est de série ; redéfinissez la couleur de doublure et ajoutez pour les exigences scolaires un compartiment ordinateur rembourré, un panneau dorsal en mesh respirant ou des bretelles rembourrées.',
        options: ['Doublure polyester 210D', 'Compartiment ordinateur', 'Panneau dorsal mesh respirant'],
      },
      {
        title: 'Sécurité et tests de conformité',
        description:
          'Ajoutez des bandes réfléchissantes et des panneaux porte-nom pour les appels d’offres scolaires ; les tests de conformité sont réalisés selon le marché cible.',
        options: ['Bandes réfléchissantes', 'Panneau porte-nom', 'Tests de conformité réglementaire'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BP26006' },
      { label: 'Tissu extérieur', value: 'Polyester haute densité avec finition déperlante' },
      { label: 'Doublure', value: 'Polyester 210D' },
      {
        label: 'Dimensions',
        value: 'Env. 45 × 30 × 15 cm (estimé ; dimensions définitives confirmées avec le PPS)',
      },
      {
        label: 'Poids',
        value: 'Construction légère (poids exact non communiqué – à confirmer avec le PPS)',
      },
      {
        label: 'Fermeture et poches',
        value: 'Fermeture rolltop avec sangle réglable, deux poches latérales zippées',
      },
      { label: 'Bretelles', value: 'Bretelles rembourrées' },
      {
        label: 'Coloris',
        value: 'Abricot, rose, bleu, noir (échantillons actuels) ; coloris spéciaux disponibles',
      },
      {
        label: 'Accessoires et fermeture éclair',
        value: 'Options YKK/SBS proposées sur demande ; à confirmer avec le PPS',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande selon le marché cible ; audits tiers disponibles sur demande',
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
      'Tests tiers sur demande pour les marchés américain et européen',
      'Tests de conformité sur demande selon le marché cible',
      'RPET recyclé conforme GRS en option pour le tissu extérieur ou la doublure',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelles sont les dimensions du sac à dos rolltop BP26006 ?',
        answer:
          'Le sac à dos mesure environ 45 × 30 × 15 cm (estimé). Nous mesurons votre échantillon final et vous confirmons les dimensions ainsi que les marges de couture lors du PPS.',
      },
      {
        question: 'Le BP26006 peut-il être utilisé pour les gammes scolaires et campus ?',
        answer:
          'Oui. Le corps rolltop spacieux accueille livres, classeurs et le nécessaire quotidien. Pour vos programmes scolaires, nous ajoutons un compartiment ordinateur rembourré, des bandes réfléchissantes, un panneau porte-nom et un rembourrage dorsal en mesh respirant.',
      },
      {
        question: 'Le BP26006 utilise-t-il un matériau déperlant ?',
        answer:
          'Il utilise un polyester haute densité avec finition déperlante et une doublure en polyester 210D. Pour les gammes durables, vous pouvez remplacer le tissu extérieur ou la doublure par du RPET recyclé conforme GRS ; l’échantillon de tissu est confirmé lors du PPS.',
      },
      {
        question: 'Quels sont le MOQ et les options de conformité pour ce sac à dos rolltop ?',
        answer:
          'Le MOQ est de 200 pièces et les échantillons vous sont livrés en 7–15 jours ouvrés depuis Jiangmen. Les tests de conformité pour les commandes scolaires américaines et européennes sont réalisés sur demande ; les quantités à partir de 500 pièces sont fabriquées dans notre usine de production agréée en zone franche sous douane à Java central, en Indonésie (sans supplément au titre de la Section 301 américaine). La référence FOB pour le BP26006 est de 6,40–9,20 USD par pièce.',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester haute densité déperlant',
      lining: 'Polyester 210D',
      capacity: '–',
      size: '45 × 30 × 15 cm (env.)',
      weight: 'Poids léger',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },

  BP26001: {
    sku: 'BP26001',
    slug: 'minimalist-womens-multi-pocket',
    title: 'BP26001 Sac à dos scolaire pour femme multi-poches 18 × 12 × 7″ — Polyester déperlant',
    cardTitle: 'Sac à dos scolaire pour femme multi-poches 18 × 12 × 7″ — Polyester déperlant',
    metaTitle: 'BP26001 Sac à dos scolaire pour femme multi-poches | Royalbudd',
    metaDescription:
      'BP26001 Sac à dos scolaire pour femme multi-poches, env. 18 × 12 × 7″, polyester déperlant, poche avant zippée et poches en mesh. Échantillon en 7–15 jours ouvrés ; FOB 5,80–8,60 USD.',
    metaKeywords:
      'fabricant OEM sac à dos scolaire femme multi-poches, fabricant sac à dos polyester déperlant, sac à dos rentrée scolaire marque blanche, fournisseur sac à dos poches latérales mesh, sac à dos scolaire logo personnalisé',
    b2bDescription:
      'BP26001 est un sac à dos scolaire pour femme multi-poches en polyester haute densité déperlant, d’environ 18 × 12 × 7 pouces, doté d’une poche avant zippée, de poches latérales en mesh, de tirettes de fermeture éclair triangulaires, de bretelles rembourrées et d’une poignée de portage supérieure. Son organisation de poches pratique en fait un solide candidat à la marque blanche pour les collections de rentrée scolaire et les programmes de distribution sur les campus, que vous pouvez personnaliser avec logo, coloris et détails de sécurité scolaire.',
    bodyParagraphs: [
      'BP26001 est un sac à dos scolaire pour femme multi-poches en polyester haute densité déperlant, au format d’environ 18 × 12 × 7 pouces (env. 45,7 × 30,5 × 17,8 cm). Une poche avant zippée et des poches latérales en mesh accueillent bouteille, trousse et nécessaire quotidien ; les tirettes de fermeture éclair triangulaires, les bretelles rembourrées et la poignée supérieure facilitent la manipulation.',
      'Les échantillons de tissu actuels sont disponibles en abricot, gris, crème et noir ; des coloris spéciaux, dont le rose poudré, sont possibles. Le tissu extérieur conserve sa finition déperlante même avec des coloris personnalisés ; pour les programmes scolaires durables, remplacez en option le tissu extérieur ou la doublure par du RPET recyclé conforme GRS. Les dimensions définitives et le tissu de doublure sont confirmés sur l’échantillon de pré-production (PPS).',
    ],
    fobRange: {
      min: 5.8,
      max: 8.6,
      currency: 'USD',
      unit: 'pièces',
      basis: 'FOB Shenzhen / Jiangmen',
      note: 'Fourchette de référence pour la version standard en polyester déperlant à partir de 200–1 000 pièces ; l’offre finale dépend de la qualité du tissu, de la doublure, du procédé de marquage et de l’emballage.',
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
          'Lots pilotes de rentrée scolaire et harmonisation des coloris pour ce sac à dos femme multi-poches, fabriqué rapidement à partir de 200 pièces à Jiangmen.',
        moq: '200 pièces',
        sampling: '7–15 jours ouvrés (R&D Jiangmen)',
        production: '30–55 jours ouvrés',
        tariffNote:
          'Les marchandises d’origine chinoise sont soumises aux droits de douane NMF standards aux États-Unis et dans l’Union européenne ; Jiangmen convient aux modifications de l’organisation des poches et aux petites commandes de test scolaires.',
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
          'Impression de logo, étiquette tissée ou patch sur la poche avant ; les coloris rose poudré, abricot, crème, gris et noir sont harmonisés avec votre palette scolaire.',
        options: ['Impression de logo', 'Étiquette tissée', 'Patch'],
      },
      {
        title: 'Organisation multi-poches',
        description:
          'Adaptez la profondeur de la poche avant et la hauteur des poches latérales en mesh pour bouteilles, trousses ou boîtes à repas ; les emplacements sont validés sur une maquette 3D.',
        options: ['Poche avant zippée', 'Poches latérales en mesh', 'Dimensions des poches'],
      },
      {
        title: 'Portage rembourré et sécurité',
        description:
          'Les bretelles rembourrées et la poignée supérieure sont de série ; pour les exigences de sécurité scolaire, ajoutez un panneau dorsal en mesh respirant, des bandes réfléchissantes ou une sangle thoracique.',
        options: ['Bretelles rembourrées', 'Panneau dorsal mesh respirant', 'Bandes réfléchissantes'],
      },
      {
        title: 'Tissu, coloris et RPET',
        description:
          'Polyester haute densité déperlant en coloris spéciaux ; pour les programmes scolaires durables, remplacez le tissu extérieur ou la doublure par du RPET recyclé conforme GRS.',
        options: ['Polyester haute densité', 'Tissu extérieur RPET conforme GRS', 'Doublure RPET conforme GRS'],
      },
      {
        title: 'Intérieur et conformité',
        description:
          'Ajoutez un compartiment rembourré pour ordinateur portable ou tablette ainsi qu’un panneau porte-nom ; les tests de conformité sont réalisés selon le marché cible.',
        options: ['Compartiment ordinateur', 'Panneau porte-nom', 'Tests de conformité réglementaire'],
      },
    ],
    b2bSpecs: [
      { label: 'Modèle / SKU', value: 'BP26001' },
      {
        label: 'Tissu extérieur',
        value:
          'Polyester haute densité avec finition déperlante',
      },
      { label: 'Doublure', value: 'À confirmer avec le PPS' },
      {
        label: 'Dimensions',
        value: 'Env. 18 × 12 × 7 pouces (H × L × P), ≈ 45,7 × 30,5 × 17,8 cm',
      },
      { label: 'Poches', value: 'Poche avant zippée, poches latérales en mesh' },
      {
        label: 'Fonctions de portage',
        value: 'Tirettes de fermeture éclair triangulaires, bretelles rembourrées, poignée supérieure',
      },
      { label: 'Poids', value: 'À confirmer avec le PPS' },
      {
        label: 'Coloris',
        value: 'Abricot, gris, crème, noir (échantillons actuels) ; rose poudré et autres coloris spéciaux disponibles',
      },
      {
        label: 'Accessoires et fermeture éclair',
        value: 'Tirettes triangulaires ; marque de fermeture éclair après approbation du PPS, options proposées sur demande',
      },
      {
        label: 'Conformité et tests',
        value:
          'Tests matériaux conformes aux exigences réglementaires lors du PPS ; RPET recyclé conforme GRS en option ; tests tiers sur demande selon le marché cible ; audits tiers disponibles sur demande',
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
      note: 'Les dimensions des cartons, les poids et le chargement en conteneur 20GP sont confirmés après le PPS et la approbation de l’emballage. Les estimations sont disponibles sur demande avec le devis.',
    },
    compliance: [
      'Tests matériaux conformes aux exigences réglementaires lors du PPS',
      'Tests tiers sur demande pour les marchés américain et européen',
      'Tests de conformité sur demande selon le marché cible',
      'RPET recyclé conforme GRS en option',
      'Matières conformes GRS et tests tiers disponibles sur demande',
    ],
    faqs: [
      {
        question: 'Quelle est la taille du sac à dos femme BP26001 ?',
        answer:
          'Le sac à dos mesure environ 18 pouces de hauteur × 12 pouces de largeur × 7 pouces de profondeur (environ 45,7 × 30,5 × 17,8 cm). Les dimensions définitives et les tolérances des poches vous sont confirmées sur l’échantillon PPS.',
      },
      {
        question: 'Quelles poches et fonctions de portage comprend le BP26001 ?',
        answer:
          'Il dispose d’une poche avant zippée, de poches latérales en mesh, de tirettes de fermeture éclair triangulaires, de bretelles rembourrées et d’une poignée supérieure. L’organisation des poches est pensée pour les bouteilles, les trousses et le nécessaire quotidien, et peut être adaptée à votre assortiment.',
      },
      {
        question: 'Le BP26001 peut-il être commandé avec des fonctions de sécurité scolaire ?',
        answer:
          'Oui. Pour les programmes scolaires et campus, nous ajoutons des bandes réfléchissantes, un panneau dorsal rembourré en mesh respirant, une sangle thoracique et un panneau porte-nom, et réalisons les tests de conformité pour votre marché cible.',
      },
      {
        question: 'Quels sont le MOQ et la référence FOB pour le BP26001 ?',
        answer:
          'Le MOQ pour votre commande est de 200 pièces par coloris/design, les échantillons vous sont livrés en 7–15 jours ouvrés depuis Jiangmen et la production en série dure 30–55 jours ouvrés après approbation de l’échantillon et acompte. La référence FOB pour le BP26001 est de 5,80–8,60 USD par pièce ; les quantités scolaires à partir de 500 pièces sont fabriquées dans notre usine de production agréée en zone franche sous douane à Java central, en Indonésie (sans supplément au titre de la Section 301 américaine).',
      },
    ],
    quickSpecs: {
      moq: '200 pièces',
      fabric: 'Polyester haute densité déperlant',
      lining: '–',
      capacity: '–',
      size: '18 × 12 × 7″ (env.)',
      weight: '–',
      sampleTime: '7–15 jours ouvrés',
      leadTime: '30–55 jours ouvrés',
    },
  },
};

export default schoolProductOverlays;
