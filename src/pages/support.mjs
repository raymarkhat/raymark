import { site, waLink, mailLink } from '../site.config.mjs';
import {
  page, esc, crumbs, ctaBand, dataTable, faqBlock, ICON, notice, sectionHead,
} from '../lib/ui.mjs';
import { breadcrumbSchema, faqSchema, contactSchema, organizationSchema } from '../lib/seo.mjs';
import { MASTER_FAQ, PRODUCTS, CATEGORIES, PAGES } from '../data/index.mjs';

export function faqPage() {
  const groups = [
    { title: 'Ordering and minimums', items: MASTER_FAQ.slice(0, 5) },
    { title: 'Pricing, payment and shipping', items: MASTER_FAQ.slice(5, 11) },
    { title: 'Factory, compliance and markets', items: MASTER_FAQ.slice(11) },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'FAQ' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">FAQ</span>
    <h1>The questions buyers ask<br />before they order.</h1>
    <p class="lede" style="margin-top:16px">Straight answers on minimums, pricing, sampling, lead times, freight and the certifications we do not hold. If something is missing, ask on WhatsApp — replies within 12 working hours.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      ${groups
        .map(
          (g) => `<div>
        <h2 style="font-size:clamp(1.4rem,2.2vw,1.8rem);margin-bottom:8px">${esc(g.title)}</h2>
        ${faqBlock(g.items, { title: '' })}
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Still deciding', title: 'Read the detail.', text: 'The guides go deeper on the decisions that change the price and the look.', link: '/guides/', linkLabel: 'All guides' })}
    <div class="card-grid card-grid--3">
      <a class="aside-card" href="/pricing/" style="text-decoration:none">
        <h3>Pricing &amp; MOQ</h3>
        <p class="small muted mb-0">Every style at five quantity tiers, and why 10–49 pcs carry a 1.25× factor.</p>
      </a>
      <a class="aside-card" href="/sampling/" style="text-decoration:none">
        <h3>Sampling</h3>
        <p class="small muted mb-0">What the USD 30 sample covers, the 2–4 day timeline, and what to check when it lands.</p>
      </a>
      <a class="aside-card" href="/shipping-and-lead-times/" style="text-decoration:none">
        <h3>Shipping &amp; DDP</h3>
        <p class="small muted mb-0">DDP estimates for 10 / 100 / 500 caps and transit times by market.</p>
      </a>
    </div>
  </div>
</section>

${ctaBand({})}
`;

  return page({
    url: '/faq/',
    title: 'Custom Hat FAQ — MOQ, Pricing, Lead Times',
    description:
      'Answers to the 14 questions buyers ask most: 10-pc minimum, tier pricing, USD 30 samples, 12–18 day production, DDP freight, payment terms and the certifications we do not hold.',
    active: 'FAQ',
    body,
    jsonLd: [
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'FAQ', href: '/faq/' }]),
      faqSchema(MASTER_FAQ),
    ],
  });
}

export function contactPage() {
  const options = [
    { label: 'Custom cap prices', value: 'Pricing & MOQ' },
    { label: 'A sample before I commit', value: 'Sampling' },
    { label: 'Shipping and lead time', value: 'Shipping & DDP' },
    { label: 'A custom shape or fabric', value: 'Custom development' },
    { label: 'Club, event or corporate run', value: 'Club / event program' },
  ];

  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Contact' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Contact</span>
    <h1>Tell us what you need.<br />Quote in one working day.</h1>
    <p class="lede" style="margin-top:16px">Send artwork, quantity and a deadline and you get a priced quote with a digital proof — no account, no card, no obligation. WhatsApp is fastest; email is fine too.</p>
    <div class="hero__ctas btn-row" style="margin-top:24px">
      <a class="btn btn--red" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} <span class="only-desktop">WhatsApp ${esc(site.phoneDisplay)}</span><span class="only-mobile">WhatsApp</span></a>
      <a class="btn btn--ghost" href="${mailLink('Custom cap inquiry')}">${ICON.mail} <span class="only-desktop">${esc(site.email)}</span><span class="only-mobile">E-Mail</span></a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:8px">Build your inquiry</h2>
        <p class="small muted">Fill this in and the button below opens WhatsApp or your email client with the whole brief written out. Nothing is stored on a server.</p>
        <form class="form-grid" data-quote-form novalidate>
          <label class="field">
            <span>Your name</span>
            <input type="text" name="name" autocomplete="name" required placeholder="Jordan Lee" />
          </label>
          <label class="field">
            <span>Company</span>
            <input type="text" name="company" autocomplete="organization" placeholder="Northline Apparel" />
          </label>
          <label class="field">
            <span>Email</span>
            <input type="email" name="email" autocomplete="email" required placeholder="you@company.com" />
          </label>
          <label class="field">
            <span>Country / postcode</span>
            <input type="text" name="location" autocomplete="postal-code" placeholder="Los Angeles, CA 90015" />
          </label>
          <label class="field">
            <span>What do you need?</span>
            <select name="topic">
              ${options.map((o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('')}
            </select>
          </label>
          <label class="field">
            <span>Quantity (pcs)</span>
            <input type="number" name="qty" min="10" step="10" value="50" inputmode="numeric" />
          </label>
          <label class="field" style="grid-column:1/-1">
            <span>Style, colour, decoration, deadline</span>
            <textarea name="details" rows="4" placeholder="Classic 6-panel in navy, 3D puff front logo, 50 pcs, needed by 15 March. Vector logo attached."></textarea>
          </label>
          <div class="btn-row" style="grid-column:1/-1;display:flex;gap:10px">
            <button class="btn btn--red" type="submit" data-quote-wa>${ICON.wa} <span class="only-desktop">Send on WhatsApp</span><span class="only-mobile">WhatsApp</span></button>
            <button class="btn btn--ghost" type="button" data-quote-mail>${ICON.mail} <span class="only-desktop">Send by email</span><span class="only-mobile">E-Mail</span></button>
          </div>
          <p class="form-note" style="grid-column:1/-1">No payment, no account. We reply within 12 working hours with a price, a proof time and a freight estimate.</p>
        </form>
      </div>
      <div>
        <h2 style="font-size:clamp(1.6rem,2.8vw,2.2rem);margin-bottom:16px">Direct lines</h2>
        <div class="aside-card">
          <h3>WhatsApp / telephone</h3>
          <p class="mb-0"><a href="tel:${site.phoneE164}">${esc(site.phoneDisplay)}</a></p>
          <p class="small muted mb-0">${esc(site.hours)}</p>
        </div>
        <div class="aside-card">
          <h3>Email</h3>
          <p class="mb-0"><a href="mailto:${site.email}">${esc(site.email)}</a></p>
          <p class="small muted mb-0">${esc(site.replyTime)}</p>
        </div>
        <div class="aside-card">
          <h3>Who you will talk to</h3>
          <ul>
            ${site.people.map((p) => `<li><strong>${esc(p.name)}</strong> — ${esc(p.role)}</li>`).join('')}
          </ul>
        </div>
        <div class="aside-card">
          <h3>Factory</h3>
          <p class="small mb-0">${esc(site.address.full)}</p>
          <p class="small muted mb-0">Visits by appointment — Heze is about 2 hours by high-speed rail from Jinan.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Before you write', title: 'Five things that get you a firm quote faster.' })}
    <div class="grid g3" style="gap:24px">
      ${[
        ['Vector artwork', 'AI, EPS or PDF with live paths. A screenshot adds a redraw day.'],
        ['Quantity per colourway', 'Each colourway is its own 10-pc minimum; tell us the split.'],
        ['Colour references', 'Pantone TCX or PMS codes, or the hex from your brand guide.'],
        ['Style or a reference cap', 'A product page link or a photo is enough to identify the build.'],
        ['Destination postcode', 'So DDP freight is in the quote, not bolted on later.'],
      ]
        .map(
          ([t, d]) => `<div class="aside-card">
        <h3>${esc(t)}</h3>
        <p class="small muted mb-0">${esc(d)}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>

${ctaBand({ title: 'Prefer to just talk?', text: 'WhatsApp is answered by Kang Tao, our foreign trade manager, between 09:00 and 21:00 China time, seven days a week.' })}
`;

  return page({
    url: '/contact/',
    title: 'Contact Raymark — Quote in One Working Day',
    description:
      'Contact Heze Raymark for custom cap pricing: WhatsApp +86 159 5435 8307 or info@raymarkhat.com. Send artwork and quantity for a priced quote with a digital proof within one working day.',
    active: 'Contact',
    body,
    jsonLd: [
      contactSchema(),
      breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact/' }]),
    ],
  });
}

export function cartPage() {
  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Quote List' }])}</div>

<section class="section--tight" style="padding-top:10px">
  <div class="wrap">
    <span class="eyebrow">Quote List</span>
    <h1 style="margin:12px 0 14px">Your inquiry list.</h1>
    <p class="lede">Add caps anywhere on the site, set quantities here, then send the whole list in one message. There is no checkout and no payment — we reply with a priced quote and a proof.</p>
  </div>
</section>

<section class="section--tight" style="padding-top:0">
  <div class="wrap cart-layout">
    <div data-cart-root>
      <div class="cart-empty" data-cart-empty>
        <h2 style="font-size:1.4rem;margin-bottom:8px">Nothing on the list yet.</h2>
        <p class="muted">Start from the <a href="/shop/">catalogue</a>, the <a href="/custom-hat/">custom program</a> or the <a href="/pricing/">price list</a>.</p>
        <a class="btn btn--red mt-2" href="/shop/">Browse styles ${ICON.arrow}</a>
      </div>
      <div class="cart-list" data-cart-list hidden></div>
    </div>

    <aside class="summary" data-cart-summary hidden>
      <h2 style="font-size:1.15rem;margin-bottom:14px">Inquiry summary</h2>
      <div data-cart-summary-body></div>
      <div class="cart-ship">
        <label for="ship-to">Ship to (city / postcode)</label>
        <input id="ship-to" type="text" placeholder="Los Angeles, CA 90015" autocomplete="postal-code" />
        <label for="need-by">Needed by (optional)</label>
        <input id="need-by" type="text" placeholder="15 March" />
      </div>
      <div class="summary__actions btn-row" style="margin-top:18px">
        <a class="btn btn--red btn--block" data-cart-wa href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} <span class="only-desktop">Send on WhatsApp</span><span class="only-mobile">WhatsApp</span></a>
        <a class="btn btn--ghost btn--block" data-cart-mail href="${mailLink('Custom cap inquiry')}">${ICON.mail} <span class="only-desktop">Send by email</span><span class="only-mobile">E-Mail</span></a>
        <button class="btn btn--outline btn--block" type="button" data-cart-copy>Copy the summary</button>
      </div>
      <p class="small muted mt-2 mb-0">The message includes style, colour, size, quantity and an indicative total. We confirm the real price against your artwork.</p>
    </aside>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap narrow-copy">
    <h2 style="font-size:1.4rem;margin-bottom:10px">What happens after you send it</h2>
    <ol class="steps-list">
      <li><b>We read the list and check feasibility</b> — fabric, colourway and decoration. One working day.</li>
      <li><b>You get a priced quote with DDP freight</b> and a digital proof on the actual shape and colour.</li>
      <li><b>Sample, approval, 30% deposit, production.</b> The standard six-step process applies.</li>
    </ol>
    <p class="small muted">No payment is taken on this site. <a href="/how-ordering-works/">See the full process</a>.</p>
  </div>
</section>

${ctaBand({ title: 'Not sure which build you need?', text: 'Tell us the use case and the budget per cap. We will point at the two builds that fit instead of the most expensive one.' })}
`;

  return page({
    url: '/inquiry-cart/',
    title: 'Your Quote List — Send an Inquiry to Raymark',
    description:
      'Review the caps you added, set quantities and send the whole list to Raymark by WhatsApp or email. No checkout, no online payment — you get a priced quote and a proof.',
    active: '',
    body,
    noindex: true,
    jsonLd: [breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Quote List', href: '/inquiry-cart/' }])],
  });
}

const POLICY_SECTIONS = [
  {
    h2: 'Minimum order and short-run pricing',
    p: [
      `The minimum is ${site.commercial.moq} pcs per style, colour and logo. Sizes can be mixed inside one lot. Ten to 49 pcs are priced at ${site.commercial.moqSurcharge}× the 50-pc unit price, because digitising, proofing and machine setup cost the same on a short run as on a long one.`,
      'Each additional logo starts its own 10-pc minimum and its own setup. Each additional colourway also starts its own 10-pc minimum.',
    ],
  },
  {
    h2: 'Sampling',
    p: [
      `A physical pre-production sample is USD ${site.commercial.sampleFee} per style, including one embroidery setup and express freight. It ships in 2–4 days after artwork confirmation. One revision round is included.`,
      `The sample fee is credited back in full on a bulk order of ${site.commercial.sampleRefundAt} pcs or more of that style. Below ${site.commercial.sampleRefundAt} pcs it is not refundable.`,
    ],
  },
  {
    h2: 'Payment',
    p: [
      `${site.commercial.deposit}% deposit to start production, ${site.commercial.balance}% balance before shipment. T/T, or Alibaba Trade Assurance if you prefer escrow.`,
      'No card or gateway payment is taken on this website. Every order is quoted, approved and invoiced directly.',
    ],
  },
  {
    h2: 'Lead times',
    p: [
      `Bulk production is ${site.factory.bulkDays} after you approve the physical sample and the deposit clears. DDP air to the US West Coast is a further 8–12 days door to door; Europe 9–14 days.`,
      'Lead times are quoted in working days and exclude Chinese public holidays. If your order depends on a fixed date, tell us the date before you order so we can confirm the artwork cut-off in writing.',
    ],
  },
  {
    h2: 'Returns and remakes',
    p: [
      site.policy.returns,
      'Report a problem within 15 days of delivery with photos and the carton number. We will confirm whether it is a production fault and, if it is, remake or exchange the affected pieces at our cost.',
    ],
  },
  {
    h2: 'Warranty',
    p: [
      site.policy.warranty,
      'Warranty covers production defects, not wear. A cap that has been worn daily for a year and has faded in the sun is behaving normally.',
    ],
  },
  {
    h2: 'Artwork and intellectual property',
    p: [
      'You confirm that you own or are licensed to use every logo, crest, wordmark and image you send us. We digitise and produce only from artwork you have the right to use.',
      'We do not reproduce professional league, team, brand or character trademarks. If an order appears to contain one, we will ask for written authorisation from the rights holder before production.',
    ],
  },
  {
    h2: 'Colour and measurement tolerance',
    p: [
      'Dyed fabric varies between lots. We match to an approved lab dip or physical sample and work to a Delta-E tolerance of about 2 on solid colours; exact matches across separate dye lots are not possible in textile production.',
      'Finished measurements are within ±0.5 cm of the size sheet. Embroidered logos can pull a soft panel by 2–3 mm, which we check on the sample.',
    ],
  },
  {
    h2: 'Data and privacy',
    p: [
      'We keep your contact details, artwork and order records to produce and ship your order. We do not sell or share them with third parties beyond the freight and payment providers needed to fulfil the order.',
      'This site sets no advertising cookies and runs no tracking pixels. The quote list is stored in your own browser, not on our server.',
    ],
  },
];

export function policiesPage() {
  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Policies' }])}</div>

<section class="phero">
  <div class="wrap">
    <span class="eyebrow">Terms</span>
    <h1>Ordering policies,<br />in plain English.</h1>
    <p class="lede" style="margin-top:16px">Minimums, sampling, payment, lead times, returns, warranty, artwork ownership and tolerances — the commercial terms that apply to every order, written so you can check them before you commit.</p>
  </div>
</section>

<section class="section">
  <div class="wrap narrow-copy prose">
    ${POLICY_SECTIONS.map(
      (s) => `<h2>${esc(s.h2)}</h2>${s.p.map((t) => `<p>${esc(t)}</p>`).join('')}`
    ).join('')}
    <p class="small muted" style="margin-top:32px">Last updated 30 November 2026. Questions on any of this: <a href="mailto:${site.email}">${esc(site.email)}</a>.</p>
  </div>
</section>

${ctaBand({ title: 'Clear on the terms?', text: 'Send artwork and quantity when you are ready. We will confirm the price, the lead time and the freight in one reply.' })}
`;

  return page({
    url: '/policies/',
    title: 'Ordering Policies — MOQ, Sampling, Returns',
    description:
      'Raymark ordering terms: 10-pc minimum, 1.25× short-run factor, USD 30 sample credited at 200 pcs, 30/70 payment, 12–18 day production, 15-day defect warranty and artwork ownership rules.',
    active: '',
    body,
    jsonLd: [breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Policies', href: '/policies/' }])],
  });
}

export function privacyPage() {
  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Privacy' }])}</div>
<section class="section">
  <div class="wrap narrow-copy prose">
    <h1>Privacy notice</h1>
    <p class="small muted">Last updated 30 November 2026.</p>
    <h2>What this site collects</h2>
    <p>This is a static website. It sets no advertising cookies, runs no analytics trackers and has no login. The quote list you build is stored in your browser's local storage on your own device and is never transmitted to us unless you press "Send on WhatsApp" or "Send by email".</p>
    <h2>What we receive when you contact us</h2>
    <p>When you send a quote request, we receive the details you include: your name, company, email, location, the goods you are asking about and any artwork you attach. We use it only to quote and fulfil your order.</p>
    <h2>How long we keep it</h2>
    <p>Order and artwork records are kept for as long as needed to support reorders, warranty claims and accounting obligations. Ask us to delete your artwork and we will remove it from active production records.</p>
    <h2>Sharing</h2>
    <p>We share the minimum necessary with freight forwarders and payment providers to deliver and invoice an order. We do not sell data.</p>
    <h2>Contact</h2>
    <p>${esc(site.legalName)}, ${esc(site.address.full)}. Email <a href="mailto:${site.email}">${esc(site.email)}</a>.</p>
    <p class="small muted">This notice describes our practice in plain language; it is not legal advice.</p>
  </div>
</section>`;
  return page({
    url: '/privacy/',
    title: 'Privacy Notice',
    description: 'What raymarkhat.com collects (very little), how quote requests reach us, how long we keep order records, and how to ask for deletion.',
    active: '',
    body,
    jsonLd: [breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Privacy', href: '/privacy/' }])],
  });
}

export function termsPage() {
  const body = `
<div class="wrap" style="padding-top:22px">${crumbs([{ label: 'Home', href: '/' }, { label: 'Terms' }])}</div>
<section class="section">
  <div class="wrap narrow-copy prose">
    <h1>Terms of use</h1>
    <p class="small muted">Last updated 30 November 2026.</p>
    <h2>Prices on this site</h2>
    <p>Unit prices and DDP freight figures are indicative and published to make budgeting possible. A binding price is issued only in a written quote for a specific order, after artwork and quantity are confirmed.</p>
    <h2>Measurements and colour</h2>
    <p>Size tables and colour swatches are accurate to normal textile tolerances. Screens vary; physical swatches and lab dips govern production.</p>
    <h2>Product photography</h2>
    <p>Cap illustrations on this site are vector renders, not photographs of finished goods. They show shape, panel structure and colourway. A physical sample is the reference for the goods you will receive.</p>
    <h2>Trademarks</h2>
    <p>All third-party names and marks belong to their owners. Raymark produces custom goods only from artwork the customer owns or is licensed to use, and does not produce licensed league, team or brand merchandise.</p>
    <h2>Liability</h2>
    <p>Our liability for any order is limited to the value of that order. We are not liable for lost profit or for delivery delays caused by customs, carriers or events outside our control — which is why we give a written artwork cut-off for date-critical orders.</p>
    <h2>Governing terms</h2>
    <p>${esc(site.legalName)}, ${esc(site.address.full)}. Questions: <a href="mailto:${site.email}">${esc(site.email)}</a>.</p>
  </div>
</section>`;
  return page({
    url: '/terms/',
    title: 'Terms of Use',
    description: 'How published prices, size tables, illustrations, trademarks and liability work on raymarkhat.com, and how a binding quote is issued.',
    active: '',
    body,
    jsonLd: [breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Terms', href: '/terms/' }])],
  });
}

export function notFoundPage() {
  const body = `
<section class="section">
  <div class="wrap" style="max-width:720px;text-align:center;padding-block:80px">
    <span class="eyebrow">404</span>
    <h1 style="margin:14px 0 16px">That page moved.</h1>
    <p class="lede" style="margin-inline:auto">The link is broken or the style has been retired. Everything we make is listed under the seven categories — or just ask us.</p>
    <div class="hero__ctas" style="justify-content:center;margin-top:26px">
      <a class="btn btn--red" href="/shop/">Browse all styles ${ICON.arrow}</a>
      <a class="btn btn--ghost" href="/contact/">Contact us</a>
    </div>
    <div class="cat-tiles" style="grid-template-columns:repeat(2,1fr);margin-top:44px;text-align:left">
      ${CATEGORIES.slice(0, 4)
        .map(
          (c) => `<a class="cat-tile" href="/${c.id}/">
        <div class="cat-tile__body" style="padding:20px">
          <span class="cat-tile__meta">${esc(c.eyebrow)}</span>
          <h3 style="font-size:1.1rem">${esc(c.name)}</h3>
        </div>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>`;
  return page({
    url: '/404.html',
    title: 'Page not found',
    description: 'That page is not here. Browse the custom hat catalogue or contact Raymark for a quote.',
    body,
    noindex: true,
  });
}
