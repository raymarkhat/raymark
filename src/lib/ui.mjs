import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { site, nav, money, waLink, mailLink, tiersFor } from '../site.config.mjs';
import { CATEGORIES, PRODUCTS } from '../data/index.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const ASSETS = path.join(ROOT, 'src', 'assets');

function hashAsset(name) {
  try {
    return crypto.createHash('sha1').update(fs.readFileSync(path.join(ASSETS, name))).digest('hex').slice(0, 8);
  } catch {
    return 'dev';
  }
}
export const CSS_V = hashAsset('styles.css');
export const JS_V = hashAsset('app.js');

export const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const abs = (p = '/') => new URL(p, site.url).href;
export const capImg = (slug, view = 'front') => `/assets/img/caps/${slug}-${view}-cut.svg`;

export const ICON = {
  cart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>`,
  arrow: `<svg class="btn__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>`,
  wa: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.5-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3c-.2.2-.8.8-.8 2a3.5 3.5 0 0 0 .7 1.9 8 8 0 0 0 3 2.6c1.8.7 2.2.6 2.6.5a2.2 2.2 0 0 0 1.5-1 1.8 1.8 0 0 0 .1-1c0-.1-.2-.2-.5-.3Z"/></svg>`,
  mail: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h3l2 5-2.2 1.4a12 12 0 0 0 5.8 5.8L15 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3Z"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12.5 5.5 5.5L20 6.5"/></svg>`,
  pin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.4 7-12A7 7 0 0 0 5 10c0 5.6 7 12 7 12Z"/><circle cx="12" cy="10" r="2.6"/></svg>`,
  cap: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M10.5 29.5V25a13.5 13.5 0 0 1 27 0v4.5" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M4.5 29.6h39c0 5.2-8.6 8.4-19.5 8.4S4.5 34.8 4.5 29.6Z" fill="currentColor" opacity=".32"/><path d="M7 29.6h34" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="11" r="2.6" fill="currentColor"/></svg>`,
  copy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>`,
};

/* ------------------------------------------------------------------ chrome */
function announceBar() {
  const items = [
    '10 pcs minimum per style',
    'Physical sample in 2–4 days',
    'Bulk production 12–18 days',
    'DDP to the US West Coast',
    'UPF 50+ · colourfastness grade 4',
    'No online payment — every order starts with a quote',
  ];
  const row = items.map((t) => `<span>${esc(t)}</span>`).join('<i></i>');
  return `<div class="announce"><div class="announce__track">${row}<i></i>${row}</div></div>`;
}

function navItem(item, active) {
  const current = item.label === active ? ' aria-current="page"' : '';
  if (!item.children) return `<a href="${item.href}"${current}>${esc(item.label)}</a>`;
  return `<div class="nav-item">
      <a href="${item.href}"${current} aria-haspopup="true">${esc(item.label)}</a>
      <div class="mega">
        <div class="mega__col">
          <a class="mega__head" href="${item.href}">${esc(item.label)} — all</a>
          ${item.children.map((c) => `<a href="${c.href}">${esc(c.label)}</a>`).join('')}
        </div>
      </div>
    </div>`;
}

function header(active) {
  return `${announceBar()}
<header class="head" id="siteHead">
  <div class="wrap head__inner">
    <a class="brand" href="/" aria-label="Raymark custom hat factory — home">
      <span class="brand__mark">${ICON.cap}</span>
      <span class="brand__word">
        <span class="brand__name">RAYMARK</span>
        <span class="brand__sub">Custom hat factory</span>
      </span>
    </a>
    <nav class="nav" aria-label="Primary">${nav.map((n) => navItem(n, active)).join('')}</nav>
    <div class="head__actions">
      <a class="cart-btn" href="/inquiry-cart/" data-cart-link>
        ${ICON.cart}<span class="cart-btn__label">Quote List</span><span class="cart-btn__count" data-cart-count data-empty="true">0</span>
      </a>
      <a class="btn btn--red btn--sm" href="/contact/">Get Quote</a>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" data-nav-toggle><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" hidden>
  <div class="drawer__scrim" data-drawer-close></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
    <button class="drawer__close" type="button" data-drawer-close aria-label="Close menu">&times;</button>
    ${nav.map((n) => `<a class="drawer__link" href="${n.href}">${esc(n.label)}</a>`).join('')}
    <div class="drawer__cats">
      <span class="mono muted">BROWSE BY CATEGORY</span>
      ${CATEGORIES.map((c) => `<a href="/${c.id}/">${esc(c.name)}</a>`).join('')}
    </div>
    <div class="drawer__foot">
      <a class="btn btn--red btn--block" href="/contact/">Get Quote ${ICON.arrow}</a>
      <a class="btn btn--ghost btn--block" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} WhatsApp ${esc(site.phoneDisplay)}</a>
      <p class="small muted mb-0">${esc(site.email)}</p>
    </div>
  </div>
</div>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div>
        <a class="brand" href="/" aria-label="Raymark home">
          <span class="brand__mark" style="color:#f7f2e6">${ICON.cap}</span>
          <span class="brand__word">
            <span class="brand__name">RAYMARK</span>
            <span class="brand__sub">Custom hat factory</span>
          </span>
        </a>
        <p class="mt-2">${esc(site.legalName)}, founded ${site.founded}. Custom baseball caps, bucket hats, kids hats and fashion hats, made in our own 420 m² workshop in Heze, Shandong — from 10 pcs per style.</p>
        <div class="foot__contact">
          <a href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} ${esc(site.phoneDisplay)}</a>
          <a href="mailto:${site.email}">${ICON.mail} ${esc(site.email)}</a>
          <span class="small">${ICON.pin} ${esc(site.address.full)}</span>
        </div>
      </div>
      <div>
        <h4>Shop</h4>
        <ul>
          ${CATEGORIES.map((c) => `<li><a href="/${c.id}/">${esc(c.name)}</a></li>`).join('')}
          <li><a href="/shop/">All styles</a></li>
        </ul>
      </div>
      <div>
        <h4>Buying</h4>
        <ul>
          <li><a href="/pricing/">Pricing &amp; MOQ</a></li>
          <li><a href="/sampling/">Sampling</a></li>
          <li><a href="/shipping-and-lead-times/">Shipping &amp; DDP</a></li>
          <li><a href="/quality-and-compliance/">Quality &amp; compliance</a></li>
          <li><a href="/how-ordering-works/">How ordering works</a></li>
          <li><a href="/policies/">Returns &amp; warranty</a></li>
        </ul>
      </div>
      <div>
        <h4>Reference</h4>
        <ul>
          <li><a href="/size-guide/">Size guide</a></li>
          <li><a href="/color-guide/">Colour range</a></li>
          <li><a href="/guides/">Guides</a></li>
          <li><a href="/faq/">FAQ</a></li>
          <li><a href="/case-study/">Case study</a></li>
          <li><a href="/about/">About the factory</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
        <p class="small mt-2" style="color:#8f8879">${esc(site.hours)}<br />${esc(site.replyTime)}</p>
      </div>
    </div>
    <div class="foot__bottom">
      <p>&copy; ${year} ${esc(site.legalName)}. All rights reserved.</p>
    </div>
  </div>
</footer>`;
}

/* -------------------------------------------------------------------- shell */
const TITLE_MAX = 62;
const DANGLING = /(?:[,;:&\-–—]|\b(?:from|with|and|the|for|by|no|on|in|at|to|of|a|an))$/i;
function fitTitle(raw) {
  const suffix = ` | ${site.shortName}`;
  const title = String(raw).replace(/\s+/g, ' ').trim();
  if (title.includes(site.shortName)) return title;
  if (title.length + suffix.length <= TITLE_MAX) return title + suffix;
  if (title.length <= TITLE_MAX) return title; // long but clean: drop the brand rather than truncate
  let cut = title.slice(0, 59);
  cut = cut.slice(0, cut.lastIndexOf(' '));
  for (let i = 0; i < 3; i++) cut = cut.replace(DANGLING, '').trim();
  return cut;
}

/** Keep meta descriptions inside the ~160 character SERP budget. */
function fitDesc(raw) {
  const text = String(raw).replace(/\s+/g, ' ').trim();
  if (text.length <= 158) return text;
  const cut = text.slice(0, 156);
  const at = cut.lastIndexOf(' ');
  return cut.slice(0, at > 100 ? at : 156).replace(/[,;:.\u2014-]$/, '');
}

export function page({
  url = '/',
  title,
  description,
  body,
  active = '',
  jsonLd = [],
  ogImage = '/assets/img/og/default.png',
  ogType = 'website',
  noindex = false,
  bodyClass = '',
  head = '',
}) {
  const fullTitle = fitTitle(title);
  const depth = url.split('/').filter(Boolean).length;
  const base = depth === 0 ? './' : '../'.repeat(depth);
  const ld = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
    .filter(Boolean)
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n  ');
  const desc = fitDesc(description);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${abs(url)}" />
  ${noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />'}
  ${site.verification.google ? `<meta name="google-site-verification" content="${site.verification.google}" />` : ''}
  ${site.verification.bing ? `<meta name="msvalidate.01" content="${site.verification.bing}" />` : ''}
  <meta name="theme-color" content="#12181d" />
  <meta name="rm-base" content="${base}" />
  <meta name="author" content="${esc(site.legalName)}" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png" />
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="${esc(site.shortName)}" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${abs(url)}" />
  <meta property="og:image" content="${abs(ogImage)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${abs(ogImage)}" />
  <link rel="alternate" hreflang="en" href="${abs(url)}" />
  <link rel="preload" as="style" href="/assets/styles.css?v=${CSS_V}" />
  <link rel="stylesheet" href="/assets/styles.css?v=${CSS_V}" />
  ${head}
  ${ld}
</head>
<body class="${bodyClass}">
  <a class="skip" href="#main">Skip to content</a>
  ${header(active)}
  <main id="main">${body}</main>
  ${footer()}
  <div class="toast" data-toast role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${JS_V}" defer></script>
</body>
</html>`;
}

/* --------------------------------------------------------------- components */
export function productCard(p, { eager = false, showDesc = true } = {}) {
  const t = tiersFor(p.base)[0];
  return `<a class="pcard" href="${p.path}">
  <div class="pcard__media">
    <span class="pcard__badge${p.parent === 'branded-fan-caps' ? ' pcard__badge--red' : ''}">${esc(p.eyebrow)}</span>
    <img src="${capImg(p.slug)}" width="900" height="760" alt="${esc(p.name)} — custom cap from Raymark" loading="${eager ? 'eager' : 'lazy'}" decoding="async" />
  </div>
  <div class="pcard__body">
    <span class="pcard__cat">${esc(p.parentName)}</span>
    <h3 class="pcard__name">${esc(p.name)}</h3>
    ${showDesc ? `<p class="pcard__desc">${esc(p.tagline)}</p>` : ''}
    <div class="pcard__foot">
      <span class="pcard__price">From $${t.price}<small> / pc at 10 pcs</small></span>
      <span class="pcard__moq">10 pcs min</span>
    </div>
  </div>
</a>`;
}

export function categoryCard(c) {
  const first = PRODUCTS.find((p) => p.parent === c.id);
  const count = PRODUCTS.filter((p) => p.parent === c.id).length;
  const lead = c.answer.split('. ')[0];
  return `<a class="cat-tile" href="/${c.id}/">
  <div class="cat-tile__media">
    ${first ? `<img src="${capImg(first.slug)}" alt="${esc(c.name)} — Raymark custom hats" loading="lazy" decoding="async" />` : ''}
  </div>
  <div class="cat-tile__body">
    <span class="cat-tile__meta">${esc(c.eyebrow)} · ${count} ${count === 1 ? 'style' : 'styles'}</span>
    <h3>${esc(c.name)}</h3>
    <p>${esc(lead)}.</p>
    <span class="cat-tile__go">View category ${ICON.arrow}</span>
  </div>
</a>`;
}

export function sectionHead({ eyebrow, title, text, link, linkLabel }) {
  return `<div class="sec-head">
    <div>
      ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}
      <h2>${title}</h2>
      ${text ? `<p class="lede">${text}</p>` : ''}
    </div>
    ${link ? `<a class="link-arrow sec-head__link" href="${link}">${esc(linkLabel || 'See all')} ${ICON.arrow}</a>` : ''}
  </div>`;
}

export function facts(items) {
  return `<div class="facts">${items
    .map(([b, s]) => `<div class="fact"><b>${esc(b)}</b><span>${esc(s)}</span></div>`)
    .join('')}</div>`;
}

export function dataTable({ caption, head, rows, className = 'data' }) {
  return `<div class="table-wrap">
    <table class="${className}">
      ${caption ? `<caption>${esc(caption)}</caption>` : ''}
      <thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${rows
        .map(
          (r) =>
            `<tr>${r
              .map((cell, i) => (i === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`))
              .join('')}</tr>`
        )
        .join('')}</tbody>
    </table>
  </div>`;
}

export function faqBlock(faqs, { title = 'Questions buyers ask', id = 'faq' } = {}) {
  return `<div class="faq"${id ? ` id="${id}"` : ''}>
    ${title ? `<h2>${esc(title)}</h2>` : ''}
    ${faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
  </div>`;
}

export function crumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb">${items
    .map((it, i) =>
      i === items.length - 1
        ? `<span aria-current="page">${esc(it.label)}</span>`
        : `<a href="${it.href}">${esc(it.label)}</a><span>/</span>`
    )
    .join('')}</nav>`;
}

export function ctaBand({
  title = 'Send artwork today.<br />Hold a sample in 2–4 days.',
  text = 'Email a logo, a quantity and a deadline. You get a priced quote, a digital mockup and a freight figure to your door — no account, no card, no obligation.',
  wa = 'Hi Raymark, I would like a quote for custom caps. My logo is ready.',
} = {}) {
  return `<section class="cta-band">
  <div class="wrap cta-band__inner">
    <div>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-band__actions btn-row">
      <a class="btn btn--light" href="${waLink(wa)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp ${ICON.arrow}</a>
      <a class="btn btn--outline" style="--fg:#fff;--bd:#fff" href="/contact/">Get Quote ${ICON.arrow}</a>
    </div>
  </div>
</section>`;
}

export function notice(text, kind = '') {
  return `<div class="notice${kind ? ` notice--${kind}` : ''}"><span>${ICON.check}</span><span>${text}</span></div>`;
}

export function stepsGrid(steps) {
  return `<div class="steps">${steps
    .map(
      (s) => `<div class="step">
      <span class="step__n">${esc(s.n)}</span>
      <h3>${esc(s.t)}</h3>
      <p>${esc(s.d)}</p>
      <span class="mono muted" style="display:block;margin-top:12px">${esc(s.meta)}</span>
    </div>`
    )
    .join('')}</div>`;
}

export function specList(specs) {
  return `<dl class="spec-list">${specs
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join('')}</dl>`;
}

export function tierTable(base) {
  const tiers = tiersFor(base);
  return `<table class="tier-table">
    <thead><tr><th>Quantity</th><th>Unit price</th></tr></thead>
    <tbody>${tiers
      .map(
        (t, i) =>
          `<tr data-tier="${t.qty}"${i === 0 ? ' data-active="true"' : ''}><td>${esc(t.label)}</td><td>$${t.price}</td></tr>`
      )
      .join('')}</tbody>
  </table>`;
}

export function trustStrip() {
  return `<div class="proof"><div class="wrap proof__inner">
    <span class="proof__label">Caps made for</span>
    <div class="proof__items">
      <span>Apparel brands</span><span>Promo distributors</span><span>Golf &amp; sports clubs</span>
      <span>Event organisers</span><span>Kids &amp; baby labels</span><span>Corporate programs</span>
    </div>
  </div></div>`;
}

export { site, money, waLink, mailLink, tiersFor };
