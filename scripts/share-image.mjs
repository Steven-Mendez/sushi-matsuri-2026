// Regenerates the images shown when the link is shared (WhatsApp, etc.): a 1200×630 capture of
// the hero, one per language. Run it with the dev server up whenever the hero changes:
//   pnpm share:image [http://localhost:4321]
// Needs Google Chrome; set CHROME_PATH if it is not in the default macOS location.
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const origin = process.argv[2] ?? 'http://localhost:4321';
const pages = { ja: '/', es: '/es/' };
const outDir = new URL('../src/assets/images/share/', import.meta.url);
const chromePath =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const WIDTH = 1200;
const HEIGHT = 630;

const profile = await mkdtemp(join(tmpdir(), 'share-image-'));
const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--hide-scrollbars',
  'about:blank',
]);

try {
  const browserUrl = await new Promise((resolve, reject) => {
    chrome.on('error', reject);
    chrome.stderr.on('data', (chunk) => {
      const match = String(chunk).match(/DevTools listening on (ws:\S+)/);
      if (match) resolve(match[1]);
    });
  });
  const port = new URL(browserUrl).port;
  const [target] = await (await fetch(`http://127.0.0.1:${port}/json`)).json();

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener('open', resolve, { once: true }));
  let lastId = 0;
  const pending = new Map();
  const loaded = [];
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Page.loadEventFired') loaded.shift()?.();
    if (!pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      pending.set(++lastId, { resolve, reject });
      socket.send(JSON.stringify({ id: lastId, method, params }));
    });
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result
      .value;

  await send('Page.enable');
  await mkdir(outDir, { recursive: true });

  for (const [locale, path] of Object.entries(pages)) {
    // Tall enough for the hero to reach its full width-based size; it is resized to fit below.
    await send('Emulation.setDeviceMetricsOverride', {
      width: WIDTH,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    // The page redirects to the visitor's language: pin it to the one being captured.
    const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', {
      source: `try { localStorage.setItem('locale', '${locale}'); } catch {}`,
    });
    const load = new Promise((resolve) => loaded.push(resolve));
    await send('Page.navigate', { url: origin + path });
    await load;
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier });

    // Only the artwork: no button (it cannot be clicked in a preview), no animation, no dev toolbar.
    // The hero is sized by the viewport height, so the height is set for it to be exactly 1200×630.
    const headerHeight = await evaluate(`(async () => {
      const style = document.createElement('style');
      style.textContent =
        '.hero a, astro-dev-toolbar { display: none !important; } * { animation: none !important; }';
      document.head.append(style);
      await document.fonts.ready;
      await Promise.all([...document.images].filter((i) => i.loading !== 'lazy').map((i) => i.decode().catch(() => {})));
      return document.querySelector('.hero').getBoundingClientRect().top + scrollY;
    })()`);
    await send('Emulation.setDeviceMetricsOverride', {
      width: WIDTH,
      height: Math.ceil(headerHeight + HEIGHT),
      deviceScaleFactor: 1,
      mobile: false,
    });
    const top = await evaluate(
      `new Promise((done) => requestAnimationFrame(() => done(document.querySelector('.hero').getBoundingClientRect().top + scrollY)))`,
    );

    const { data } = await send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 85,
      clip: { x: 0, y: Math.ceil(top), width: WIDTH, height: HEIGHT, scale: 1 },
      captureBeyondViewport: true,
    });
    const file = new URL(`hero-${locale}.jpg`, outDir);
    await writeFile(file, Buffer.from(data, 'base64'));
    console.log(`${locale}: ${file.pathname}`);
  }
  socket.close();
} finally {
  chrome.kill();
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
