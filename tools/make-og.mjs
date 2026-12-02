// Renders 1200×630 Open Graph cards from the same cap art the site uses.
//   node tools/make-og.mjs
// Requires Chrome. Writes PNGs into src/assets/og/ which build.mjs copies.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PRODUCTS, CATEGORIES } from '../src/data/index.mjs';
import { tiersFor, site } from '../src/site.config.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'src', 'assets', 'og');
const TMP = path.join(ROOT, '_og-work');
const CHROME =
  process.env.CHROME_PATH ||
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function card({ title, kicker, line, price, img, accent = '#b4262c' }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1200px;height:630px;background:#f7f2e6;font-family:"Helvetica Neue",Arial,sans-serif;color:#12181d;overflow:hidden;position:relative}
  .grid{position:absolute;inset:0;background-image:linear-gradient(#ded4c0 1px,transparent 1px),linear-gradient(90deg,#ded4c0 1px,transparent 1px);background-size:64px 64px;opacity:.35;
        -webkit-mask-image:radial-gradient(70% 70% at 72% 45%,#000 20%,transparent 78%)}
  .bar{position:absolute;top:0;left:0;right:0;height:10px;background:#12181d}
  .bar i{display:block;height:10px;width:34%;background:${accent}}
  .wrap{position:absolute;inset:0;padding:64px 70px;display:flex;align-items:center;gap:40px}
  .copy{flex:1 1 58%}
  .brand{display:flex;align-items:center;gap:12px;margin-bottom:34px}
  .mark{width:42px;height:42px;border-radius:8px;background:#12181d;color:#f7f2e6;display:grid;place-items:center;font-weight:900;font-size:18px;letter-spacing:-.02em}
  .name{font-family:"Arial Black",Arial,sans-serif;font-size:20px;letter-spacing:.16em;text-transform:uppercase}
  .sub{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#6c6c62;margin-top:3px}
  h1{font-family:"Arial Black",Arial,sans-serif;font-size:${title.length > 26 ? 47 : 57}px;line-height:.98;letter-spacing:-.03em;text-transform:uppercase;margin-bottom:18px}
  .kicker{display:inline-block;font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:${accent};margin-bottom:14px}
  .line{font-size:20px;line-height:1.4;color:#2c353c;max-width:46ch}
  .price{margin-top:26px;display:flex;align-items:baseline;gap:14px}
  .price b{font-family:"Arial Black",Arial,sans-serif;font-size:42px;color:${accent};letter-spacing:-.02em}
  .price span{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:#6c6c62}
  .art{flex:0 0 40%;position:relative;display:grid;place-items:center}
  .art .plate{position:absolute;inset:6% 0 6% 0;background:radial-gradient(120% 100% at 50% 10%,#fffdf7,#efe8d7 70%,#e2d6bd);border:1px solid #ded4c0;border-radius:22px;box-shadow:0 30px 50px -34px rgba(18,24,29,.5)}
  .art img{position:relative;width:96%;filter:drop-shadow(0 26px 26px rgba(18,24,29,.18))}
  .foot{position:absolute;left:70px;right:70px;bottom:34px;display:flex;justify-content:space-between;align-items:center;font-size:13px;letter-spacing:.06em;color:#6c6c62;border-top:1px dashed #c9bda5;padding-top:16px}
  .foot b{color:#12181d}
  </style></head><body>
  <div class="grid"></div><div class="bar"><i></i></div>
  <div class="wrap">
    <div class="copy">
      <div class="brand"><div class="mark">R</div><div><div class="name">RAYMARK</div><div class="sub">Custom hat factory · Heze, China</div></div></div>
      <span class="kicker">${esc(kicker)}</span>
      <h1>${esc(title)}</h1>
      <p class="line">${esc(line)}</p>
      ${price ? `<div class="price"><b>${esc(price)}</b><span>per piece · 10 pcs min</span></div>` : ''}
    </div>
    <div class="art"><div class="plate"></div><img src="${img}" alt="" /></div>
  </div>
  <div class="foot"><span><b>raymarkhat.com</b> · custom caps from 10 pcs</span><span>WhatsApp ${esc(site.phoneDisplay)}</span></div>
  </body></html>`;
}

const jobs = [];

for (const p of PRODUCTS) {
  const t = tiersFor(p.base);
  jobs.push({
    file: `${p.slug}.png`,
    html: card({
      kicker: p.parentName,
      title: p.name,
      line: p.tagline,
      price: `$${t[t.length - 1].price}`,
      img: `file:///${path.join(ROOT, 'dist', 'assets', 'img', 'caps', `${p.slug}-front-cut.svg`).replace(/\\/g, '/')}`,
    }),
  });
}

const statics = [
  {
    file: 'default.png',
    kicker: 'Custom headwear',
    title: 'Custom caps from 10 pcs',
    line: 'Own workshop in Heze, Shandong since 2014. Samples in 2–4 days, bulk in 12–18 days, DDP to the US.',
    price: '$3.59',
    img: 'classic-baseball-cap',
  },
  {
    file: 'shop.png',
    kicker: 'Catalogue',
    title: '28 hat builds, one floor',
    line: 'Baseball caps, dad hats, truckers, bucket hats, golf caps, kids hats, berets and custom shapes.',
    price: '$3.59',
    img: 'trucker-caps',
  },
  {
    file: 'pricing.png',
    kicker: 'Pricing & MOQ',
    title: 'Tier pricing, published',
    line: 'Every style at 10, 50, 100, 500 and 1,000 pcs. 1.25× on short runs, USD 30 sample credited at 200 pcs.',
    price: '$4.60',
    img: 'classic-baseball-cap',
  },
  {
    file: 'custom.png',
    kicker: 'Custom program',
    title: 'Your logo, our floor',
    line: 'Embroidery, 3D puff, chenille, woven, leather and print — all in one workshop.',
    price: '$4.60',
    img: 'custom-baseball-caps',
  },
  {
    file: 'factory.png',
    kicker: 'The factory',
    title: '420 m², 18 people, since 2014',
    line: 'Four Tajima TMCR-V12 machines, 12 sewing machines, 25,000 caps a month.',
    price: '',
    img: 'dad-hats',
  },
];

for (const s of statics) {
  jobs.push({
    file: s.file,
    html: card({
      kicker: s.kicker,
      title: s.title,
      line: s.line,
      price: s.price,
      img: `file:///${path.join(ROOT, 'dist', 'assets', 'img', 'caps', `${s.img}-front-cut.svg`).replace(/\\/g, '/')}`,
    }),
  });
}

let ok = 0;
for (const job of jobs) {
  const htmlPath = path.join(TMP, job.file.replace(/\.png$/, '.html'));
  fs.writeFileSync(htmlPath, job.html);
  try {
    execFileSync(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--window-size=1200,630',
        `--screenshot=${path.join(OUT, job.file)}`,
        `file:///${htmlPath.replace(/\\/g, '/')}`,
      ],
      { stdio: 'ignore', timeout: 30000 }
    );
    ok++;
  } catch (e) {
    console.error('failed', job.file, e.message);
  }
}
fs.rmSync(TMP, { recursive: true, force: true });
console.log(`OG cards written: ${ok}/${jobs.length} → src/assets/og/`);
