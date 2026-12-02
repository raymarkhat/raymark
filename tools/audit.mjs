// Static audit of the built site — no network required.
//   node tools/audit.mjs
// Checks: titles, descriptions, canonicals, H1/H2 structure, JSON-LD validity,
// internal links, image alts, duplicate metadata, sitemap coverage, brand facts.

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const errors = [];
const warnings = [];
const pages = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) pages.push(full);
  }
}
walk(DIST);

const rel = (f) => '/' + path.relative(DIST, f).split(path.sep).join('/');
const urlOf = (f, html) => {
  const m = html.match(/<link rel="canonical" href="([^"]+)"/);
  return m ? m[1] : rel(f);
};
const textOf = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const titles = new Map();
const descs = new Map();
const fileSet = new Set(pages.map((p) => rel(p)));

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const r = rel(file);
  const is404 = r.endsWith('404.html');

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
  const h2s = [...html.matchAll(/<h2[\s>]/g)].length;
  const words = textOf(html).split(' ').length;

  if (!title) errors.push(`${r}: missing <title>`);
  if (title.length > 70) warnings.push(`${r}: title ${title.length} chars — ${title}`);
  if (!desc) errors.push(`${r}: missing meta description`);
  if (desc.length < 50 || desc.length > 170) warnings.push(`${r}: description ${desc.length} chars`);
  if (!canonical) errors.push(`${r}: missing canonical`);
  if (canonical && !canonical.startsWith('https://raymarkhat.com')) errors.push(`${r}: canonical not absolute — ${canonical}`);
  if (h1s !== 1) errors.push(`${r}: ${h1s} <h1> elements (expected 1)`);
  if (h2s < 2 && r !== '/404.html') warnings.push(`${r}: only ${h2s} <h2> — thin structure`);
  if (words < 220 && !is404) warnings.push(`${r}: only ${words} words`);
  if (!is404 && /noindex/.test(robots)) warnings.push(`${r}: noindex on a content page`);

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length && !r.endsWith('404.html')) errors.push(`${r}: no JSON-LD`);
  for (const [, body] of blocks) {
    try {
      const parsed = JSON.parse(body);
      if (!parsed['@context'] || !parsed['@type']) errors.push(`${r}: JSON-LD missing @context/@type`);
    } catch (e) {
      errors.push(`${r}: invalid JSON-LD — ${e.message}`);
    }
  }

  // images need alt text
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(tag)) errors.push(`${r}: <img> without alt — ${tag.slice(0, 80)}`);
  }

  // internal links and assets resolve (both root-relative and page-relative)
  const pageUrl = r.replace(/index\.html$/, '');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:|#)/i.test(raw)) continue;
    let url;
    try {
      url = new URL(raw, 'https://local.test' + pageUrl);
    } catch {
      continue;
    }
    if (url.origin !== 'https://local.test') continue;
    const p = decodeURIComponent(url.pathname);
    if (p === '/') continue;
    const target = p.endsWith('/') ? `${p}index.html` : p;
    if (!fs.existsSync(path.join(DIST, target))) errors.push(`${r}: broken link ${raw}`);
  }

  if (titles.has(title)) errors.push(`duplicate title: "${title}" (${r} & ${titles.get(title)})`);
  else titles.set(title, r);
  if (descs.has(desc)) warnings.push(`duplicate description (${r} & ${descs.get(desc)})`);
  else descs.set(desc, r);
}

// sitemap coverage
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://raymarkhat.com', ''));
const contentPages = pages
  .filter((p) => !/noindex/.test(fs.readFileSync(p, 'utf8').match(/<meta name="robots" content="([^"]*)"/)?.[1] || ''))
  .map((p) => rel(p).replace(/index\.html$/, ''))
  .filter((r) => r !== '/404.html');
for (const r of contentPages) if (!locs.includes(r)) errors.push(`not in sitemap: ${r}`);
if (new Set(locs).size !== locs.length) errors.push('sitemap contains duplicate <loc> entries');
for (const loc of locs) {
  const target = loc.endsWith('/') ? `${loc}index.html` : loc;
  if (!fs.existsSync(path.join(DIST, target))) errors.push(`sitemap URL has no file: ${loc}`);
}

// required root files + brand facts
for (const f of ['robots.txt', 'sitemap.xml', 'llms.txt', 'favicon.ico', 'favicon.svg', 'site.webmanifest', 'CNAME', '_headers', '.nojekyll']) {
  if (!fs.existsSync(path.join(DIST, f))) errors.push(`missing root file: ${f}`);
}
const checkFact = (file, needle, label) => {
  const t = fs.readFileSync(path.join(DIST, file), 'utf8').toLowerCase();
  if (!t.includes(String(needle).toLowerCase())) errors.push(`${file}: missing ${label || needle}`);
};
checkFact('llms.txt', '+86 159 5435 8307', 'WhatsApp number');
checkFact('llms.txt', 'info@raymarkhat.com', 'email');
checkFact('llms.txt', '2014', 'founding year');
checkFact('llms.txt', '10 pcs', 'MOQ');
checkFact('llms.txt', 'No ISO, BSCI or WRAP', 'certification disclaimer');
checkFact('llms.txt', '1.25', 'short-run factor');
checkFact('llms.txt', '68', 'DDP 10-pc figure');

const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
for (const needle of ['+86 159 5435 8307', 'info@raymarkhat.com', 'Heze Raymark International Trade Co., Ltd', '2014', '420', '25,000', '2–4 days', '12–18 days']) {
  if (!home.includes(needle)) errors.push(`home page: missing "${needle}"`);
}

// forbidden claims
const forbidden = ['ISO 9001 certified', 'we are BSCI', 'we are WRAP', 'BSCI audited', 'WRAP audited', 'Oeko-Tex certified factory'];
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const f of forbidden) if (html.includes(f)) errors.push(`${rel(file)}: forbidden claim "${f}"`);
}

console.log(`\n${pages.length} pages audited · ${titles.size} unique titles · ${locs.length} sitemap URLs`);
if (warnings.length) {
  console.log(`\n${warnings.length} warnings:`);
  warnings.slice(0, 40).forEach((w) => console.log('  ! ' + w));
}
if (errors.length) {
  console.log(`\n${errors.length} ERRORS:`);
  errors.slice(0, 60).forEach((e) => console.log('  x ' + e));
  process.exitCode = 1;
} else {
  console.log('\nNo errors.');
}
