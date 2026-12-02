// End-to-end smoke test of the quote-list flow and filters, via CDP.
//   node tools/qa-flow.mjs http://127.0.0.1:8899
// Exits non-zero when an assertion fails.

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = (process.argv[2] || 'http://127.0.0.1:8899').replace(/\/$/, '');
const PORT = 9334;
const OUT = path.resolve(import.meta.dirname, '..', '_shots');

const profile = path.join(process.env.TEMP || '.', `dsh-qa-${Date.now()}`);
const chrome = spawn(
  CHROME,
  ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank'],
  { stdio: 'ignore' }
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let id = 0;
const results = [];
function check(name, pass, detail = '') {
  results.push({ name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
}

try {
  let browserWs;
  for (let i = 0; i < 60 && !browserWs; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      browserWs = (await res.json()).webSocketDebuggerUrl;
    } catch {
      await sleep(200);
    }
  }
  if (!browserWs) throw new Error('no debug endpoint');

  const ws = new WebSocket(browserWs);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });
  const { targetId } = await rpc(ws, 'Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await rpc(ws, 'Target.attachToTarget', { targetId, flatten: true });

  function rpc(socket, method, params = {}) {
    const msgId = ++id;
    return new Promise((resolve, reject) => {
      const onMessage = (ev) => {
        const data = JSON.parse(ev.data);
        if (data.id !== msgId) return;
        socket.removeEventListener('message', onMessage);
        if (data.error) reject(new Error(data.error.message));
        else resolve(data.result);
      };
      socket.addEventListener('message', onMessage);
      socket.send(JSON.stringify({ id: msgId, method, params }));
    });
  }
  const send = (method, params = {}) => {
    const msgId = ++id;
    return new Promise((resolve, reject) => {
      const onMessage = (ev) => {
        const data = JSON.parse(ev.data);
        if (data.id !== msgId) return;
        ws.removeEventListener('message', onMessage);
        if (data.error) reject(new Error(`${method}: ${data.error.message}`));
        else resolve(data.result);
      };
      ws.addEventListener('message', onMessage);
      ws.send(JSON.stringify({ id: msgId, method, params, sessionId }));
    });
  };
  const evalJs = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
    return r.result.value;
  };
  const goto = async (p) => {
    await send('Page.navigate', { url: BASE + p });
    for (let i = 0; i < 40; i++) {
      await sleep(150);
      const ready = await evalJs(`document.readyState`);
      if (ready === 'complete') break;
    }
    await sleep(450);
  };
  const shot = async (name, height = 900, width = 1440) => {
    const m = await send('Page.getLayoutMetrics');
    const h = Math.min(Math.ceil((m.cssContentSize || m.contentSize).height), 6000);
    const s = await send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width, height: Math.max(height, h), scale: 1 },
    });
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(path.join(OUT, name), Buffer.from(s.data, 'base64'));
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  // --- 1. product page: tiers, total, add to quote list -------------------
  await goto('/custom-baseball-caps/classic-baseball-cap/');
  const tierPrice = await evalJs(`document.querySelector('.tier-table [data-tier="50"] td:last-child').textContent.trim()`);
  check('tier table shows the 50-pc price', tierPrice === '$4.60', tierPrice);

  const total = await evalJs(`(() => { const i = document.querySelector('[data-qty-input]'); i.value = '100'; i.dispatchEvent(new Event('input', {bubbles:true})); return document.querySelector('[data-total]').textContent; })()`);
  check('100-pc total = $437.00', total === '$437.00', total);

  await evalJs(`document.querySelector('[data-opt-color] .swatch[data-color="Navy"]').click()`);
  await evalJs(`document.querySelector('[data-opt-size] .size').click()`);
  await evalJs(`document.querySelector('[data-add]').click()`);
  await sleep(300);
  const stored = await evalJs(`localStorage.getItem('raymark-quote-v1')`);
  check('add-to-quote writes localStorage', !!stored && JSON.parse(stored).length === 1, String(stored).slice(0, 120));

  const badge = await evalJs(`document.querySelector('[data-cart-count]').textContent`);
  check('header count updates', badge === '100', badge);

  const waHref = await evalJs(`decodeURIComponent(document.querySelector('[data-product-wa]').href)`);
  check('product WhatsApp link follows the selection', waHref.includes('Navy') && waHref.includes('100 pcs'), waHref.slice(0, 110));
  const mailHref = await evalJs(`decodeURIComponent(document.querySelector('[data-product-mail]').href)`);
  check('product e-mail link follows the selection', mailHref.startsWith('mailto:info@raymarkhat.com') && mailHref.includes('Navy'), mailHref.slice(0, 110));

  // --- 2. cart page: row, totals, WhatsApp prefill ------------------------
  await goto('/inquiry-cart/');
  const rows = await evalJs(`document.querySelectorAll('.cart-row').length`);
  check('quote list renders the row', rows === 1, String(rows));
  const wa = await evalJs(`document.querySelector('[data-cart-wa]').href`);
  check('WhatsApp link is prefilled', wa.startsWith('https://wa.me/8615954358307?text=') && decodeURIComponent(wa).includes('Classic Baseball Cap'), wa.slice(0, 90));
  const mail = await evalJs(`document.querySelector('[data-cart-mail]').href`);
  check('email link targets info@raymarkhat.com', mail.startsWith('mailto:info@raymarkhat.com?'), mail.slice(0, 60));
  await evalJs(`(() => { const s = document.querySelector('#ship-to'); s.value = 'Los Angeles, CA 90015'; s.dispatchEvent(new Event('input', {bubbles:true})); })()`);
  await sleep(200);
  const wa2 = await evalJs(`decodeURIComponent(document.querySelector('[data-cart-wa]').href)`);
  check('ship-to appears in the message', wa2.includes('Los Angeles, CA 90015'));
  await shot('cart-filled.png', 900);

  // --- 3. cart quantity edit ---------------------------------------------
  await evalJs(`(() => { const i = document.querySelector('.cart-row__qty input'); i.value = '250'; i.dispatchEvent(new Event('change', {bubbles:true})); })()`);
  await sleep(300);
  const total2 = await evalJs(`document.querySelector('[data-cart-summary-body]').textContent.replace(/\\s+/g,' ')`);
  check('quantity edit re-prices the line', total2.includes('$1,092.50'), total2.slice(0, 140));

  // --- 3b. four action buttons, 2 x 2, Copy opens the form ------------------
  const quad = await evalJs(`(() => {
    const el = document.querySelector('.summary__actions--quad');
    if (!el) return JSON.stringify({ ok: false });
    const btns = [...el.querySelectorAll('.btn')].map(b => b.textContent.trim());
    const cols = getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length;
    return JSON.stringify({ ok: true, cols, btns, hrefs: [...el.querySelectorAll('a')].map(a => a.getAttribute('href')) });
  })()`);
  const q = JSON.parse(quad);
  check('quote list shows 4 actions in 2 columns', q.ok && q.cols === 2 && q.btns.length === 4, quad);
  check('action labels are WhatsApp / E-Mail / Copy / Add More', (q.btns || []).join('|') === 'WhatsApp|E-Mail|Copy|Add More', (q.btns || []).join('|'));
  await shot('cart-quad.png', 900, 1440);

  await evalJs(`document.querySelector('[data-cart-copy]').click()`);
  await sleep(1600);
  const afterCopy = await evalJs(`JSON.stringify({ path: location.pathname, text: (document.querySelector('[data-quote-form] textarea[name=details]') || {}).value || '' })`);
  const ac = JSON.parse(afterCopy);
  check('Copy opens the quote form', /\/contact\/$/.test(ac.path), ac.path);
  check('quote form arrives prefilled', ac.text.includes('Raymark') && ac.text.includes('Qty'), ac.text.slice(0, 80));

  await goto('/inquiry-cart/');

  // --- 4. shop filter -----------------------------------------------------
  await goto('/shop/');
  await evalJs(`document.querySelector('[data-filter="custom-baseball-caps"]').click()`);
  await sleep(250);
  const visible = await evalJs(`[...document.querySelectorAll('[data-item]')].filter(e => !e.hidden).length`);
  check('category filter shows 4 baseball builds', visible === 4, String(visible));
  await evalJs(`(() => { const s = document.querySelector('[data-shop-search]'); s.value = 'trucker'; s.dispatchEvent(new Event('input', {bubbles:true})); })()`);
  await sleep(250);
  const visible2 = await evalJs(`[...document.querySelectorAll('[data-item]')].filter(e => !e.hidden).length`);
  check('search + filter narrow the grid', visible2 >= 1 && visible2 <= 3, String(visible2));
  await evalJs(`document.querySelector('[data-filter="all"]').click()`);
  await shot('shop-filtered.png', 900);

  // --- 5. DDP estimator --------------------------------------------------
  await goto('/pricing/');
  const est = await evalJs(`(() => { const r = document.querySelector('[data-ddp-range]'); r.value = '500'; r.dispatchEvent(new Event('input', {bubbles:true})); return document.querySelector('[data-ddp-total]').textContent; })()`);
  check('DDP estimator returns $862 at 500 pcs', est === '$862', est);

  // --- 6. contact form builds a message ---------------------------------
  await goto('/contact/');
  const msg = await evalJs(`(() => {
    const f = document.querySelector('[data-quote-form]');
    f.elements.name.value = 'Jordan Lee';
    f.elements.company.value = 'Northline Apparel';
    f.elements.email.value = 'jordan@northline.test';
    f.elements.qty.value = '250';
    f.elements.details.value = 'Navy 6-panel, 3D puff';
    document.querySelector('[data-quote-mail]').click();
    return f.elements.name.value + '|' + f.elements.qty.value;
  })()`);
  check('contact form is interactive', msg === 'Jordan Lee|250', msg);

  // --- 7. mobile overflow -------------------------------------------------
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  for (const p of ['/', '/shop/', '/pricing/', '/custom-baseball-caps/classic-baseball-cap/', '/inquiry-cart/', '/guides/custom-cap-moq-guide/']) {
    await goto(p);
    const sw = await evalJs(`document.documentElement.scrollWidth`);
    check(`no horizontal overflow at 390px ${p}`, sw <= 390, `${sw}px`);
  }
  await goto('/');
  await shot('m-home.png', 844, 390);

  // --- 8. mobile drawer ---------------------------------------------------
  const drawerState = await evalJs(`(async () => {
    const t = document.querySelector('[data-nav-toggle]');
    t.click();
    await new Promise(r => setTimeout(r, 250));
    const d = document.querySelector('#drawer');
    const open = !d.hidden && getComputedStyle(d).display !== 'none';
    const expanded = t.getAttribute('aria-expanded');
    document.querySelector('[data-drawer-close]').click();
    await new Promise(r => setTimeout(r, 200));
    const closed = d.hidden;
    return JSON.stringify({ open, expanded, closed });
  })()`);
  const dr = JSON.parse(drawerState);
  check('mobile drawer opens and closes', dr.open && dr.expanded === 'true' && dr.closed, drawerState);

  // --- 8. anchor targets resolve on the guide page ------------------------
  await goto('/guides/custom-cap-moq-guide/');
  const anchorCheck = await evalJs(`(() => {
    const links = [...document.querySelectorAll('.aside a[href^="#"]')];
    const missing = links.map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h));
    return JSON.stringify({ count: links.length, missing });
  })()`);
  const anchors = JSON.parse(anchorCheck);
  check('guide table-of-contents anchors resolve', anchors.missing.length === 0, `${anchors.count} links, missing ${anchors.missing.join(',')}`);

  const failures = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failures.length}/${results.length} checks passed`);
  process.exitCode = failures.length ? 1 : 0;
} catch (err) {
  console.error('ERROR', err.message);
  process.exitCode = 1;
} finally {
  chrome.kill();
  await sleep(300);
  try {
    fs.rmSync(profile, { recursive: true, force: true });
  } catch {
    /* ignore */
  }
}
