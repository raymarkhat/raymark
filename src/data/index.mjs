import { CATEGORIES } from './categories.mjs';
import { STYLES } from './styles.mjs';
import { BRANDED } from './custom.mjs';
import { GUIDES, guideBySlug } from './guides.mjs';
import { COLORS, SIZE_SETS, sizesFor } from './colors.mjs';

export { CATEGORIES, STYLES, BRANDED, GUIDES, guideBySlug, COLORS, SIZE_SETS, sizesFor };
export { site, money, tiersFor, unitPrice, ddpEstimate, waLink, mailLink } from '../site.config.mjs';

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------
export const PRODUCTS = [...STYLES, ...BRANDED].map((p) => {
  const parent = CATEGORIES.find((c) => c.id === p.parent);
  if (!parent) throw new Error(`Unknown parent category "${p.parent}" for product "${p.slug}"`);
  return {
    ...p,
    parentName: parent.name,
    path: `/${p.parent}/${p.slug}/`,
    sizeRows: sizesFor(p.sizeKey),
    colors: COLORS,
  };
});

export const productBySlug = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));
export const productByPath = Object.fromEntries(PRODUCTS.map((p) => [p.path, p]));

export function childrenOf(categoryId) {
  return PRODUCTS.filter((p) => p.parent === categoryId);
}

/** Every style in one flat list, used by the /shop/ filter page. */
export const SHOP_ITEMS = PRODUCTS.map((p) => ({
  slug: p.slug,
  path: p.path,
  name: p.name,
  parent: p.parent,
  parentName: p.parentName,
  base: p.base,
  tagline: p.tagline,
  sizeKey: p.sizeKey,
  kind: p.parent === 'branded-fan-caps' ? 'branded' : 'stock',
  searchText: [p.name, p.short, p.parentName, p.bestFor, ...(p.decoration || [])].join(' ').toLowerCase(),
}));

// ---------------------------------------------------------------------------
// Link resolution across products, categories and static pages.
// ---------------------------------------------------------------------------
export const PAGES = {
  home: '/',
  shop: '/shop/',
  pricing: '/pricing/',
  sampling: '/sampling/',
  shipping: '/shipping-and-lead-times/',
  quality: '/quality-and-compliance/',
  process: '/how-ordering-works/',
  about: '/about/',
  caseStudy: '/case-study/',
  faq: '/faq/',
  contact: '/contact/',
  cart: '/inquiry-cart/',
  sizeGuide: '/size-guide/',
  colorGuide: '/color-guide/',
  guides: '/guides/',
  privacy: '/privacy/',
  terms: '/terms/',
  policies: '/policies/',
};

export const PAGE_LABELS = {
  pricing: 'Pricing & MOQ',
  sampling: 'Sampling',
  shipping: 'Shipping & DDP',
  quality: 'Quality & compliance',
  process: 'How ordering works',
  sizeGuide: 'Size guide',
  colorGuide: 'Colour range',
  policies: 'Policies',
};

export function resolveLink(key) {
  if (productBySlug[key]) return { href: productBySlug[key].path, label: productBySlug[key].name };
  const cat = CATEGORIES.find((c) => c.id === key);
  if (cat) return { href: `/${cat.id}/`, label: cat.name };
  const guide = GUIDES.find((g) => g.slug === key);
  if (guide) return { href: `/guides/${guide.slug}/`, label: guide.title };
  if (PAGES[key]) return { href: PAGES[key], label: PAGE_LABELS[key] || key };
  throw new Error(`resolveLink: unknown target "${key}"`);
}

// ---------------------------------------------------------------------------
// Shared content reused by several pages.
// ---------------------------------------------------------------------------
export const PROCESS_STEPS = [
  {
    n: '01',
    t: 'Send the brief',
    d: 'Artwork, quantity per colour, style reference and your deadline. A photo of a cap you like is enough to start a style conversation.',
    meta: 'Day 0 · you',
  },
  {
    n: '02',
    t: 'Quote and digital proof',
    d: 'A priced quote with DDP freight, plus a mockup showing the logo on the actual shape and colour you picked.',
    meta: '1 working day · us',
  },
  {
    n: '03',
    t: 'Physical sample',
    d: 'USD 30 per style, credited back at 200 pcs. You hold the fabric, the stitch density and the colour in daylight before committing.',
    meta: '2–4 days · us',
  },
  {
    n: '04',
    t: 'Approve and deposit',
    d: 'Sign off the sample and pay 30%. We book the fabric and the machine slot the same week.',
    meta: '30% deposit',
  },
  {
    n: '05',
    t: 'Bulk production',
    d: 'Cutting, embroidery, sewing and a 3-person QC pass. We send in-process photos at cutting and at embroidery.',
    meta: '12–18 days · us',
  },
  {
    n: '06',
    t: 'Balance, ship, deliver',
    d: 'Settle the 70%, we book DDP air or sea, and the shipment clears customs and arrives at your door with duties paid.',
    meta: '8–12 days to US West',
  },
];

export const MASTER_FAQ = [
  {
    q: 'What is the minimum order for custom hats?',
    a: '10 pcs per style, colour and logo. Sizes can be mixed inside that lot. Ten to 49 pcs are priced at 1.25× the 50-pc unit price, because setup time is the same on a short run.',
  },
  {
    q: 'How much does a custom cap cost?',
    a: 'A Classic Baseball Cap with one front embroidery is USD 4.60 per piece at 50 pcs, USD 4.37 at 100 and USD 3.59 at 1,000. Dad hats start at USD 4.40, snapbacks at USD 5.60, truckers at USD 4.80, bucket hats at USD 4.50, golf caps at USD 5.10, kids caps at USD 3.90 and baby sun hats at USD 3.60. All figures exclude freight.',
  },
  {
    q: 'How fast can I get a sample?',
    a: '2–4 days for a physical sample after the artwork is confirmed, including one embroidery setup. It ships by express and the USD 30 fee is credited back on a 200-pc order.',
  },
  {
    q: 'How long does bulk production take?',
    a: '12–18 days after you approve the physical sample and pay the 30% deposit. Larger orders above 5,000 pcs are scheduled individually.',
  },
  {
    q: 'How much is shipping to the US?',
    a: 'DDP air to a US West Coast address is about USD 68 for 10 caps, USD 182 for 100 and USD 862 for 500, duties and delivery included. These are estimates on chargeable weight; the final figure is confirmed on the packed carton count.',
  },
  {
    q: 'Do you ship DDP or FOB?',
    a: 'Both. DDP air to the US, Canada, UK, Australia and the EU is our default because it removes customs work from your side. FOB Qingdao is available if you have your own forwarder.',
  },
  {
    q: 'What are the payment terms?',
    a: '30% deposit to start production, 70% balance before shipment. T/T, or Alibaba Trade Assurance if you prefer escrow. There is no online card payment on this site — every order starts with a quote.',
  },
  {
    q: 'How many colours can my logo have?',
    a: 'Up to 12 thread colours in one embroidery file at no extra charge. Above that we quote a woven or chenille patch, which handles fine multi-colour detail better.',
  },
  {
    q: 'Can I get custom colours and custom sizes?',
    a: 'Yes. Any Pantone TCX or PMS colour can be lab-dipped during sampling, and every style can be cut to a custom size sheet at the same per-piece price. Custom Size is listed as an option on every product page.',
  },
  {
    q: 'Do you hold ISO, BSCI or WRAP certification?',
    a: 'No. We do not hold a third-party factory certification and we do not claim one. What we publish is our own measured figures — UPF 50+, colourfastness grade 4, formaldehyde under 20 ppm and azo not detected — plus the material and test documentation we can share for your compliance file.',
  },
  {
    q: 'How do you handle quality problems?',
    a: 'Production defects reported within 15 days of delivery are reworked free of charge. If bulk shows a wrong logo, a wrong colourway against the approved proof, or a colour difference beyond the approved standard, we remake or exchange. Change of mind and buyer-selected sizes are not covered.',
  },
  {
    q: 'Can you produce licensed team or league caps?',
    a: 'We produce fan caps for buyers who hold a licence or written authorisation for the marks, confirmed before sampling. We are not affiliated with, endorsed by or licensed by the NFL, NBA, MLB, NHL or any team, and we do not sell official merchandise ourselves.',
  },
  {
    q: 'Where is the factory?',
    a: 'Heze, Shandong, China — a 420 m² workshop with 18 staff, four Tajima TMCR-V12 embroidery machines, 12 sewing machines, a cutting table, a laser and two heat presses. Monthly capacity is 25,000 caps, peaking at 40,000.',
  },
  {
    q: 'Which countries do you export to?',
    a: 'The United States, Canada, the United Kingdom, Australia, New Zealand, Spain, France and Germany are our main markets, with regular shipments to the Netherlands and Ireland.',
  },
];

export const COMPARISON = [
  { name: "Classic Baseball Cap", slug: 'classic-baseball-cap', price: 4.6, sample: '2–4 days', bulk: '12–18 days', use: "Brand launches, promo" },
  { name: "Dad Hat", slug: 'dad-hats', price: 4.4, sample: '2–4 days', bulk: '12–18 days', use: "Boutique, lifestyle" },
  { name: "Snapback Hat", slug: 'snapback-hats', price: 5.6, sample: '2–4 days', bulk: '12–18 days', use: "Streetwear, events" },
  { name: "Trucker Hat / Mesh Cap", slug: 'trucker-hats', price: 4.8, sample: '2–4 days', bulk: '12–18 days', use: "Events, breweries" },
  { name: "Cotton Bucket Hat", slug: 'cotton-bucket-hats', price: 4.5, sample: '2–4 days', bulk: '12–18 days', use: "Summer, festivals" },
  { name: "Mesh Bucket Hat", slug: 'mesh-bucket-hats', price: 4.6, sample: '2–4 days', bulk: '12–18 days', use: "Festival, resort" },
  { name: "Golf Cap", slug: 'golf-caps', price: 5.1, sample: '2–4 days', bulk: '12–18 days', use: "Clubs, resorts" },
  { name: "Golf Visor", slug: 'golf-visors', price: 4.3, sample: '2–4 days', bulk: '12–18 days', use: "Tournaments" },
  { name: "Kids Baseball Cap", slug: 'kids-baseball-caps', price: 3.9, sample: '2–4 days', bulk: '12–18 days', use: "Kids retail" },
  { name: "Kids Bucket Hat", slug: 'kids-bucket-hats', price: 4.1, sample: '2–4 days', bulk: '12–18 days', use: "Kids, resorts" },
  { name: "Baby Sun Hat", slug: 'baby-sun-hats', price: 3.6, sample: '2–4 days', bulk: '12–18 days', use: "Baby, gift" },
  { name: "NFL Baseball Caps", slug: 'nfl-baseball-caps', price: 4.8, sample: '2–4 days', bulk: '12–18 days', use: "Licensed fan retail" },
  { name: "NBA Baseball Caps", slug: 'nba-baseball-caps', price: 4.8, sample: '2–4 days', bulk: '12–18 days', use: "Licensed fan retail" },
  { name: "MLB Baseball Caps", slug: 'mlb-baseball-caps', price: 4.8, sample: '2–4 days', bulk: '12–18 days', use: "Licensed fan retail" },
  { name: "NHL Baseball Caps", slug: 'nhl-baseball-caps', price: 4.8, sample: '2–4 days', bulk: '12–18 days', use: "Licensed fan retail" },
];
