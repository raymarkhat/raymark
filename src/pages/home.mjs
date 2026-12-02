import { site, tiersFor } from '../site.config.mjs';
import {
  page, esc, productCard, categoryCard, ctaBand, dataTable, faqBlock, facts, ICON, capImg, sectionHead,
  stepsGrid, trustStrip, waLink, money,
} from '../lib/ui.mjs';
import { organizationSchema, websiteSchema, faqSchema } from '../lib/seo.mjs';
import { CATEGORIES, PRODUCTS, GUIDES, PROCESS_STEPS, MASTER_FAQ, childrenOf } from '../data/index.mjs';

const HERO = ['classic-baseball-cap', 'dad-hats', 'trucker-caps'];

export function homePage() {
  const heroCaps = HERO.map((s) => PRODUCTS.find((p) => p.slug === s));
  const featured = ['custom-baseball-caps', 'trucker-caps', 'cotton-bucket-hats', 'kids-baseball-caps']
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter(Boolean);
  const tierExample = tiersFor(4.6);
  const homeFaqs = MASTER_FAQ.slice(0, 6);

  const body = `
<section class="hero">
  <div class="wrap hero__grid">
    <div>
      <span class="eyebrow">Heze, Shandong → United States &amp; Europe</span>
      <h1><span class="line">Custom caps,</span><span class="line">from <span class="hl">10 pcs</span>.</span></h1>
      <p class="hero__sub">Baseball caps, dad hats, truckers, bucket hats and kids hats with your logo — cut, embroidered and sewn in our own 420 m² workshop. Physical sample in 2–4 days, bulk in 12–18 days, DDP to your door.</p>
      <div class="hero__ctas">
        <a class="btn btn--red" href="/custom-hat/">See the custom program ${ICON.arrow}</a>
        <a class="btn btn--ghost" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} WhatsApp ${esc(site.phoneDisplay)}</a>
      </div>
      <form class="search-bar" action="./shop/" method="get" role="search">
        ${ICON.search}
        <input type="search" name="q" placeholder="Search caps: trucker, bucket…" aria-label="Search hat styles" />
        <button class="btn btn--red btn--sm" type="submit">Search</button>
      </form>
      <div class="hero__stats">
        <div class="hero__stat"><b>10 pcs</b><span>Minimum per style</span></div>
        <div class="hero__stat"><b>2–4 days</b><span>Physical sample</span></div>
        <div class="hero__stat"><b>12–18 days</b><span>Bulk production</span></div>
        <div class="hero__stat"><b>$${tierExample[tierExample.length - 1].price}</b><span>From / pc at 1,000</span></div>
      </div>
    </div>
    <div class="hero__visual">
      <div class="hero__stage">
        <div class="hero__caps">
          <div class="hero__cap hero__cap--main"><img src="${capImg(heroCaps[0].slug)}" alt="Custom navy 6-panel baseball cap with embroidered logo" width="900" height="760" fetchpriority="high" decoding="async" /></div>
          <div class="hero__cap hero__cap--left"><img src="${capImg(heroCaps[1].slug)}" alt="Custom khaki unstructured dad hat" width="900" height="760" loading="lazy" decoding="async" /></div>
          <div class="hero__cap hero__cap--right"><img src="${capImg(heroCaps[2].slug)}" alt="Custom trucker cap with mesh back" width="900" height="760" loading="lazy" decoding="async" /></div>
        </div>
        <div class="hero__sticker"><b>10 pcs</b><span>Minimum</span></div>
        <div class="hero__note">Factory direct since <b>${site.founded}</b></div>
      </div>
    </div>
  </div>
</section>

${trustStrip()}

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <span class="eyebrow">The direct answer</span>
        <h2 style="margin:12px 0 18px">What Raymark actually does.</h2>
        <div class="tldr">
          <p>Heze Raymark International Trade Co., Ltd is a custom hat manufacturer in Heze, Shandong, China, founded in ${site.founded}. We make custom baseball caps, dad hats, trucker caps, bucket hats, golf caps, kids hats, berets and cowboy hats from <strong>10 pcs per style</strong>, with a physical sample in <strong>2–4 days</strong> and bulk production in <strong>12–18 days</strong>. Best-selling entry price is <strong>$4.60 per piece at 50 pcs</strong> for a classic 6-panel with one front embroidery.</p>
        </div>
        <p class="muted" style="margin-top:16px">All 18 staff, four Tajima TMCR-V12 embroidery machines and 12 sewing machines sit in one workshop, so a mixed order of caps, buckets and kids hats does not get split between suppliers.</p>
        <a class="link-arrow" href="/about/" style="margin-top:6px">Inside the workshop ${ICON.arrow}</a>
      </div>
      <div>
        ${facts([
          ['2014', 'Founded'],
          ['420 m²', 'Workshop'],
          ['18', 'Staff'],
          ['25,000', 'Caps / month'],
        ])}
        ${facts([
          ['4', 'Tajima embroidery'],
          ['12', 'Sewing machines'],
          ['40,000', 'Peak capacity / month'],
          ['8', 'Export markets'],
        ])}
        <div class="callout callout--note" style="margin-top:18px">
          <strong>Capacity, not a claim</strong>
          <p class="small mb-0">25,000 caps a month at normal load, 40,000 at peak. Production breakdown: cutting 3, embroidery 3, sewing 5, QC 3 — plus a 3-person sample team.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'The catalogue',
      title: 'Seven categories,<br />one workshop.',
      text: 'Pick a category, choose a build, set the colour and the size. Everything is made on the same floor, so one order can mix categories and ship in one carton.',
      link: '/shop/',
      linkLabel: 'All styles',
    })}
    <div class="cat-tiles">${CATEGORIES.map((c) => categoryCard(c)).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <span class="eyebrow">Why buyers choose us</span>
        <h2 style="margin:12px 0 8px">Three reasons,<br />no adjectives.</h2>
        <div class="stack" style="margin-top:26px">
          <div style="border-top:1px solid var(--line);padding-top:20px">
            <span class="mono" style="color:var(--red)">01</span>
            <h3 style="font-size:1.12rem;margin:6px 0 8px">Small batch, all processes in-house</h3>
            <p class="small muted mb-0">Embroidery, screen print, woven labels, patches and sewing are done by one team. No splitting a 40-pc order across three factories and three freight bills.</p>
          </div>
          <div style="border-top:1px solid var(--line);padding-top:20px">
            <span class="mono" style="color:var(--red)">02</span>
            <h3 style="font-size:1.12rem;margin:6px 0 8px">Own sample team, 2–4 days</h3>
            <p class="small muted mb-0">Three people do nothing but samples. You hold the fabric, the stitch density and the colour before 1,000 caps exist — the cheapest way to avoid a remake.</p>
          </div>
          <div style="border-top:1px solid var(--line);padding-top:20px">
            <span class="mono" style="color:var(--red)">03</span>
            <h3 style="font-size:1.12rem;margin:6px 0 8px">Knows the US and EU paperwork</h3>
            <p class="small muted mb-0">CPSIA-aware trims for kids, azo-free dyes, colourfastness grade 4, and material declarations we can pass to your broker. No invented ISO badge.</p>
          </div>
        </div>
      </div>
      <div>
        <div class="tile tile--ink" style="grid-template-columns:1fr;min-height:0">
          <div class="tile__body">
            <span class="eyebrow" style="color:#e9c98a">Worked example</span>
            <h3>$4.60 / pc: what it includes</h3>
            <ul class="tile__list">
              <li>Classic 6-panel, 260–280 gsm cotton twill</li>
              <li>One front embroidery, up to 12 thread colours</li>
              <li>Metal buckle or hook-and-loop strap</li>
              <li>Any of the nine stock colours, or Pantone at sample stage</li>
              <li>Individual polybag, packed for DDP air</li>
            </ul>
            <p class="small" style="color:#b8b3a6">At 50 pcs. 10–49 pcs carry a 1.25× short-run factor; 100+ drops to $4.37, 1,000+ to $3.59.</p>
            <a class="btn btn--light" href="/pricing/" style="margin-top:6px">Full pricing logic ${ICON.arrow}</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:48px;align-items:start">
      <div>
        ${sectionHead({ eyebrow: 'Pricing', title: 'Transparent tiers.', text: 'Unit price at 50 pcs is the reference. Short runs carry a 1.25× factor; volume goes down from there.' })}
        ${dataTable({
          caption: 'Classic 6-panel with one front embroidery, USD per piece',
          head: ['Quantity', 'Unit price', 'What changes'],
          rows: [
            ['10–49 pcs', '$5.75', '1.25× short-run factor'],
            ['50–99 pcs', '$4.60', 'Reference price'],
            ['100–499 pcs', '$4.37', '−5%'],
            ['500–999 pcs', '$3.96', '−14%'],
            ['1,000+ pcs', '$3.59', '−22%'],
          ],
        })}
        <a class="link-arrow mt-2" href="/pricing/">All styles and the MOQ maths ${ICON.arrow}</a>
      </div>
      <div>
        ${sectionHead({ eyebrow: 'Freight', title: 'DDP to the US West.', text: 'Duties and delivery included. Estimated on chargeable weight — caps cube out before they weigh out.' })}
        ${dataTable({
          caption: 'DDP air freight estimate to a US West Coast address',
          head: ['Order size', 'Freight estimate', 'Included'],
          rows: [
            ['10 caps', '$68', 'Duty, delivery, 8–12 days'],
            ['100 caps', '$182', 'Duty, delivery, 8–12 days'],
            ['500 caps', '$862', 'Duty, delivery, 8–12 days'],
          ],
        })}
        <div class="notice mt-2">
          <span>${ICON.check}</span>
          <span>Estimates, not a rate card. We confirm on the packed carton count before you pay. <a href="/shipping-and-lead-times/">Shipping detail</a>.</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'How it works',
      title: 'Six steps, no surprises.',
      text: 'From artwork to your door in about four to five weeks on a first order. A repeat order skips sampling.',
      link: '/how-ordering-works/',
      linkLabel: 'The full process',
    })}
    ${stepsGrid(PROCESS_STEPS)}
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Most ordered',
      title: 'Where most buyers start.',
      text: 'Four builds that cover a first drop, a summer range, a team order and a kids line.',
      link: '/shop/',
      linkLabel: 'All styles',
    })}
    <div class="card-grid">${featured.map((p) => productCard(p)).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <span class="eyebrow">Case study</span>
        <h2 style="margin:12px 0 16px">1,200 caps, 3D puff,<br />15 days.</h2>
        <p>${esc(site.caseStudy.summary)}</p>
        <div class="facts" style="grid-template-columns:repeat(2,1fr);margin-top:20px">
          <div class="fact"><b>1,200</b><span>Pieces</span></div>
          <div class="fact"><b>15 days</b><span>Proof to dispatch</span></div>
          <div class="fact"><b>3D puff</b><span>Decoration</span></div>
          <div class="fact"><b>4</b><span>Colourways</span></div>
        </div>
        <a class="link-arrow mt-3" href="/case-study/">Read the case study ${ICON.arrow}</a>
      </div>
      <div>
        <span class="eyebrow">Tested, not certified</span>
        <h2 style="margin:12px 0 16px">The numbers we can prove.</h2>
        ${dataTable({
          head: ['Test', 'Result', 'Where it comes from'],
          rows: [
            ['UV protection', site.quality.upf, 'Fabric mill report'],
            ['Colourfastness', site.quality.colorfastness, 'Grey-scale check per lot'],
            ['Formaldehyde', site.quality.formaldehyde, 'Mill declaration'],
            ['Azo dyes', site.quality.azo, 'Mill declaration'],
          ],
        })}
        <p class="small muted mt-2">We hold no ISO, BSCI or WRAP factory certificate and never claim one. These are measured fabric and lot figures we can document for your compliance file. <a href="/quality-and-compliance/">How compliance works</a>.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Reference',
      title: 'The questions buyers ask first.',
      link: '/faq/',
      linkLabel: 'All 14 answers',
    })}
    <div class="grid g2" style="gap:40px;align-items:start">
      <div>${faqBlock(homeFaqs.slice(0, 3), { title: 'Ordering' })}</div>
      <div>${faqBlock(homeFaqs.slice(3, 6), { title: 'Pricing and shipping' })}</div>
    </div>
  </div>
</section>

${ctaBand({})}
`;

  return page({
    url: '/',
    title: 'Custom Hat Factory: 10 Pcs Min, 2–4 Day Samples',
    description:
      'Custom baseball caps and hats from 10 pcs per style. Own workshop in Heze, Shandong since 2014: 2–4 day samples, 12–18 day bulk, DDP to the US, UPF 50+ fabrics, transparent tier pricing.',
    active: 'Home',
    body,
    jsonLd: [organizationSchema(), websiteSchema(), faqSchema(homeFaqs)],
  });
}
