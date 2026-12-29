import { site } from '../config/site';

export function businessNode() {
  return {
    '@type': 'LocalBusiness',
    '@id': 'https://auzgallery.com.au/#business',
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/apple-touch-icon.png`,
    image: `${site.url}/og-default.jpg`,
    telephone: site.phoneInternational,
    email: site.email,
    description: site.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.base.suburb,
      addressRegion: site.base.region,
      postalCode: site.base.postcode,
      addressCountry: site.base.country,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Melbourne, Victoria',
    },
    sameAs: [site.social.instagram, site.social.facebook],
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': 'https://auzgallery.com.au/#website',
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { '@id': 'https://auzgallery.com.au/#business' },
    inLanguage: 'en-AU',
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site.url).href,
    })),
  };
}

export function jsonLd(graph: unknown[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  }).replace(/</g, '\\u003c');
}
