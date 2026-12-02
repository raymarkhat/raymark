import { site, tiersFor } from '../site.config.mjs';
import {
  page, esc, crumbs, ctaBand, dataTable, faqBlock, ICON, productCard, sectionHead, waLink,
} from '../lib/ui.mjs';
import { breadcrumbSchema, faqSchema, itemListSchema, articleSchema } from '../lib/seo.mjs';
import {
  PRODUCTS, CATEGORIES, COLORS, SIZE_SETS, GUIDES, guideBySlug, childrenOf, MASTER_FAQ,
} from '../data/index.mjs';

/* ------------------------------------------------------------------ shop */
export function shopPage() {
  const all = PRODUCTS;
  const catFilters = [{ id: 'all', name: 'All styles', count: all.length }, ...CATEGORIES.map((c) => ({
    id: c.id,
    name: c.name,
    count: all.filter((p) => p.parent === c.id).length,
  }))];

  const body = `
<div class="wrap crumb-wrap">${crumbs([{ label: 'Home', href: '/' }, { label: 'Shop' }])}</div>

<section class="section--tight" style="padding-top:14px">
  <div class="wrap">
    <span class="eyebrow">Catalogue</span>
    <h1 style="margin:12px 0 14px">All custom hat styles.</h1>
    <p class="lede">${all.length} builds across seven categories, all made in the same workshop from 10 pcs per style. Filter by category or search by name — then open a style to set colour, size and quantity.</p>
    <form class="search-bar" role="search" data-shop-search-form>
      ${ICON.search}
      <input type="search" name="q" placeholder="Search caps: trucker, bucket…" aria-label="Search hat styles" data-shop-search autocomplete="off" />
      <button class="btn btn--red btn--sm" type="submit">Search</button>
    </form>
  </div>
</section>

<div class="catnav">
  <div class="wrap catnav__inner">
    <div class="filters" data-shop-filters role="group" aria-label="Filter by category">
      ${catFilters
        .map(
          (c, i) => `<button class="chip" type="button" data-filter="${c.id}" aria-pressed="${i === 0}">${esc(c.name)} <span class="muted">${c.count}</span></button>`
        )
        .join('')}
    </div>
    <div class="shop-bar">
      <span class="shop-count" data-shop-count>${all.length} styles</span>
    </div>
  </div>
</div>

<section class="section--tight">
  <div class="wrap">
    <div class="card-grid" data-shop-grid>
      ${all
        .map(
          (p) => `<div data-item data-cat="${p.parent}" data-search="${esc(p.name.toLowerCase())} ${esc(p.short.toLowerCase())} ${esc(p.parentName.toLowerCase())} ${esc((p.bestFor || '').toLowerCase())}">
        ${productCard(p)}
      </div>`
        )
        .join('')}
    </div>
    <p class="shop-empty muted" data-shop-empty hidden>No styles match that search. <a href="/shop/">Clear the filter</a> or <a href="/contact/">ask us</a> — we can pattern a new shape.</p>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">What every style includes</h2>
        <ul class="checklist">
          <li>One front embroidery position, up to 12 thread colours, included in the piece price</li>
          <li>10 pcs minimum per style, colour and logo — sizes can be mixed</li>
          <li>USD ${site.commercial.sampleFee} physical sample in 2–4 days, credited back at ${site.commercial.sampleRefundAt} pcs</li>
          <li>Nine stock colours plus any Pantone TCX or PMS colour as a lab dip</li>
          <li>Custom Size on every style at the same per-piece price</li>
          <li>30% deposit, 70% before shipment, DDP air available</li>
        </ul>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">Not sure what to pick?</h2>
        <p>Three questions narrow it down: does the logo need a structured or a soft crown, does the wearer need airflow, and does the cap need to hold a shape in a carton.</p>
        <div class="callout callout--tip">
          <strong>Start with the classic 6-panel</strong>
          <p class="small mb-0">It is the safest first sample: mid-profile, structured front, photographs well and fits most heads. Most brands test a logo on it before moving to a dad hat or a trucker.</p>
        </div>
        <a class="link-arrow mt-3" href="/contact/">Ask which build fits your budget ${ICON.arrow}</a>
      </div>
    </div>
  </div>
</section>

${ctaBand({})}
`;

  return page({
    url: '/shop/',
    title: 'All Custom Hat Styles — 28 Builds From 10 Pcs',
    description:
      'Every Raymark build in one filterable catalogue: baseball caps, snapbacks, truckers, golf caps, bucket hats, berets, cowboy hats, kids hats and the custom program. From $3.59/pc.',
    active: 'Shop',
    body,
    jsonLd: [
      itemListSchema({ name: 'Custom hat styles', items: PRODUCTS, url: '/shop/' }),
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop/' }]),
    ],
  });
}

/* ------------------------------------------------------------- size guide */
export function sizeGuidePage() {
  const adultSets = ['classic', 'dad', 'fitted', 'snapback', 'trucker', 'golf', 'visor', 'running', 'bucket', 'wideBucket', 'beret', 'cowboy'];
  const kidSets = ['kidsCap', 'kidsBucket', 'baby'];

  const faqs = [
    { q: 'How do I measure head circumference?', a: 'Run a soft tape around the head about 1 cm above the eyebrows and over the widest part at the back. Keep it level and snug — not tight. That number in centimetres is your size.' },
    { q: 'What does OSFM mean?', a: 'One size fits most. On our caps it covers 55–61 cm thanks to a metal buckle or hook-and-loop strap, which gives about 6 cm of adjustment.' },
    { q: 'What if my measurement is between sizes?', a: 'For adjustable caps, use OSFM. For fitted caps, go up a size — a cap that is slightly loose can be padded with a sweatband insert, but one that is too tight cannot be stretched reliably.' },
    { q: 'Do you make custom sizes?', a: 'Yes, on every style, at the same per-piece price. Send a measurement range, a size grading sheet or a cap that fits and we will pattern to it.' },
    { q: 'How do kids sizes work?', a: 'Three blocks: 47–51 cm for 2–4 years, 48–56 cm for 4–7 and 52–58 cm for 7–12. Baby sun hats are 43–49 cm for 6–24 months. Age bands overlap because head size varies more than age.' },
    { q: 'Do caps shrink?', a: 'Cotton twill shrinks 2–3% on the first wash, which is built into the pattern. Washed and garment-dyed cottons are pre-shrunk. Poly-cotton shrinks under 1%.' },
  ];

  const body = `
<div class="wrap crumb-wrap">${crumbs([{ label: 'Home', href: '/' }, { label: 'Size guide' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Reference</span>
    <h1>Cap size guide.</h1>
    <p class="lede" style="margin-top:16px">Every style's standard size block, the circumference it covers, and how to measure a head properly. Custom Size is available on all of them at the same per-piece price.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">How to measure</h2>
        <ol class="steps-list">
          <li><b>Use a soft tape, not a ruler.</b> A cloth tailor's tape follows the curve of the head.</li>
          <li><b>About 1 cm above the eyebrows.</b> Level around the head, over the widest point at the back.</li>
          <li><b>Snug, not tight.</b> The tape should touch the skin without pressing it.</li>
          <li><b>Write the number in centimetres.</b> Round to the nearest 0.5 cm.</li>
          <li><b>Measure twice.</b> Hair volume changes the reading by up to 1 cm.</li>
        </ol>
        <div class="callout callout--note mt-2">
          <strong>Between two sizes?</strong>
          <p class="small mb-0">Adjustable caps: take OSFM. Fitted caps: size up. A loose fitted cap can be padded; a tight one will not stretch comfortably.</p>
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">Adult sizes by style</h2>
        ${dataTable({
          head: ['Style', 'Size block', 'Circumference'],
          rows: adultSets.map((k) => {
            const set = SIZE_SETS[k];
            const labels = set.rows.map((r) => r.label).filter((l) => l !== 'Custom Size');
            const first = set.rows[0];
            return [
              esc(set.summary.split(',')[0]),
              labels.length > 3 ? `${labels[0]}–${labels[labels.length - 1]} (${labels.length} sizes)` : labels.join(' · '),
              esc(first.cm),
            ];
          }),
        })}
        <p class="small muted mt-2">All sizes above also come in Custom Size. <a href="/contact/">Send a measurement sheet</a> for grading.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">Kids and baby</h2>
        ${dataTable({
          head: ['Style', 'Age block', 'Circumference'],
          rows: kidSets.flatMap((k) => SIZE_SETS[k].rows.filter((r) => !r.custom).map((r) => [esc(SIZE_SETS[k].summary.split(',')[0]), esc(r.label), esc(r.cm)])),
        })}
      </div>
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">Fitted cap grading</h2>
        ${dataTable({
          head: ['Size', 'Circumference', 'Typical adult fit'],
          rows: [
            ['XS', '54.9 cm', 'Small adult / youth'],
            ['S', '55.8 cm', 'Small adult'],
            ['M', '56.8 cm', 'Average adult'],
            ['L', '57.7 cm', 'Average to large adult'],
            ['XL', '59.6 cm', 'Large adult'],
            ['XXL', '60.6 cm', 'XL adult'],
            ['XXXL', '61.5 cm', 'XL adult'],
            ['XXXXL', '63.5 cm', 'Extra large adult'],
          ],
        })}
        <p class="small muted mt-2">Fitted caps have no adjuster, so the block matters. We hold all eight and grade in 0.5 cm steps on a Custom Size order.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Sizing questions' })}</div>
</section>

${ctaBand({ title: 'Send a cap that fits.', text: 'If your market has an unusual size distribution, send one cap that fits well. We reverse-pattern it and grade a size run from it.' })}
`;

  return page({
    url: '/size-guide/',
    title: 'Cap Size Guide — OSFM, Fitted Sizes and Custom Sizing',
    description:
      'Every style’s size block in centimetres: OSFM 55–61 cm adjustable, fitted XS 54.9 cm to XXXXL 63.5 cm, kids 2–12 years, baby 6–24 months. How to measure and order a custom size.',
    active: 'Factory',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Size guide', href: '/size-guide/' }]),
      faqSchema(faqs),
    ],
  });
}

/* ------------------------------------------------------------ colour guide */
export function colorGuidePage() {
  const faqs = [
    { q: 'Can I order a colour that is not in the range?', a: 'Yes. Any Pantone TCX or PMS reference can be lab-dipped during sampling. Custom dyeing adds roughly 10 days to the sample and is quoted per order.' },
    { q: 'Are the swatches accurate?', a: 'No screen is. They are indicative. For a colour-critical order we send a physical colour card or a lab dip before bulk dyeing.' },
    { q: 'Does the thread have to match the cap?', a: 'No — tonal, contrast and metallic threads are all common. Thread is chosen against a physical thread card, which is why we send a stitch-out photo with the sample.' },
    { q: 'How much colour variation between lots?', a: 'Dyed fabric varies between lots. We work to a Delta-E tolerance of about 2 on solid colours and produce against an approved lab dip. Exact matches across separate dye lots are not possible in textile production.' },
  ];

  const body = `
<div class="wrap crumb-wrap">${crumbs([{ label: 'Home', href: '/' }, { label: 'Colour range' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Reference</span>
    <h1>Ten colourways,<br />or your Pantone.</h1>
    <p class="lede" style="margin-top:16px">Nine stock colours across every style, plus Custom Color matched to a Pantone TCX or PMS reference as a lab dip during sampling. Swatches below are indicative; physical cards govern production.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Stock colours', title: 'The range.', text: 'These nine are dyed in bulk and available on every style without a dye lead time.' })}
    <div class="swatch-grid">
      ${COLORS.map(
        (c) => `<div class="swatch-card">
        <div class="swatch-card__chip" style="background:${c.hex}"><span>${esc(c.name)}</span></div>
        <div class="swatch-card__body">
          <h3>${esc(c.name)}</h3>
          <p class="mono muted">${esc(c.pantone)}</p>
          <p class="small muted mb-0">${c.custom ? 'Any Pantone TCX or PMS reference, lab-dipped during sampling. Adds about 10 days to the sample.' : c.light ? 'Light tone — consider a contrast under-visor to hide marks.' : 'Deep tone — colourfastness grade 4; expect slight fade after repeated washing.'}</p>
        </div>
      </div>`
      ).join('')}
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">How custom colour works</h2>
        <ol class="steps-list">
          <li><b>Send the reference.</b> A Pantone TCX or PMS number, or a physical swatch you already have.</li>
          <li><b>We lab-dip.</b> A small dye lot is produced and compared to the reference.</li>
          <li><b>You approve the dip.</b> Not a screen, the physical dip.</li>
          <li><b>Bulk dyes to the approved dip.</b> Panels are cut from the same dye lot wherever possible.</li>
        </ol>
        <p class="small muted">Custom dyeing adds about 10 days to the sample lead time and is quoted per order. On a 10-pc run the dye minimum can make it uneconomic — we will tell you when that is the case.</p>
      </div>
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">Light and dark behave differently</h2>
        ${dataTable({
          head: ['Tone', 'What to expect', 'Mitigation'],
          rows: [
            ['Black / Navy / Charcoal', 'Grade 4 colourfastness; slight fade over years', 'Wash cold, air dry, avoid direct sun storage'],
            ['Red / Royal Blue', 'Most prone to visible fade', 'Poly-cotton blend holds colour longer'],
            ['White / Light Grey', 'Shows marks, especially on the brim', 'Contrast or dark under-visor'],
            ['Khaki / Tan / Olive', 'Good colour stability', 'None needed'],
            ['Pantone custom', 'Depends on the base fabric', 'Approve a physical lab dip'],
          ],
        })}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap narrow-copy">${faqBlock(faqs, { title: 'Colour questions' })}</div>
</section>

${ctaBand({ title: 'Send the Pantone code.', text: 'We will tell you whether it is a stock colour, a dye-to-match, or a colour better achieved on a different fabric.' })}
`;

  return page({
    url: '/color-guide/',
    title: 'Custom Cap Colours — 9 Stock Shades + Pantone Matching',
    description:
      'Black, white, navy, charcoal, light grey, khaki, olive, royal blue and red, plus Pantone TCX/PMS custom dyeing with a lab dip. How each tone behaves and how to match a brand palette.',
    active: 'Factory',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Colour range', href: '/color-guide/' }]),
      faqSchema(faqs),
    ],
  });
}

/* ---------------------------------------------------------------- guides */
export function guidesHubPage() {
  const body = `
<div class="wrap crumb-wrap">${crumbs([{ label: 'Home', href: '/' }, { label: 'Guides' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Guides</span>
    <h1>Buying guides for<br />custom headwear.</h1>
    <p class="lede" style="margin-top:16px">Four long-form guides on the decisions that actually change price, look and risk: how ordering works, how MOQ maths works, which decoration to choose, and which fabric to pick.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="card-grid card-grid--3">
      ${GUIDES.map(
        (g) => `<a class="aside-card" href="/guides/${g.slug}/" style="text-decoration:none;display:flex;flex-direction:column;gap:8px">
        <span class="mono" style="color:var(--red)">${g.read} MIN READ</span>
        <h3 style="font-size:1.2rem">${esc(g.title)}</h3>
        <p class="small muted mb-0">${esc(g.desc)}</p>
        <span class="link-arrow" style="margin-top:auto;padding-top:10px;font-size:.82rem">Read ${ICON.arrow}</span>
      </a>`
      ).join('')}
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Quick facts', title: 'The numbers behind every guide.', link: '/pricing/', linkLabel: 'Price list' })}
    <div class="grid g3" style="gap:24px">
      ${[
        ['10 pcs', 'Minimum per style, colour and logo. Sizes mix inside the lot.'],
        ['1.25×', 'Short-run factor on 10–49 pcs, because setup does not scale down.'],
        [`$${site.commercial.sampleFee}`, `Sample per style in 2–4 days, credited back at ${site.commercial.sampleRefundAt} pcs.`],
        ['2–4 days', 'Physical sample after artwork confirmation.'],
        ['12–18 days', 'Bulk production after sample approval.'],
        ['8–12 days', 'DDP air to the US West Coast, duty paid.'],
      ]
        .map(
          ([b, s]) => `<div class="aside-card"><h3 style="font-family:var(--ff-display);font-size:1.4rem;text-transform:uppercase">${esc(b)}</h3><p class="small muted mb-0">${esc(s)}</p></div>`
        )
        .join('')}
    </div>
  </div>
</section>

${ctaBand({})}
`;

  return page({
    url: '/guides/',
    title: 'Custom Cap Guides — Ordering, MOQ, Fabric',
    description:
      'Four guides covering the custom cap order process, how the 10-pc minimum and 1.25× factor work, embroidery vs print vs patch, and which fabric suits which market.',
    active: 'Factory',
    body,
    jsonLd: [breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }])],
  });
}

export function guidePage(g) {
  const related = (g.related || []).map((r) => guideBySlug[r]).filter(Boolean);

  const body = `
<div class="wrap crumb-wrap">
  ${crumbs([{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: g.title }])}
</div>

<article class="section--tight" style="padding-top:14px">
  <div class="wrap">
    <div class="article-layout">
      <div class="prose">
        <span class="eyebrow">${esc(g.eyebrow)}</span>
        <h1 style="margin:14px 0 16px">${esc(g.h1)}</h1>
        <div class="meta-line">
          <span>${g.read} min read</span>
          <span>Updated ${esc(g.updated)}</span>
          <span>By ${esc(site.legalName)}</span>
        </div>
        <div class="tldr">
          <span class="mono">THE SHORT ANSWER</span>
          <p>${esc(g.answer)}</p>
        </div>
        ${g.sections
          .map(
            (s) => `<h2 id="${esc(s.h2.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))}">${esc(s.h2)}</h2>
          ${(s.paras || []).map((p) => `<p>${esc(p)}</p>`).join('')}
          ${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
          ${
            s.table
              ? dataTable({
                  caption: s.table.caption,
                  head: s.table.head,
                  rows: s.table.rows.map((r) => r.map((c) => esc(c))),
                })
              : ''
          }`
          )
          .join('')}
        ${faqBlock(g.faqs, { title: 'Questions on this guide' })}
        <div class="cta-band__actions" style="margin-top:28px">
          <a class="btn btn--red" href="/contact/">Ask a question ${ICON.arrow}</a>
          <a class="btn btn--ghost" href="${waLink(`Hi Raymark, I read the ${g.title} and have a question.`)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
        </div>
      </div>
      <aside class="aside">
        <div class="aside-card">
          <h3>In this guide</h3>
          <ul>
            ${g.sections.map((s) => `<li><a href="#${esc(s.h2.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))}">${esc(s.h2)}</a></li>`).join('')}
          </ul>
        </div>
        <div class="aside-card">
          <h3>The numbers</h3>
          <ul>
            <li>Minimum ${site.commercial.moq} pcs per style</li>
            <li>Sample USD ${site.commercial.sampleFee}, ${site.factory.sampleDays}</li>
            <li>Bulk ${site.factory.bulkDays}</li>
            <li>DDP US West 8–12 days</li>
          </ul>
        </div>
        <a class="btn btn--red btn--block" href="/pricing/">See the price list ${ICON.arrow}</a>
      </aside>
    </div>
  </div>
</article>

${related.length ? `<section class="section section--paper2">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Keep reading', title: 'Related guides.', link: '/guides/', linkLabel: 'All guides' })}
    <div class="card-grid card-grid--3">
      ${related
        .map(
          (r) => `<a class="aside-card" href="/guides/${r.slug}/" style="text-decoration:none">
        <span class="mono" style="color:var(--red)">${r.read} MIN</span>
        <h3 style="margin-top:8px">${esc(r.title)}</h3>
        <p class="small muted mb-0">${esc(r.desc)}</p>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>` : ''}

${ctaBand({})}
`;

  return page({
    url: `/guides/${g.slug}/`,
    title: g.serp,
    description: g.desc,
    active: 'Factory',
    body,
    jsonLd: [
      articleSchema(g),
      breadcrumbSchema([
        { label: 'Home', href: '/' },
        { label: 'Guides', href: '/guides/' },
        { label: g.title, href: `/guides/${g.slug}/` },
      ]),
      faqSchema(g.faqs),
    ],
  });
}
