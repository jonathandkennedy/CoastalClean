// Single source of truth for NAP (name, area, phone) and business facts.
// Keep these EXACTLY the same on Google Business Profile, Yelp, Angi, Bing Places, Apple, Nextdoor, etc.

export const site = {
  name: 'Coastal Cleanouts',
  legalName: 'Coastal Cleanouts',
  domain: 'coastal-cleanouts.com',
  url: 'https://coastal-cleanouts.com',
  phone: '805-719-1110',
  phoneE164: '+18057191110',
  phoneHref: 'tel:+18057191110',
  smsHref: 'sms:+18057191110',
  // Service-area business: no street address is published (matches a GBP with the address hidden).
  baseCity: 'Thousand Oaks',
  region: 'CA',
  county: 'Ventura County',
  postalCode: '91360',
  geo: { lat: 34.1706, lng: -118.8376 },
  tagline: 'Gutter cleaning and solar panel cleaning in Thousand Oaks and the Conejo Valley',
  instagram: 'https://www.instagram.com/coastal__cleanouts/',
  sameAs: ['https://www.instagram.com/coastal__cleanouts/'],
  // Add hours here once they are set on Google Business Profile, e.g. ['Mo-Sa 07:00-18:00'].
  openingHours: [] as string[],
  priceRange: '$$',
  formspreeId: import.meta.env.PUBLIC_FORMSPREE_ID ?? '',
  gaId: import.meta.env.PUBLIC_GA_ID ?? '',
};

// Typical Conejo Valley price ranges (from local market data in the launch brief).
// Change these to your own numbers; they feed the pricing tables, the estimator, the FAQ and schema.
export const pricing = {
  gutter: [
    { id: 'small', label: 'Single-story, smaller home', detail: 'Up to about 120 ft of gutter, easy access', low: 85, high: 120 },
    { id: 'medium', label: 'Typical one- or two-story home', detail: '120–200 ft of gutter, normal oak and leaf load', low: 120, high: 220 },
    { id: 'large', label: 'Large, steep or hillside home', detail: 'Two-plus stories, steep pitch, tile roof or heavy canopy', low: 220, high: 350, plus: true },
  ],
  solar: { low: 150, high: 300, plus: true },
  bundleNote: 'Book gutters and solar on the same visit and pay a single trip charge.',
};

export const nav = [
  { href: '/gutter-cleaning-thousand-oaks', label: 'Gutter cleaning' },
  { href: '/solar-panel-cleaning-thousand-oaks', label: 'Solar panel cleaning' },
  { href: '/gutter-cleaning-cost-thousand-oaks', label: 'Prices' },
  { href: '/service-areas', label: 'Service areas' },
  { href: '/guides', label: 'Guides' },
];

export const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;
export const range = (lo: number, hi: number, plus = false) => `${fmt(lo)}–${fmt(hi)}${plus ? '+' : ''}`;
