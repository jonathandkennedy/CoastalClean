// JSON-LD builders. Every page carries the business + website nodes; pages add Service, FAQPage,
// BreadcrumbList and Article nodes that point back to the business by @id.
import { site, pricing, showPrices } from '../config/site';
import { areas } from './areas';

const BIZ = `${site.url}/#business`;
const WEB = `${site.url}/#website`;

export function businessSchema() {
  return {
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': BIZ,
    name: site.name,
    url: site.url + '/',
    telephone: site.phoneE164,
    email: site.email,
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: site.phoneE164, email: site.email, areaServed: 'US-CA', availableLanguage: 'English' },
    image: `${site.url}/logo.png`,
    logo: `${site.url}/logo.png`,
    description:
      'Gutter cleaning, downspout flushing and solar panel cleaning for homes in Thousand Oaks, Westlake Village, Newbury Park, Agoura Hills, Oak Park, Simi Valley, Moorpark, Camarillo and nearby Conejo Valley neighborhoods.',
    priceRange: site.priceRange,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.baseCity,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: areas
      .filter((a) => a.kind !== 'neighborhood')
      .map((a) => ({ '@type': 'City', name: `${a.name}, CA` })),
    ...(site.openingHours.length ? { openingHours: site.openingHours } : {}),
    sameAs: site.sameAs,
    knowsAbout: ['Gutter cleaning', 'Downspout flushing', 'Roof valley debris removal', 'Solar panel cleaning', 'Wildfire ash cleanup'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cleaning services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Gutter cleaning', url: `${site.url}/gutter-cleaning-thousand-oaks` },
          ...(showPrices ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: pricing.gutter[0].low, maxPrice: pricing.gutter[2].high, priceCurrency: 'USD' } } : {}),
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Solar panel cleaning', url: `${site.url}/solar-panel-cleaning-thousand-oaks` },
          ...(showPrices ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: pricing.solar.low, maxPrice: pricing.solar.high, priceCurrency: 'USD' } } : {}),
        },
      ],
    },
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${site.url}/book`, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
      result: { '@type': 'Reservation', name: 'Gutter or solar panel cleaning appointment' },
    },
  };
}

export function websiteSchema() {
  return { '@type': 'WebSite', '@id': WEB, url: site.url + '/', name: site.name, publisher: { '@id': BIZ }, inLanguage: 'en-US' };
}

export function serviceSchema(opts: { name: string; path: string; description: string; area: string; low?: number; high?: number }) {
  return {
    '@type': 'Service',
    '@id': `${site.url}${opts.path}#service`,
    name: opts.name,
    serviceType: opts.name.split(' in ')[0],
    description: opts.description,
    url: site.url + opts.path,
    provider: { '@id': BIZ },
    areaServed: { '@type': 'Place', name: `${opts.area}, CA` },
    ...(showPrices && opts.low != null
      ? { offers: { '@type': 'Offer', priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.low, maxPrice: opts.high, priceCurrency: 'USD' }, availability: 'https://schema.org/InStock' } }
      : {}),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: site.url + (it.path === '/' ? '/' : it.path) })),
  };
}

export function articleSchema(opts: { title: string; description: string; path: string; published: string; modified?: string; image?: string; type?: 'Article' | 'BlogPosting' }) {
  return {
    '@type': opts.type ?? 'Article',
    headline: opts.title,
    description: opts.description,
    url: site.url + opts.path,
    mainEntityOfPage: site.url + opts.path,
    datePublished: opts.published,
    dateModified: opts.modified ?? opts.published,
    author: { '@id': BIZ },
    publisher: { '@id': BIZ },
    ...(opts.image ? { image: opts.image } : {}),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.tldr'] },
    inLanguage: 'en-US',
  };
}

export function webPageSchema(opts: { name: string; path: string; description: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${site.url}${opts.path === '/' ? '/' : opts.path}#webpage`,
    url: site.url + (opts.path === '/' ? '/' : opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': WEB },
    about: { '@id': BIZ },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.tldr'] },
    inLanguage: 'en-US',
  };
}
