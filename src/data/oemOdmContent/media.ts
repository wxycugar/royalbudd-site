// Shared local/CDN media for the OEM/ODM hub pages.
// Jiangmen sample-room photos are strictly split: 4 images for /oem-odm/ and 2 for /manufacturing/china/.
export const OEM_MEDIA = {
  oemHero: {
    src: '/images/jiangmen-sample-room/oem-hero-cutting-table.webp',
    width: 1400,
    height: 1050,
  },
  oemGallery: [
    {
      src: '/images/jiangmen-sample-room/oem-gallery-01.webp',
      width: 1248,
      height: 1400,
    },
    {
      src: '/images/jiangmen-sample-room/oem-gallery-02.webp',
      width: 788,
      height: 1400,
    },
    {
      src: '/images/jiangmen-sample-room/oem-gallery-03.webp',
      width: 788,
      height: 1400,
    },
  ],
  backpackHero: {
    src: '/images/hero-factory-workshop.jpg',
    width: 2271,
    height: 1279,
  },
  schoolHero: {
    src: 'https://cdn.sanity.io/images/518irhg4/production/ce8350160d9393102d672c79ee4af106b6009ada-1411x1411.jpg?auto=format&w=1200&q=82',
    width: 1411,
    height: 1411,
  },
  products: {
    'RB-BP-004': {
      image:
        'https://cdn.sanity.io/images/518irhg4/production/4191a9ef1b80909996c36df36f513b9c13ad2927-1356x1600.webp?auto=format&w=640&q=80',
      width: 1356,
      height: 1600,
    },
    'RB-BP-001': {
      image:
        'https://cdn.sanity.io/images/518irhg4/production/e8f756dde6b4b360bb79e850eb96f1f126d8cbe0-800x800.webp?auto=format&w=640&q=80',
      width: 800,
      height: 800,
    },
    'RB-WM-001': {
      image:
        'https://cdn.sanity.io/images/518irhg4/production/6c3b758ebbe2342c36a1a8448a76f05447cde764-800x800.webp?auto=format&w=640&q=80',
      width: 800,
      height: 800,
    },
    'RB-RP-001': {
      image:
        'https://cdn.sanity.io/images/518irhg4/production/93197134d51ca83f004868a031e64cc25e1b6824-1600x1600.webp?auto=format&w=640&q=80',
      width: 1600,
      height: 1600,
    },
    BP26001: {
      image:
        'https://cdn.sanity.io/images/518irhg4/production/ce8350160d9393102d672c79ee4af106b6009ada-1411x1411.jpg?auto=format&w=640&q=80',
      width: 1411,
      height: 1411,
    },
    BP26004: {
      image:
        'https://cdn.sanity.io/images/518irhg4/production/5d98662be9d0d1c2deea92f7801d5fb085f6bc8b-800x800.jpg?auto=format&w=640&q=80',
      width: 800,
      height: 800,
    },
    BP26006: {
      image:
        'https://cdn.sanity.io/images/518irhg4/production/6169eff63a81a89d09064ce9a451ce2b619b08b1-750x1000.jpg?auto=format&w=640&q=80',
      width: 750,
      height: 1000,
    },
  },
} as const;
