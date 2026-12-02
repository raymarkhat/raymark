// Accurate screenshots via Chrome DevTools Protocol.
//   node tools/shot.mjs <url> <out.png> [width] [mobile] [full]
// Example: node tools/shot.mjs http://127.0.0.1:8899/ shots/home.png 1440 0 1
//          node tools/shot.mjs http://127.0.0.1:8899/ shots/m.png 390 1 1

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const CHROME =
  process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const [, , url, out, widthArg = '1440', mobileArg = '0', fullArg = '1', evalArg = '', clipYArg = '0'] = process.argv;
const width = parseInt(widthArg, 10);
const mobile = mobileArg === '1';
const full = fullArg === '1';
const height = mobile ? 844 : 900;
const PORT = 9333;

if (!url || !out) {
  console.error('usage: node tools/shot.mjs <url> <out.png> [width] [mobile] [full]');
  process.exit(1);
}

const profile = path.join(process.env.TEMP || '.', `dsh-chrome-${Date.now()}`);
const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function wsUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      const json = await res.json();
      if (json.webSocketDebuggerUrl) return json.webSocketDebuggerUrl;
    } catch {
      /* not up yet */
    }
    await sleep(200);
  }
  throw new Error('Chrome did not expose a debugging endpoint');
}

let id = 0;
function rpc(ws, method, params = {}) {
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
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });
}

try {
  const browserWs = await wsUrl();
  const ws = new WebSocket(browserWs);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });

  const { targetId } = await rpc(ws, 'Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await rpc(ws, 'Target.attachToTarget', { targetId, flatten: true });

  const send = async (method, params = {}) => {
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

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
    screenWidth: width,
    screenHeight: height,
  });
  if (mobile) {
    await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  }
  await send('Page.navigate', { url });
  await sleep(900);

  // force lazy images to decode before a full-page capture
  await send('Runtime.evaluate', {
    expression: `(async () => {
      const imgs = [...document.images];
      imgs.forEach(i => { i.loading = 'eager'; });
      await Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve()));
      await new Promise(r => setTimeout(r, 250));
      return imgs.length;
    })()`,
    awaitPromise: true,
    returnByValue: true,
  });
  await sleep(300);

  const metrics = await send('Page.getLayoutMetrics');
  const content = metrics.cssContentSize || metrics.contentSize;
  const docHeight = full ? Math.min(Math.ceil(content.height), 12000) : height;

  const clipY = parseInt(clipYArg, 10) || 0;
  if (clipY > 0) {
    await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${clipY});`, awaitPromise: true });
    await sleep(400);
  }
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: clipY > 0 ? false : full,
    ...(clipY > 0 ? {} : { clip: { x: 0, y: 0, width, height: docHeight, scale: 1 } }),
  });

  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));

  // report overflow: elements wider than the viewport
  const overflow = await send('Runtime.evaluate', {
    expression: `(() => {
      const w = ${width};
      const bad = [];
      document.querySelectorAll('body *').forEach(el => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || cs.position === 'absolute') return;
        if (r.height === 0) return;
        if (r.right > w + 1 || r.left < -1 || r.width > w + 1) {
          const tag = el.tagName.toLowerCase();
          const cls = el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '';
          bad.push(tag + cls + ' [' + Math.round(r.left) + '→' + Math.round(r.right) + ']');
        }
      });
      return JSON.stringify({ scrollW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth, offenders: [...new Set(bad)].slice(0, 8) });
    })()`,
    returnByValue: true,
  });
  console.log(`${path.basename(out)} ${width}x${Math.round(docHeight)} :: ${overflow.result.value}`);

  if (evalArg) {
    const custom = await send('Runtime.evaluate', { expression: evalArg, returnByValue: true, awaitPromise: true });
    console.log(custom.result.value);
  }

  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  try {
    fs.rmSync(profile, { recursive: true, force: true });
  } catch {
    /* chrome may still hold it */
  }
}
