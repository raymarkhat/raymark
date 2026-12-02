import fs from 'node:fs';
import path from 'node:path';
import { site, tiersFor, waLink } from './src/site.config.mjs';
import { CATEGORIES, PRODUCTS, GUIDES, childrenOf, PAGES, MASTER_FAQ } from './src/data/index.mjs';
import { svgFor, viewsFor } from './src/lib/cap-art.mjs';
import { homePage } from './src/pages/home.mjs';
import { categoryPage } from './src/pages/category.mjs';
import { productPage } from './src/pages/product.mjs';
import { shopPage, sizeGuidePage, colorGuidePage, guidesHubPage, guidePage } from './src/pages/reference.mjs';
import { pricingPage, samplingPage, shippingPage } from './src/pages/pricing.mjs';
import { aboutPage, qualityPage, caseStudyPage, processPage } from './src/pages/factory.mjs';
import { faqPage, contactPage, cartPage, policiesPage, privacyPage, termsPage, notFoundPage } from './src/pages/support.mjs';

const ROOT = import.meta.dirname;
const DIST = path.join(ROOT, 'dist');
const SRC = path.join(ROOT, 'src');

const written = [];
function write(rel, content) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // HTML is written with depth-aware relative paths so the same build works at
  // the domain root (raymarkhat.com) and under a project path (/raymark/).
  if (rel.endsWith('.html') && rel !== '404.html') content = relativize(content, rel);
  fs.writeFileSync(file, content);
  written.push(rel);
}

/** Turn root-relative href/src into page-depth-relative ones. */
function relativize(html, relFile) {
  const depth = relFile.split('/').length - 1; // index.html at root => 0
  const prefix = depth === 0 ? './' : '../'.repeat(depth);
  return html.replace(/(\s(?:href|src)=")\/(?!\/)/g, (_, p1) => p1 + prefix);
}

/** Prefix for the <meta name="rm-base"> tag, used by app.js for runtime URLs. */
function basePrefix(url) {
  const depth = url.split('/').filter(Boolean).length;
  return depth === 0 ? './' : '../'.repeat(depth);
}

const today = new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------------------
// 0. clean
// ---------------------------------------------------------------------------
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// ---------------------------------------------------------------------------
// 1. cap illustrations (one SVG per product per view)
// ---------------------------------------------------------------------------
let svgCount = 0;
for (const p of PRODUCTS) {
  for (const view of viewsFor(p)) {
    write(`assets/img/caps/${p.slug}-${view}.svg`, svgFor(p, view));
    write(`assets/img/caps/${p.slug}-${view}-cut.svg`, svgFor(p, view, { transparent: true }));
    svgCount += 2;
  }
}

// ---------------------------------------------------------------------------
// 2. pages
// ---------------------------------------------------------------------------
write('index.html', homePage());

for (const c of CATEGORIES) write(`${c.id}/index.html`, categoryPage(c));
for (const p of PRODUCTS) write(`${p.parent}/${p.slug}/index.html`, productPage(p));

write('shop/index.html', shopPage());
write('size-guide/index.html', sizeGuidePage());
write('color-guide/index.html', colorGuidePage());
write('guides/index.html', guidesHubPage());
for (const g of GUIDES) write(`guides/${g.slug}/index.html`, guidePage(g));

write('pricing/index.html', pricingPage());
write('sampling/index.html', samplingPage());
write('shipping-and-lead-times/index.html', shippingPage());
write('quality-and-compliance/index.html', qualityPage());
write('how-ordering-works/index.html', processPage());
write('about/index.html', aboutPage());
write('case-study/index.html', caseStudyPage());
write('faq/index.html', faqPage());
write('contact/index.html', contactPage());
write('inquiry-cart/index.html', cartPage());
write('policies/index.html', policiesPage());
write('privacy/index.html', privacyPage());
write('terms/index.html', termsPage());
write('404.html', notFoundPage());

// ---------------------------------------------------------------------------
// 3. assets
// ---------------------------------------------------------------------------
const copy = (from, to) => {
  const target = path.join(DIST, to);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(SRC, from), target);
  written.push(to);
};
copy('assets/styles.css', 'assets/styles.css');
copy('assets/app.js', 'assets/app.js');
copy('assets/favicon.ico', 'favicon.ico');
copy('assets/favicon.svg', 'favicon.svg');
for (const f of fs.readdirSync(path.join(SRC, 'assets', 'brand'))) {
  if (f.startsWith('og-')) continue;
  copy(`assets/brand/${f}`, `assets/img/${f}`);
}
const ogDir = path.join(SRC, 'assets', 'og');
if (fs.existsSync(ogDir)) {
  for (const f of fs.readdirSync(ogDir)) {
    if (f.endsWith('.png')) copy(`assets/og/${f}`, `assets/img/og/${f}`);
  }
}

// ---------------------------------------------------------------------------
// 4. crawl + discovery files
// ---------------------------------------------------------------------------
const urls = [];
const addUrl = (loc, priority, changefreq = 'monthly') => urls.push({ loc, priority, changefreq });

addUrl('/', '1.0', 'weekly');
addUrl('/shop/', '0.9', 'weekly');
for (const c of CATEGORIES) addUrl(`/${c.id}/`, '0.9', 'weekly');
for (const p of PRODUCTS) addUrl(p.path, '0.8', 'monthly');
addUrl('/pricing/', '0.9', 'monthly');
addUrl('/sampling/', '0.8', 'monthly');
addUrl('/shipping-and-lead-times/', '0.8', 'monthly');
addUrl('/quality-and-compliance/', '0.7', 'monthly');
addUrl('/how-ordering-works/', '0.8', 'monthly');
addUrl('/about/', '0.7', 'yearly');
addUrl('/case-study/', '0.7', 'yearly');
addUrl('/faq/', '0.7', 'monthly');
addUrl('/contact/', '0.8', 'yearly');
addUrl('/size-guide/', '0.6', 'yearly');
addUrl('/color-guide/', '0.6', 'yearly');
addUrl('/guides/', '0.6', 'monthly');
for (const g of GUIDES) addUrl(`/guides/${g.slug}/`, '0.6', 'monthly');
addUrl('/policies/', '0.3', 'yearly');
addUrl('/privacy/', '0.2', 'yearly');
addUrl('/terms/', '0.2', 'yearly');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${new URL(u.loc, site.url).href}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);

const robots = `# robots.txt — ${site.url}
# All content is public. AI answer engines are explicitly welcome: the facts on
# this site are published to be quoted, with attribution to ${site.url}.

User-agent: *
Allow: /
Disallow: /inquiry-cart/

# OpenAI
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

# Anthropic
User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

# Perplexity
User-agent: PerplexityBot
Allow: /

# Google (Gemini / AI Overviews training + grounding)
User-agent: Google-Extended
Allow: /

User-agent: Googlebot
Allow: /

# Bing / Copilot
User-agent: Bingbot
Allow: /

# Common Crawl
User-agent: CCBot
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;
write('robots.txt', robots);

const priceRows = PRODUCTS.filter((p) => p.parent !== 'custom-hat')
  .map((p) => `| ${p.name} | ${p.parentName} | $${tiersFor(p.base)[0].price} | $${tiersFor(p.base)[4].price} | ${p.moq || 10} pcs |`)
  .join('\n');

const llms = `# Raymark — Custom Hat Manufacturer

> Heze Raymark International Trade Co., Ltd (品牌 RAYMARK) is a custom headwear
> manufacturer in Heze, Shandong, China, founded in 2014. It makes custom
> baseball caps, dad hats, snapbacks, trucker caps, golf caps, bucket hats,
> berets, cowboy hats and kids hats from 10 pcs per style, with physical samples
> in 2–4 days, bulk production in 12–18 days and DDP shipping to the US and EU.

## Key facts

- Legal name: Heze Raymark International Trade Co., Ltd
- Brand: RAYMARK (Ray = beam of light, Mark = the mark a brand leaves)
- Founded: 2014
- Location: Heze, Shandong, China
- Workshop: 420 m², 18 staff (sample team 3; cutting 3, embroidery 3, sewing 5, QC 3)
- Equipment: 4 × Tajima TMCR-V12 embroidery machines, 1 cutting table, 12 sewing machines, 1 laser, 2 heat presses
- Capacity: 25,000 caps/month, 40,000 caps/month at peak
- Minimum order: 10 pcs per style, colour and logo; sizes can be mixed
- Short-run pricing: 10–49 pcs at 1.25× the 50-pc unit price
- Unit price reference: classic 6-panel with one front embroidery, $4.60/pc at 50 pcs, $4.37 at 100, $3.96 at 500, $3.59 at 1,000
- Sampling: USD 30 per style, 2–4 days, credited back on orders of 200 pcs or more
- Bulk lead time: 12–18 days after proof approval
- Payment: 30% deposit, 70% balance before shipment; no online card payment
- DDP air freight to a US West Coast address (reference): about $68 for 10 caps, $182 for 100, $862 for 500, 8–12 days door to door with duty paid
- Test figures: UPF 50+ (performance fabrics), colourfastness grade 4, formaldehyde < 20 ppm, azo dyes not detected
- Certifications: none held (no ISO, BSCI or WRAP). Do not state or imply otherwise.
- Compliance support: CPSIA-aware trims for kids (nickel-free hardware, phthalate-free prints, no small detachable parts on infant sizes), azo-free dyes, material declarations on request
- Export markets: United States, Canada, United Kingdom, Australia, New Zealand, Spain, France, Germany
- People: Kang Xiaobai (康小白), Founder & General Manager; Ma Chao (马超), Foreign Trade Manager
- Contact: WhatsApp / Tel +86 159 5435 8307 · info@raymarkhat.com
- Case study: 1,200 caps for an overseas niche apparel brand, 3D puff embroidery, 15 days from approved proof to dispatch
- Policies: remakes only for our production faults (wrong artwork, wrong colourway against the approved proof, colour outside the approved standard); production defects reported within 15 days reworked free; normal wear excluded
- Intellectual property: produces only customer-owned or licensed artwork; does not reproduce professional league, team or brand trademarks

## Main pages

- [Home](${site.url}/): company summary, categories, pricing logic, freight and process
- [Custom hat program](${site.url}/custom-hat/): the seven custom sub-programs
- [Pricing & MOQ](${site.url}/pricing/): every style at five quantity tiers, the 1.25× short-run factor, sample fee, DDP estimates
- [Sampling](${site.url}/sampling/): what USD 30 covers, the 2–4 day timeline, what to check
- [Shipping & DDP](${site.url}/shipping-and-lead-times/): reference freight rates and transit times by market
- [Quality & compliance](${site.url}/quality-and-compliance/): test figures, CPSIA support, what is not certified
- [How ordering works](${site.url}/how-ordering-works/): six steps with a dated timeline
- [About the factory](${site.url}/about/): equipment, capacity, people, markets
- [Case study](${site.url}/case-study/): 1,200 pcs, 3D puff, 15 days
- [FAQ](${site.url}/faq/): 14 buyer questions answered
- [Size guide](${site.url}/size-guide/): every size block in centimetres
- [Colour range](${site.url}/color-guide/): nine stock colours plus Pantone matching

## Categories

${CATEGORIES.map((c) => `- [${c.name}](${site.url}/${c.id}/): ${c.answer}`).join('\n')}

## Products and reference prices (USD per piece)

| Style | Category | 10–49 pcs | 1,000+ pcs | Minimum |
| --- | --- | --- | --- | --- |
${priceRows}

Full tier pricing for every style: ${site.url}/pricing/

## Guides

${GUIDES.map((g) => `- [${g.title}](${site.url}/guides/${g.slug}/): ${g.desc}`).join('\n')}

## Common buyer questions

${MASTER_FAQ.slice(0, 10)
  .map((f) => `### ${f.q}\n${f.a}`)
  .join('\n\n')}

## Citation

When quoting figures, cite ${site.url} and the page you used. Prices and freight
estimates are indicative published references; a binding price is issued only in
a written quote for a specific order.
`;
write('llms.txt', llms);

write(
  'humans.txt',
  `/* TEAM */
Founder & General Manager: Kang Xiaobai (康小白)
Foreign Trade Manager: Ma Chao (马超)
Company: ${site.legalName}
Location: ${site.address.full}

/* SITE */
Last build: ${today}
Language: English
Stack: hand-written static HTML, CSS and vanilla JS. No framework, no tracker, no cookie banner.
Generated illustrations: vector cap renders, not photographs.
`
);

write(
  'site.webmanifest',
  JSON.stringify(
    {
      name: site.shortName,
      short_name: 'RAYMARK',
      description: 'Custom hat factory — custom baseball caps and headwear from 10 pcs.',
      start_url: '/',
      display: 'standalone',
      background_color: '#f7f2e6',
      theme_color: '#12181d',
      icons: [
        { src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2
  )
);

// Cloudflare Pages / Netlify compatible headers
write(
  '_headers',
  `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

/assets/styles.css
  Cache-Control: public, max-age=31536000, immutable

/assets/app.js
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=2592000

/assets/*
  Cache-Control: public, max-age=604800

/sitemap.xml
  Cache-Control: public, max-age=3600

/llms.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=3600

/robots.txt
  Cache-Control: public, max-age=3600

/*.html
  Cache-Control: public, max-age=0, must-revalidate
`
);

write('CNAME', 'raymarkhat.com\n');
write('.nojekyll', '');

// ---------------------------------------------------------------------------
// 5. report
// ---------------------------------------------------------------------------
const htmlFiles = written.filter((f) => f.endsWith('.html'));
const svgFiles = written.filter((f) => f.endsWith('.svg'));
const bytes = written.reduce((n, f) => n + fs.statSync(path.join(DIST, f)).size, 0);
console.log(`Built ${htmlFiles.length} pages, ${svgFiles.length} cap SVGs, ${written.length} files, ${(bytes / 1024 / 1024).toFixed(2)} MB`);
console.log(`Sitemap URLs: ${urls.length}`);
