// 统一规范化类目注册表（URL 全小写短横线）
// 所有导航、侧边栏、面包屑、产品列表页均以此为唯一来源

export type CategoryGroup = 'core' | 'supporting' | 'secondary';

export interface CategoryChild {
  slug: string;
  title: string;
}

export interface CategoryDef {
  slug: string;
  title: string;
  /** 可选：分类页 H1；未设置时回退到 title（导航仍使用 title） */
  h1?: string;
  subtitle: string;
  cardDescription: string;
  cardTag: string;
  group: CategoryGroup;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  children: CategoryChild[];
}

export const CATEGORY_DEFS: CategoryDef[] = [
  {
    slug: 'business-backpacks',
    title: 'Business Backpacks',
    h1: 'Business Backpacks',
    subtitle: 'Anti-Theft & Laptop Business Packs',
    cardDescription: 'Anti-theft laptop backpacks, executive business packs and commuter styles with shockproof laptop compartments.',
    cardTag: 'Core Pillar',
    group: 'core',
    intro: 'OEM/ODM business backpacks engineered for corporate programs, retail labels and daily commuters — developed at our Jiangmen R&D hub and mass-produced at our bonded manufacturing facility in Central Java, Indonesia.',
    metaTitle: 'Business Backpacks OEM/ODM Factory | Royalbudd',
    metaDescription: 'Custom logo business backpacks with padded laptop compartments and anti-theft pockets. 1680D ballistic nylon or GRS RPET; 200 pcs MOQ, 7–15-day samples.',
    children: [],
  },
  {
    slug: 'school-backpacks',
    title: 'School & Student Backpacks',
    h1: 'Backpacks for School & Students',
    subtitle: 'Ergonomic & Compliance-Ready Student Bags',
    cardDescription: 'Ergonomic school backpacks with reflective strips, padded back systems and CPSIA, REACH & EN71-ready materials.',
    cardTag: 'Core Pillar',
    group: 'core',
    intro: 'OEM/ODM school and student backpacks built around ergonomic back support, reflective safety and CPSIA, REACH and EN71 compliance requirements for global school and retail buyers.',
    metaTitle: 'Backpacks for School OEM Manufacturer | Royalbudd',
    metaDescription: 'Wholesale school backpacks with ergonomic back support, reflective strips and compliance-ready materials for EU and US schools. 200 pcs MOQ; 7–15-day samples.',
    children: [],
  },
  {
    slug: 'everyday-travel-backpacks',
    title: 'Everyday & Travel Backpacks',
    h1: 'Waterproof Backpacks for Everyday & Travel',
    subtitle: 'Casual, Roll-Top, Rolling & Travel Packs',
    cardDescription: 'Casual daypacks, roll-top commuters, rolling backpacks and travel duffels for daily carry and short-haul travel.',
    cardTag: 'Core Pillar',
    group: 'core',
    intro: 'OEM/ODM everyday and travel backpacks — from minimalist casual daypacks and roll-tops to carry-on rolling backpacks and travel duffels — built for brands, distributors and travel retail.',
    metaTitle: 'Waterproof Backpack OEM/ODM Factory | Royalbudd',
    metaDescription: 'Custom waterproof backpack and travel duffel bags in water-resistant polyester: roll-top, commuter and 40L duffels. 200 pcs MOQ, 7–15-day samples.',
    children: [],
  },
  {
    slug: 'laptop-briefcases',
    title: 'Laptop Briefcases',
    subtitle: 'Laptop Sleeves, Totes & Briefcases',
    cardDescription: 'Padded laptop sleeves, quilted totes and business briefcases for corporate and retail programs.',
    cardTag: 'Supporting Category',
    group: 'supporting',
    intro: 'OEM/ODM laptop briefcases, sleeves and business totes with padded device protection and private-label finishing.',
    metaTitle: 'Laptop Briefcases & Sleeves OEM Manufacturer | Royalbudd',
    metaDescription: 'OEM/ODM laptop briefcases, sleeves and totes with padded laptop protection. Jiangmen, China original R&D, 7–15 working day sampling, 200-pc MOQ, REACH / GRS compliant fabrics and third-party testing on request.',
    children: [],
  },
  {
    slug: 'messenger-bags',
    title: 'Messenger Bags',
    subtitle: 'Crossbody & Messenger Bags',
    cardDescription: 'Minimalist messenger bags, crossbody styles and multi-pocket totes for everyday carry and retail collections.',
    cardTag: 'Supporting Category',
    group: 'supporting',
    intro: 'OEM/ODM messenger bags, crossbody bags and multi-pocket totes in PU, genuine leather and water-resistant polyester.',
    metaTitle: 'Messenger Bags OEM/ODM Manufacturer | Royalbudd',
    metaDescription: 'Custom messenger bags, crossbody bags and multi-pocket totes in PU, leather and polyester. OEM/ODM from Jiangmen, China with 7–15 working day samples and 200-pc MOQ.',
    children: [],
  },
  {
    slug: 'sports-and-outdoor-bags',
    title: 'Sports & Outdoor Bags',
    subtitle: 'Dry Bags, Waist Packs, Yoga & Ball Bags',
    cardDescription: 'Dry bags, running belts, waist packs, yoga bags and sports ball bags for outdoor and active brands.',
    cardTag: 'Specialty Category',
    group: 'secondary',
    intro: 'OEM/ODM dry bags, running belts, waist packs, yoga bags and sports ball bags for outdoor, fitness and active lifestyle brands.',
    metaTitle: 'Sports & Outdoor Bags OEM Manufacturer | Royalbudd',
    metaDescription: 'OEM/ODM dry bags, running belts, waist packs, yoga bags and sports ball bags. Developed at our China R&D hub and produced in Central Java, Indonesia.',
    children: [
      { slug: 'dry-bag', title: 'Dry Bags' },
      { slug: 'running-belt-fanny-pack', title: 'Running Belts & Fanny Packs' },
      { slug: 'sports-ball-bag', title: 'Sports Ball Bags' },
      { slug: 'sports-waist-pack', title: 'Sports Waist Packs' },
      { slug: 'yoga-gym-bag', title: 'Yoga & Gym Bags' },
    ],
  },
  {
    slug: 'toolkit',
    title: 'Tool Bags & Kits',
    subtitle: 'Tool Bags, Pouches & Belts',
    cardDescription: 'Tool rolls, hard-shell cases, electrician pouches, tool belts and cleaning caddies for workwear and hardware brands.',
    cardTag: 'Specialty Category',
    group: 'secondary',
    intro: 'OEM/ODM tool bags, tool rolls, pouches, belts and hard-shell cases for hardware, workwear and industrial brands.',
    metaTitle: 'Tool Bags & Tool Kits OEM Manufacturer | Royalbudd',
    metaDescription: 'Custom tool bags, tool rolls, pouches, belts and hard-shell cases for hardware and workwear brands. OEM/ODM manufacturing from Royalbudd.',
    children: [],
  },
];

export const CORE_CATEGORY_SLUGS = CATEGORY_DEFS
  .filter((cat) => cat.group === 'core')
  .map((cat) => cat.slug);

export function getCategoryBySlug(slug: string | null | undefined): CategoryDef | undefined {
  if (!slug) return undefined;
  return CATEGORY_DEFS.find((cat) => cat.slug === slug);
}

export function getChildCategoryBySlug(
  catSlug: string | null | undefined,
  childSlug: string | null | undefined
): CategoryChild | undefined {
  if (!catSlug || !childSlug) return undefined;
  return getCategoryBySlug(catSlug)?.children.find((child) => child.slug === childSlug);
}

export function getCategoriesByGroup(group: CategoryGroup): CategoryDef[] {
  return CATEGORY_DEFS.filter((cat) => cat.group === group);
}
