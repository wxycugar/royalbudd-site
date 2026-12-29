import type { CategoryDef } from '../../../data/categories';

// Cette itération ouvre uniquement les trois catégories principales en français ;
// les catégories complémentaires et sous-catégories ne génèrent pas de pages françaises
export const FR_CATEGORY_DEFS: CategoryDef[] = [
  {
    slug: 'business-backpacks',
    title: 'Sacs à dos professionnels',
    subtitle: 'Sacs à dos professionnels antivol et pour ordinateur portable',
    cardDescription:
      'Sacs à dos professionnels antivol avec compartiment pour ordinateur portable et rembourrage amortissant, pour programmes d’entreprise, marques de distribution et trajet quotidien.',
    cardTag: 'Catégorie principale',
    group: 'core',
    intro:
      'Sacs à dos professionnels OEM/ODM pour programmes d’entreprise, marques de distribution et navetteurs. La R&D interne et le prototypage rapide sont réalisés sur le site de Jiangmen, la production en série évolutive dans notre usine de production sous douane agréée à Java central, en Indonésie.',
    metaTitle: 'Fabricant OEM/ODM de sacs à dos professionnels | Royalbudd',
    metaDescription:
      'Sacs à dos professionnels OEM en nylon balistique 1680D ou RPET recyclé conforme GRS avec compartiment informatique amortissant. R&D interne à Jiangmen, échantillons en 7–15 jours ouvrés, MOQ 200 pièces.',
    children: [],
  },
  {
    slug: 'school-backpacks',
    title: 'Sacs à dos scolaires et étudiants',
    subtitle: 'Sacs à dos ergonomiques et conformes aux exigences réglementaires',
    cardDescription:
      'Sacs à dos scolaires ergonomiques avec bandes réfléchissantes, dos rembourré et matières conformes aux exigences réglementaires des marchés cibles.',
    cardTag: 'Catégorie principale',
    group: 'core',
    intro:
      'Sacs à dos scolaires et étudiants OEM/ODM conçus autour d’un soutien dorsal ergonomique, de la sécurité réfléchissante et de matières conformes aux exigences réglementaires des marchés cibles.',
    metaTitle: 'Fabricant OEM de sacs à dos scolaires et étudiants | Royalbudd',
    metaDescription:
      'Sacs à dos scolaires OEM avec dos ergonomique, bandes réfléchissantes et matières conformes aux exigences réglementaires des marchés cibles. R&D interne à Jiangmen, échantillons en 7–15 jours ouvrés, MOQ 200 pièces.',
    children: [],
  },
  {
    slug: 'everyday-travel-backpacks',
    title: 'Sacs à dos quotidiens et de voyage',
    subtitle: 'Sacs décontractés, roll-top, à roulettes et de voyage',
    cardDescription:
      'Sacs à dos décontractés, roll-top, à roulettes et sacs de voyage pour les besoins quotidiens et les courts séjours.',
    cardTag: 'Catégorie principale',
    group: 'core',
    intro:
      'Sacs à dos quotidiens et de voyage OEM/ODM — des modèles décontractés épurés et roll-top aux sacs à dos à roulettes compatibles cabine et aux sacs de voyage pour marques, distributeurs et commerce de détail en zone de voyage.',
    metaTitle: 'Fabricant OEM de sacs à dos quotidiens et de voyage | Royalbudd',
    metaDescription:
      'Sacs à dos quotidiens et de voyage OEM en polyester enduit déperlant : modèles décontractés, roll-top, à roulettes et sacs de voyage. R&D interne à Jiangmen, échantillons en 7–15 jours ouvrés, MOQ 200 pièces.',
    children: [],
  },
];

export default FR_CATEGORY_DEFS;
