import { site, tiersFor, money } from '../site.config.mjs';
import {
  page, esc, crumbs, productCard, ctaBand, dataTable, faqBlock, ICON, capImg, notice, specList, tierTable,
  site as s2, waLink, mailLink,
} from '../lib/ui.mjs';
import { productSchema, breadcrumbSchema, faqSchema } from '../lib/seo.mjs';
import { productBySlug, productByPath, CATEGORIES, PAGES, COLORS } from '../data/index.mjs';
import { viewsFor } from '../lib/cap-art.mjs';

function metaDescription(p, tiers) {
  const first = tiers[0];
  const last = tiers[tiers.length - 1];
  const full = `${p.tagline} ${site.commercial.moq} pcs min, $${last.price}–$${first.price}/pc. Samples 2–4 days, bulk 12–18 days, DDP to the US.`;
  if (full.length <= 158) return full;
  return `${p.tagline} ${site.commercial.moq} pcs min, from $${last.price}/pc. Sample 2–4 days.`.slice(0, 158);
}

export function productPage(p) {
  const tiers = tiersFor(p.base);
  const first = tiers[0];
  const last = tiers[tiers.length - 1];
  const parent = CATEGORIES.find((c) => c.id === p.parent);
  const related = (p.related || []).map((r) => productBySlug[r]).filter(Boolean);
  const quoteText = `Hi Raymark, I'm interested in the ${p.name} (10 pcs min). Please send a quote and a digital proof.`;
  const views = viewsFor(p);
  const color = p.art?.crown || '#1b2a44';

  const body = `
<div class="wrap crumb-wrap">
  ${crumbs([
    { label: 'Home', href: '/' },
    { label: parent.name, href: `/${parent.id}/` },
    { label: p.name },
  ])}
</div>

<section class="section--tight" style="padding-top:14px">
  <div class="wrap pdp">
    <div class="gallery">
      <div class="gallery__main">
        <img data-gallery-main src="${capImg(p.slug, 'front')}" width="900" height="760"
          alt="${esc(p.name)} — custom ${esc(p.name.toLowerCase())} made by Raymark"
          fetchpriority="high" decoding="async" />
      </div>
      <div class="gallery__thumbs" role="group" aria-label="${esc(p.name)} views">
        ${views
          .map(
            (v, i) => `<button class="thumb" type="button" data-view="${v}" aria-pressed="${i === 0}" aria-label="${esc(v)} view">
          <img src="${capImg(p.slug, v)}" width="900" height="760" alt="${esc(p.name)} — ${esc(v)} view" loading="lazy" decoding="async" />
        </button>`
          )
          .join('')}
      </div>
      <div class="callout callout--tip" style="margin-top:18px">
        <strong>Lead time</strong>
        <p class="small mb-0">Sample <strong>2–4 days</strong> · bulk <strong>12–18 days</strong> after proof approval · DDP air to the US West <strong>8–12 days</strong>.</p>
      </div>
    </div>

    <div class="pdp__body">
      <span class="eyebrow">${esc(parent.name)}</span>
      <h1>${esc(p.name)}</h1>
      <p class="lede" style="max-width:48ch">${esc(p.tagline)}</p>

      <div class="pdp__price">
        <b>$${last.price}</b><span>per piece at 1,000+ · from $${first.price} at 10 pcs</span>
      </div>

      <div class="tldr">
        <span class="mono">THE SHORT ANSWER</span>
        <p>${esc(p.answer)}</p>
      </div>

      <table class="tier-table" aria-label="Quantity pricing">
        <caption class="mono muted" style="text-align:left;padding-bottom:6px">Quantity pricing, USD per piece</caption>
        <thead><tr><th>Quantity</th><th>Unit price</th></tr></thead>
        <tbody>
          ${tiers
            .map(
              (t, i) =>
                `<tr data-tier="${t.qty}"${i === 0 ? ' data-active="true"' : ''}><td>${esc(t.label)}</td><td>$${t.price}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>
      <p class="tiny muted" style="margin-top:6px">Indicative price for one front embroidery in up to 12 thread colours. Final quote depends on fabric, decoration and trims.</p>

      <div class="opt-group">
        <span class="opt-label">Colour <span class="muted" data-color-name>Choose a colourway</span></span>
        <div class="swatches" data-opt-color>
          ${COLORS.map(
            (c, i) =>
              `<button class="swatch" type="button" aria-pressed="${i === 0}" data-color="${esc(c.name)}" data-hex="${esc(c.hex)}">
                <i style="background:${c.hex}"></i>${esc(c.name)}
              </button>`
          ).join('')}
        </div>
      </div>

      <div class="opt-group">
        <span class="opt-label">Size <span class="muted" data-size-name>Choose a size</span></span>
        <div class="sizes" data-opt-size>
          ${p.sizeRows
            .map(
              (s, i) =>
                `<button class="size" type="button" aria-pressed="${i === 0}" data-size="${esc(s.label)}" title="${esc(s.cm)}${s.note ? ' — ' + esc(s.note) : ''}">${esc(s.label)}<span>${esc(s.cm)}</span></button>`
            )
            .join('')}
        </div>
      </div>

      <div class="buybox" data-buybox data-base="${p.base}" data-slug="${p.slug}" data-name="${esc(p.name)}">
        <div class="buybox__row">
          <div class="qty">
            <button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>
            <input type="number" value="10" min="10" step="1" inputmode="numeric" aria-label="Quantity" data-qty-input />
            <button type="button" data-qty="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn--red buybox__add" type="button" data-add>
            Add to quote list ${ICON.cart}
          </button>
          <div class="buybox__total"><b data-total>$${money(p.base * 1.25 * 10)}</b><span data-unit>$${first.price} / pc</span></div>
        </div>
        <div class="buybox__actions">
          <a class="btn btn--ink" data-product-wa href="${waLink(quoteText)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
          <a class="btn btn--red" data-product-mail href="${mailLink(`Quote: ${p.name}`, quoteText)}">${ICON.mail} E-Mail</a>
          <a class="buybox__pricelink" href="/pricing/">Full price list ${ICON.arrow}</a>
        </div>
        <p class="form-note mt-2 mb-0">No payment online. Adding caps builds a quote list you can send by WhatsApp or email — we reply with a priced quote and a proof.</p>
      </div>

      ${p.disclaimer ? `<div class="callout callout--warn mt-3"><strong>Licensing</strong><p class="small mb-0">${esc(p.disclaimer)}</p></div>` : ''}

      ${notice(`<strong>${site.commercial.moq} pcs minimum</strong> per style, colour and logo. Sizes can be mixed. Sampling <strong>${site.commercial.sampleFee} USD</strong> per style, credited back at ${site.commercial.sampleRefundAt} pcs.`)}

      <div class="mt-3">
        <h2 style="font-size:1.12rem;margin-bottom:10px">About this ${esc(p.short.toLowerCase())}</h2>
        ${p.intro.map((t) => `<p style="font-size:.95rem;color:var(--ink-soft)">${esc(t)}</p>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2">
  <div class="wrap">
    <div class="grid g2" style="gap:56px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:22px">Specification</h2>
        ${specList(p.specs)}
        <h3 class="mt-4" style="font-size:1rem">Decoration options</h3>
        <div class="pill-row mt-1">${p.decoration.map((d) => `<span class="pill">${esc(d)}</span>`).join('')}</div>
        <h3 class="mt-4" style="font-size:1rem">Colours available</h3>
        <p class="small muted">All nine stock colours plus any Pantone TCX or PMS colour as a lab dip. Swatches are indicative; we confirm against a physical colour card.</p>
        <div class="swatches" style="margin-top:10px">
          ${COLORS.filter((c) => !c.custom).map((c) => `<span class="pill"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c.hex};margin-right:6px;vertical-align:middle"></i>${esc(c.name)}</span>`).join('')}
          <span class="pill">Custom Color (Pantone)</span>
        </div>
      </div>
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:22px">Why buyers pick it</h2>
        <div class="stack">
          ${p.features
            .map(
              (f) => `<div style="border-top:1px solid var(--line);padding-top:16px">
            <h3 style="font-size:1rem;margin-bottom:5px">${esc(f.t)}</h3>
            <p class="small muted mb-0">${esc(f.d)}</p>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap">
    <div class="grid g2" style="gap:48px;align-items:start">
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">Sizes and fit</h2>
        ${dataTable({
          head: ['Size', 'Circumference'],
          rows: p.sizeRows.map((r) => [esc(r.label), esc(r.cm)]),
        })}
        <p class="small muted mt-2">Every style can be cut to a <a href="/size-guide/">custom size</a>. Send a measurement sheet or a cap that fits and we grade to it at the same per-piece price.</p>
      </div>
      <div>
        <h2 style="font-size:clamp(1.5rem,2.4vw,1.9rem);margin-bottom:16px">Sampling and bulk</h2>
        ${dataTable({
          head: ['Stage', 'What you get', 'Time'],
          rows: [
            ['Digital proof', 'Mockup on your chosen shape and colour', '1 working day'],
            ['Physical sample', `USD ${site.commercial.sampleFee}, credited at ${site.commercial.sampleRefundAt} pcs`, site.factory.sampleDays],
            ['Bulk production', 'Cutting, embroidery, sewing, 3-person QC', site.factory.bulkDays],
            ['DDP air to US West', 'Duties paid, delivered to your door', '8–12 days'],
          ],
        })}
        <div class="notice mt-3">
          <span>${ICON.check}</span>
          <span><strong>Payment:</strong> 30% deposit to start, 70% balance before shipment. <a href="/how-ordering-works/">See the full process</a>.</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper2" style="padding-top:0">
  <div class="wrap narrow-copy">
    ${faqBlock(p.faqs, { title: `${p.name} — buyer questions` })}
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${related.length ? `<div class="sec-head">
      <div>
        <span class="eyebrow">Pairs well with</span>
        <h2 style="margin-bottom:0">More builds from the same floor.</h2>
      </div>
      <a class="link-arrow sec-head__link" href="/shop/">All styles ${ICON.arrow}</a>
    </div>
    <div class="card-grid card-grid--3">${related.map((r) => productCard(r)).join('')}</div>` : ''}
  </div>
</section>

${ctaBand({})}
`;

  return page({
    url: p.path,
    title: p.serp,
    description: metaDescription(p, tiers),
    active: 'Shop',
    body,
    ogImage: `/assets/img/og/${p.slug}.png`,
    ogType: 'product',
    jsonLd: [
      productSchema(p),
      breadcrumbSchema([
        { label: 'Home', href: '/' },
        { label: parent.name, href: `/${parent.id}/` },
        { label: p.name, href: p.path },
      ]),
      faqSchema(p.faqs),
    ],
  });
}
