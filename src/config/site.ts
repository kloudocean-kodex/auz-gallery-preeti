export const site = {
  name: 'Auz Gallery',
  wordmark: 'AuzGallery',
  legalName: 'AUZ Gallery Pty Ltd',
  abn: '90 703 631 396',
  description:
    'Auz Gallery is an Epping-based property photography and marketing studio serving Melbourne real estate agents and property professionals.',
  shortDescription:
    'A boutique property photography and marketing company based in Melbourne.',
  url: 'https://auzgallery.com.au',
  locale: 'en-AU',
  ogLocale: 'en_AU',
  base: {
    suburb: 'Epping',
    region: 'VIC',
    postcode: '3076',
    country: 'AU',
    publicLocation: 'Epping, VIC 3076 — Serving Greater Melbourne',
  },
  serviceArea: 'Greater Melbourne',
  phoneDisplay: '0476 366 537',
  phoneTel: '+61476366537',
  phoneInternational: '+61 476 366 537',
  whatsapp: 'https://wa.me/61476366537',
  email: 'auzgallery@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/auzgallery/',
    facebook: 'https://www.facebook.com/auzgallery/',
  },
  prices: {
    virtualStaging: '$45 per image',
    virtualTour: 'From $275 inc.',
  },
  optional: {
    founder: false,
    matterportEmbedUrl: null as string | null,
    droneVideoUrl: null as string | null,
  },
  portfolioAreas: {
    northWest: [
      'Wollert',
      'Craigieburn',
      'Glenroy',
      'Kalkallo',
      'Donnybrook',
      'Mickleham',
      'Beveridge',
      'Wallan / Hidden Valley',
      'Kilmore',
      'Yan Yean',
      'Reservoir',
      'Meadow Heights',
      'Sydenham',
      'Truganina',
    ],
    inner: ['Cremorne', 'Melbourne CBD'],
  },
} as const;

export const services = [
  {
    slug: 'photography',
    name: 'Photography',
    path: '/photography/',
    summary:
      'Interior and exterior photographs that help buyers understand each room, the finish and how the spaces connect.',
    priceLabel: 'Request a quote',
  },
  {
    slug: 'floor-plans',
    name: 'Floor plans',
    path: '/floor-plans/',
    summary:
      'Measured plans that show room sizes, layout and how the home sits on the site.',
    priceLabel: 'Request a quote',
  },
  {
    slug: 'drone',
    name: 'Drone',
    path: '/drone/',
    summary:
      'Aerial photographs and video that show the property, land boundaries and surrounding neighbourhood.',
    priceLabel: 'Request a quote',
  },
  {
    slug: 'virtual-staging',
    name: 'Virtual staging',
    path: '/virtual-staging/',
    summary:
      'Digital furnishing that helps buyers picture how an empty room could be used.',
    priceLabel: site.prices.virtualStaging,
  },
  {
    slug: 'digital-declutter',
    name: 'Digital declutter',
    path: '/digital-declutter/',
    summary:
      'Digital editing that removes clutter or furniture so the room itself is easier to read.',
    priceLabel: 'Request a quote',
  },
  {
    slug: 'virtual-tour',
    name: 'Virtual tours',
    path: '/virtual-tour/',
    summary:
      'A Matterport 3D walkthrough that lets buyers explore the property remotely.',
    priceLabel: site.prices.virtualTour,
  },
] as const;

export type ServiceSlug = (typeof services)[number]['slug'];

export const serviceSlugs = services.map((service) => service.slug);

export const navServices = services;
