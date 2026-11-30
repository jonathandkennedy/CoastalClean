// Single source of truth for NAP (name, area, phone, email) and business facts.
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
  email: 'letstalk@coastal-cleanouts.com',
  emailHref: 'mailto:letstalk@coastal-cleanouts.com',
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
  // Booking forms post here (https://formspree.io/f/xrpqwrzj). Override with PUBLIC_FORMSPREE_ID if you make a new form.
  formspreeId: import.meta.env.PUBLIC_FORMSPREE_ID || 'xrpqwrzj',
  gaId: import.meta.env.PUBLIC_GA_ID ?? '',
};

// PRICES ARE HIDDEN. Set showPrices to true to bring back the estimator, price tables, price FAQs,
// per-area ranges and the /gutter-cleaning-cost-thousand-oaks page. While false, every page leads with the
// free on-site proposal and the same-day / next-day guarantee instead.
export const showPrices = false;

export const offer = {
  proposal: 'Free on-site proposal',
  guarantee: 'Same-day or next-day work, guaranteed',
  line: 'We come out, look at your gutters and give you a free written proposal on the spot. Approve it and we do the work the same day or the next day, guaranteed.',
  bundle: 'Add solar panel cleaning to the same visit and it goes on the same proposal.',
};

// Typical Conejo Valley price ranges (from local market data in the launch brief). Only shown when showPrices is true.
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
  showPrices ? { href: '/gutter-cleaning-cost-thousand-oaks', label: 'Prices' } : { href: '/free-estimate', label: 'Free proposal' },
  { href: '/service-areas', label: 'Service areas' },
  { href: '/guides', label: 'Guides' },
];

export const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;
export const range = (lo: number, hi: number, plus = false) => `${fmt(lo)}–${fmt(hi)}${plus ? '+' : ''}`;
