import { site, tiersFor, waLink } from '../site.config.mjs';
import { abs, capImg } from './ui.mjs';

const ORG_ID = `${site.url}/#organization`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'Manufacturer'],
    '@id': ORG_ID,
    name: site.legalName,
    alternateName: site.brand,
    url: site.url,
    logo: abs('/assets/img/icon-512.png'),
    image: abs(site.ogDefault),
    description:
      'Custom hat manufacturer in Heze, Shandong, China, founded in 2014. Custom baseball caps, dad hats, snapback hats, trucker hats, bucket hats, golf caps and kids hats from 10 pcs per style, with 2–4 day sampling, 12–18 day bulk production and DDP shipping to the US and Europe.',
    foundingDate: String(site.founded),
    founder: { '@type': 'Person', name: site.people[0].name },
    employee: site.people.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role })),
    numberOfEmployees: { '@type': 'QuantitativeValue', value: site.factory.staff },
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: site.phoneE164,
        contactType: 'sales',
        email: site.email,
        areaServed: ['US', 'CA', 'GB', 'AU', 'NZ', 'ES', 'FR', 'DE'],
        availableLanguage: ['en', 'zh'],
      },
    ],
    sameAs: [],
    areaServed: ['United States', 'Canada', 'United Kingdom', 'Australia', 'New Zealand', 'Spain', 'France', 'Germany'],
    knowsAbout: [
      'custom baseball caps',
      'unstructured dad hats',
      'trucker caps',
      'bucket hats',
      'custom embroidery',
      '3D puff embroidery',
      'headwear manufacturing',
      'low minimum headwear production',
      'DDP shipping for apparel',
    ],
    hasCredential: [],
    slogan: site.slogan,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Founded', value: site.founded },
      { '@type': 'PropertyValue', name: 'Workshop area', value: `${site.factory.areaSqm} m²` },
      { '@type': 'PropertyValue', name: 'Monthly capacity', value: `${site.factory.capacityMonthly} caps` },
      { '@type': 'PropertyValue', name: 'Peak monthly capacity', value: `${site.factory.capacityPeak} caps` },
      { '@type': 'PropertyValue', name: 'Sampling lead time', value: site.factory.sampleDays },
      { '@type': 'PropertyValue', name: 'Bulk lead time', value: site.factory.bulkDays },
      { '@type': 'PropertyValue', name: 'Minimum order quantity', value: `${site.commercial.moq} pcs` },
      { '@type': 'PropertyValue', name: 'UPF rating', value: site.quality.upf },
      { '@type': 'PropertyValue', name: 'Colourfastness', value: site.quality.colorfastness },
      { '@type': 'PropertyValue', name: 'Formaldehyde', value: site.quality.formaldehyde },
      { '@type': 'PropertyValue', name: 'Azo dyes', value: site.quality.azo },
    ],
    makesOffer: {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Custom headwear manufacturing', serviceType: 'Custom hat manufacturing' },
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: abs('/pricing/'),
      seller: { '@id': ORG_ID },
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.shortName,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${site.url}/shop/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      item: abs(it.href),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function productSchema(p) {
  const tiers = tiersFor(p.base);
  const low = tiers[tiers.length - 1];
  const high = tiers[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': abs(p.path) + '#product',
    name: p.name,
    description: p.answer,
    image: [abs(capImg(p.slug, 'front')), abs(capImg(p.slug, 'side'))],
    sku: `RM-${p.slug.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`,
    mpn: `RM-${p.slug}`,
    brand: { '@type': 'Brand', name: site.brand },
    manufacturer: { '@id': ORG_ID },
    category: p.parentName,
    material: p.specs.find(([k]) => /fabric/i.test(k))?.[1] || 'Cotton twill',
    audience: { '@type': 'BusinessAudience', audienceType: 'Wholesale buyers, apparel brands, clubs and event organisers' },
    countryOfOrigin: { '@type': 'Country', name: 'China' },
    isCustomizable: true,
    additionalProperty: p.specs.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    offers: {
      '@type': 'AggregateOffer',
      url: abs(p.path),
      priceCurrency: 'USD',
      lowPrice: low.price,
      highPrice: high.price,
      offerCount: tiers.length,
      availability: 'https://schema.org/InStock',
      seller: { '@id': ORG_ID },
      eligibleQuantity: {
        '@type': 'QuantitativeValue',
        minValue: site.commercial.moq,
        unitText: 'pieces',
      },
      priceSpecification: tiers.map((t) => ({
        '@type': 'UnitPriceSpecification',
        price: t.price,
        priceCurrency: 'USD',
        eligibleQuantity: {
          '@type': 'QuantitativeValue',
          minValue: t.qty,
          value: t.qty,
          unitText: 'pieces',
        },
      })),
    },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'US',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 15,
      returnMethod: 'https://schema.org/ReturnByMail',
      returnFees: 'https://schema.org/FreeReturn',
      description: site.policy.returns,
    },
    warranty: {
      '@type': 'WarrantyPromise',
      durationOfWarranty: { '@type': 'QuantitativeValue', value: 15, unitCode: 'DAY' },
      warrantyScope: 'Production defects reported within 15 days of delivery',
    },
  };
}

export function serviceSchema({ name, description, url }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: 'Custom headwear manufacturing',
    provider: { '@id': ORG_ID },
    areaServed: ['United States', 'Canada', 'United Kingdom', 'Australia', 'European Union'],
    url: abs(url),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: String(site.commercial.sampleFee),
      description: `Pre-production sample, ${site.commercial.sampleFeeNote}`,
      availability: 'https://schema.org/InStock',
      url: abs(url),
    },
  };
}

export function itemListSchema({ name, items, url }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: abs(url),
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: abs(p.path),
      image: abs(capImg(p.slug, 'front')),
    })),
  };
}

export function articleSchema(g) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.h1,
    description: g.desc,
    datePublished: g.updated,
    dateModified: g.updated,
    author: { '@type': 'Organization', name: site.legalName, url: site.url },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(`/guides/${g.slug}/`) },
    image: abs(site.ogDefault),
    inLanguage: 'en',
  };
}

export function contactSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Raymark — custom hat factory',
    url: abs('/contact/'),
    about: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'Organization',
      name: site.legalName,
      telephone: site.phoneE164,
      email: site.email,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: site.phoneE164,
        email: site.email,
        contactType: 'sales',
        url: waLink(),
      },
    },
  };
}

export function howToSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to order custom caps from Raymark',
    description:
      'Six steps from artwork to DDP delivery: brief, quote and digital proof, USD 30 physical sample in 2–4 days, deposit, 12–18 day bulk production, balance and shipment.',
    totalTime: 'P30D',
    estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: String(site.commercial.sampleFee) },
    supply: [
      { '@type': 'HowToSupply', name: 'Vector logo artwork (AI, EPS, PDF)' },
      { '@type': 'HowToSupply', name: 'Quantity per colourway and size split' },
    ],
    step: [
      { '@type': 'HowToStep', name: 'Send the brief', text: 'Send artwork, quantity, style reference and deadline.' },
      { '@type': 'HowToStep', name: 'Quote and digital proof', text: 'Receive a priced quote with DDP freight and a digital mockup within one working day.' },
      { '@type': 'HowToStep', name: 'Physical sample', text: `Pay USD ${site.commercial.sampleFee} for a physical sample; it ships in 2–4 days and is credited back at 200 pcs.` },
      { '@type': 'HowToStep', name: 'Deposit', text: 'Approve the sample and pay 30% to book fabric and machine time.' },
      { '@type': 'HowToStep', name: 'Bulk production', text: 'Production runs 12–18 days with in-process photos at cutting and embroidery.' },
      { '@type': 'HowToStep', name: 'Balance and ship', text: 'Settle the 70% balance; DDP air delivers in 8–12 days with duties paid.' },
    ],
  };
}
