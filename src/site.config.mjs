// =============================================================================
// RAYMARK — single source of truth for company facts, commercial terms and URL
// structure. Every page, schema block, llms.txt line and sitemap entry is built
// from this file, so a fact only has to be corrected once.
// =============================================================================

export const site = {
  url: process.env.SITE_URL || 'https://raymarkhat.com',
  brand: 'RAYMARK',
  name: 'Raymark — Custom Hat Factory',
  legalName: 'Heze Raymark International Trade Co., Ltd',
  shortName: 'Raymark',
  founded: 2014,
  slogan: 'Custom caps, made bright.',
  brandMeaning:
    'Ray stands for a beam of light; Mark stands for the mark a brand leaves. RAYMARK builds headwear that makes a logo unmistakable.',
  address: {
    street: 'Heze',
    city: 'Heze',
    region: 'Shandong',
    postalCode: '274000',
    country: 'CN',
    countryName: 'China',
    full: 'Heze Raymark International Trade Co., Ltd, Heze, Shandong, China',
  },
  phoneDisplay: '+86 159 5435 8307',
  phoneE164: '+8615954358307',
  whatsapp: '8615954358307',
  email: 'info@raymarkhat.com',
  hours: 'Mon–Sat, 09:00–21:00 China Standard Time (UTC+8)',
  replyTime: 'Replies within 12 working hours, 7 days a week',
  people: [
    { name: 'Kang Xiaobai', nameCn: '康小白', role: 'Founder & General Manager' },
    { name: 'Ma Chao', nameCn: '马超', role: 'Foreign Trade Manager' },
  ],
  factory: {
    areaSqm: 420,
    staff: 18,
    samplingTeam: 3,
    productionTeam: { cutting: 3, embroidery: 3, sewing: 5, qc: 3 },
    equipment: [
      { name: 'Tajima TMCR-V12 embroidery machines', qty: 4 },
      { name: 'Cutting table', qty: 1 },
      { name: 'Industrial sewing machines', qty: 12 },
      { name: 'Laser machine', qty: 1 },
      { name: 'Heat press machines', qty: 2 },
    ],
    capacityMonthly: 25000,
    capacityPeak: 40000,
    sampleDays: '2–4 days',
    bulkDays: '12–18 days',
    markets: [
      'United States',
      'Canada',
      'United Kingdom',
      'Australia',
      'New Zealand',
      'Spain',
      'France',
      'Germany',
      'Netherlands',
    ],
    marketsShort: 'the U.S., Canada, the U.K., Australia, New Zealand, Spain, France',
  },
  quality: {
    upf: 'UPF 50+',
    colorfastness: 'Grade 4',
    formaldehyde: '< 20 ppm',
    azo: 'Not detected',
    note: 'Our own lab-tested figures on production lots, not a third-party factory certification. We do not hold ISO, BSCI or WRAP certificates and never claim them.',
    compliance: [
      'CPSIA-aware production for kids’ and baby styles: phthalate-free prints, nickel-free hardware, no small detachable parts on infant sizes',
      'Azo-free dyed fabrics with lab reports available on request',
      'Colourfastness Grade 4 panels, checked against a grey scale before packing',
      'Test reports and material declarations can be shared for your customs broker',
    ],
  },
  commercial: {
    moq: 10,
    moqNote: '10 pcs per style, colour and logo. Sizes can be mixed inside one lot.',
    moqSurcharge: 1.25,
    moqSurchargeNote: '10–49 pcs are priced at 1.25× the 50-pc unit price because the setup is the same on a short run.',
    sampleFee: 30,
    sampleFeeNote:
      'USD 30 per style for a physical pre-production sample, including one embroidery setup and freight by express.',
    sampleRefundAt: 200,
    sampleRefundNote: 'The USD 30 sample fee is credited back on a bulk order of 200 pcs or more of that style.',
    deposit: 30,
    balance: 70,
    payment: '30% deposit to start, 70% balance before shipment. T/T, or Alibaba Trade Assurance if you prefer an escrow.',
    tiers: [
      { qty: 10, label: '10–49 pcs', factor: 1.25 },
      { qty: 50, label: '50–99 pcs', factor: 1 },
      { qty: 100, label: '100–499 pcs', factor: 0.95 },
      { qty: 500, label: '500–999 pcs', factor: 0.86 },
      { qty: 1000, label: '1,000+ pcs', factor: 0.78 },
    ],
    ddp: [
      { qty: 10, usd: 68 },
      { qty: 100, usd: 182 },
      { qty: 500, usd: 862 },
    ],
    ddpNote:
      'Estimates for DDP air freight to a US West Coast address (Los Angeles, San Francisco, Seattle), duties and delivery included. Billed on chargeable weight (volume weight applies to caps), so the final figure is confirmed on the packed carton count.',
    ddpTransit: '8–12 days door to door',
  },
  policy: {
    returns:
      'Remakes or exchanges only when the bulk order shows our production fault: wrong embroidery artwork, wrong colourway against the approved proof, or a colour difference beyond the approved standard. Change of mind, wrong size ordered by the buyer, or artwork the buyer approved are not covered.',
    warranty:
      'Production defects reported within 15 days of delivery are reworked free of charge. Normal wear, sun fade after extended use and damage from washing are outside the warranty.',
    proof: 'Every order is confirmed against a signed digital proof and a physical sample before bulk production starts.',
  },
  caseStudy: {
    client: 'Overseas niche apparel brand',
    qty: 1200,
    decoration: '3D puff embroidery',
    leadTime: '15 days',
    summary:
      'A 1,200-pc drop for an overseas niche apparel brand: 3D puff embroidery on a heavy brushed-twill 6-panel, four colourways, produced in 15 days from approved proof to dispatch.',
  },
  social: {
    whatsappMessage: 'Hi Raymark, I would like a quote for custom caps.',
  },
  // Search-engine / analytics tokens (injected at build time when set)
  verification: {
    google: process.env.GSC_TOKEN || '',
    bing: process.env.BING_TOKEN || '',
    yandex: process.env.YANDEX_TOKEN || '',
  },
  ogDefault: '/assets/img/og/default.png',
};

export const money = (n) => {
  const v = Math.round(n * 100) / 100;
  return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

/** Unit price for a given quantity, from a 50-pc base price. */
export function unitPrice(base, qty) {
  const t = site.commercial.tiers.filter((x) => qty >= x.qty).pop() || site.commercial.tiers[0];
  return money(base * t.factor);
}

export function tiersFor(base) {
  return site.commercial.tiers.map((t) => ({
    qty: t.qty,
    label: t.label,
    price: money(base * t.factor),
  }));
}

/** DDP estimate: exact figures for the three published breakpoints, linear between. */
export function ddpEstimate(qty) {
  const pts = site.commercial.ddp;
  if (qty <= pts[0].qty) return pts[0].usd;
  const last = pts[pts.length - 1];
  if (qty >= last.qty) {
    // marginal rate of the last leg, ~1.45 USD per cap, floored
    const per = (last.usd - pts[pts.length - 2].usd) / (last.qty - pts[pts.length - 2].qty);
    return Math.round(last.usd + (qty - last.qty) * per);
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (qty >= a.qty && qty <= b.qty) {
      const t = (qty - a.qty) / (b.qty - a.qty);
      return Math.round(a.usd + (b.usd - a.usd) * t);
    }
  }
  return last.usd;
}

export const waLink = (text = site.social.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject = 'Custom cap inquiry', body = '') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

// ---------------------------------------------------------------------------
// Primary navigation. `children` renders inside the mega panel / drawer.
// ---------------------------------------------------------------------------
export const nav = [
  {
    label: 'Shop',
    href: '/shop/',
    children: [
      { label: 'All caps', href: '/shop/' },
      { label: 'Baseball caps', href: '/baseball-caps/' },
      { label: 'Sports & outdoor', href: '/sports-outdoor-caps/' },
      { label: 'Bucket hats', href: '/bucket-hats/' },
      { label: 'Fashion hats', href: '/fashion-hats/' },
      { label: 'Kids hats', href: '/kids-hats/' },
      { label: 'Club, team & event', href: '/club-team-event-styles/' },
    ],
  },
  {
    label: 'Custom',
    href: '/custom-hat/',
    children: [
      { label: 'Custom hat program', href: '/custom-hat/' },
      { label: 'Custom baseball caps', href: '/custom-hat/custom-baseball-caps/' },
      { label: 'Custom dad hats', href: '/custom-hat/custom-dad-hats/' },
      { label: 'Custom trucker caps', href: '/custom-hat/custom-trucker-mesh-caps/' },
      { label: 'Custom bucket hats', href: '/custom-hat/custom-bucket-hats/' },
      { label: 'Custom golf caps', href: '/custom-hat/custom-golf-caps/' },
      { label: 'Custom kids hats', href: '/custom-hat/custom-kids-hats/' },
      { label: 'Other custom shapes', href: '/custom-hat/custom-other-hats/' },
    ],
  },
  {
    label: 'Pricing',
    href: '/pricing/',
    children: [
      { label: 'Pricing & MOQ', href: '/pricing/' },
      { label: 'Sampling', href: '/sampling/' },
      { label: 'Shipping & DDP', href: '/shipping-and-lead-times/' },
      { label: 'Quality & compliance', href: '/quality-and-compliance/' },
      { label: 'How ordering works', href: '/how-ordering-works/' },
    ],
  },
  {
    label: 'Factory',
    href: '/about/',
    children: [
      { label: 'About the factory', href: '/about/' },
      { label: 'Case study', href: '/case-study/' },
      { label: 'Size guide', href: '/size-guide/' },
      { label: 'Colour range', href: '/color-guide/' },
      { label: 'Guides', href: '/guides/' },
    ],
  },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contact', href: '/contact/' },
];

export const trustBar = [
  '10 pcs minimum, no setup fee',
  'Physical sample in 2–4 days',
  'Bulk production 12–18 days',
  'DDP to the US West Coast',
  'UPF 50+ · colourfastness grade 4',
  '30% deposit, 70% before shipment',
];
