// Renders public/og-image.jpg from the real, built page: the terminal hero and
// principles strip, plus a "now building" strip listing CV.flagships.
//
//   pnpm og        (builds first, then runs this script)
//
// Drives headless Chrome over the DevTools protocol, so it needs no extra
// dependencies. Set CHROME_PATH if Chrome isn't in a standard location.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { loadCV } from './lib/load-cv.mjs';
import { OG_IMAGE_SIZE } from './lib/head-tags.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCALE = 2; // render at 2x for crisp text; CSS viewport is SIZE / SCALE

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function findChrome() {
  const found = CHROME_CANDIDATES.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome not found; set CHROME_PATH');
  return found;
}

/** Start headless Chrome, resolve its DevTools HTTP origin. */
function launchChrome(profileDir) {
  const proc = spawn(findChrome(), [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--remote-debugging-port=0',
    `--user-data-dir=${profileDir}`,
  ]);
  return new Promise((resolve, reject) => {
    let log = '';
    proc.stderr.on('data', (chunk) => {
      log += chunk;
      const m = log.match(/DevTools listening on ws:\/\/([^/]+)\//);
      if (m) resolve({ proc, origin: `http://${m[1]}` });
    });
    proc.on('exit', (code) => reject(new Error(`Chrome exited (${code}):\n${log}`)));
  });
}

/** Minimal CDP client over a page target's WebSocket. */
async function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      listeners.get(msg.method)?.(msg.params);
      listeners.delete(msg.method);
    }
  };
  return {
    send: (method, params = {}) =>
      new Promise((resolve, reject) => {
        pending.set(++id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      }),
    once: (method) => new Promise((resolve) => listeners.set(method, resolve)),
    close: () => ws.close(),
  };
}

// Runs inside the page: trims it to the OG frame and adds the flagship strip.
function composeOgFrame(flagships) {
  const strip = document.querySelector('.t-values-strip');
  const cv = document.querySelector('.t-cv');
  // drop everything below the principles strip
  let el = strip.nextElementSibling;
  while (el) {
    const next = el.nextElementSibling;
    el.remove();
    el = next;
  }
  const hues = ['var(--t-accent)', 'var(--t-cyan)', 'var(--t-violet)', 'var(--t-amber)'];
  const now = strip.cloneNode(false);
  now.innerHTML =
    '<span class="lbl">// now building</span>' +
    flagships
      .map(
        (f, i) =>
          `<span class="val" style="--vhue:${hues[i % hues.length]}"><span class="dot"></span>` +
          `<span class="txt">${f.project}</span></span>`,
      )
      .join('<span class="sep">·</span>');
  cv.appendChild(now);
  // center the trimmed CV vertically in the frame
  cv.style.paddingTop = cv.style.paddingBottom = '0';
  const offset = (window.innerHeight - cv.offsetHeight) / 2 - cv.getBoundingClientRect().top;
  cv.style.transform = `translateY(${offset}px)`;
  // no blinking cursor caught mid-blink
  document.querySelectorAll('.t-cursor').forEach((c) => c.classList.remove('t-cursor'));
  return Promise.all([
    document.fonts.ready,
    ...[...document.images].map((img) => img.decode().catch(() => {})),
  ]).then(() => true);
}

async function main() {
  const cv = loadCV();
  const server = await preview({ root: ROOT, preview: { port: 0, open: false }, logLevel: 'warn' });
  const pageUrl = server.resolvedUrls.local[0];
  const profileDir = mkdtempSync(join(tmpdir(), 'og-chrome-'));
  const { proc, origin } = await launchChrome(profileDir);

  try {
    const target = await (await fetch(`${origin}/json/new?about:blank`, { method: 'PUT' })).json();
    const page = await connect(target.webSocketDebuggerUrl);
    await page.send('Page.enable');
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: OG_IMAGE_SIZE.width / SCALE,
      height: OG_IMAGE_SIZE.height / SCALE,
      deviceScaleFactor: SCALE,
      mobile: false,
    });
    const loaded = page.once('Page.loadEventFired');
    await page.send('Page.navigate', { url: pageUrl });
    await loaded;

    const flagships = cv.flagships.map(({ project }) => ({ project }));
    await page.send('Runtime.evaluate', {
      expression: `(${composeOgFrame})(${JSON.stringify(flagships)})`,
      awaitPromise: true,
    });

    const { data } = await page.send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 88,
      captureBeyondViewport: false,
    });
    const out = join(ROOT, 'public', cv.seo.ogImage);
    writeFileSync(out, Buffer.from(data, 'base64'));
    console.log(`wrote ${out}`);
    page.close();
  } finally {
    const exited = new Promise((res) => proc.once('exit', res));
    proc.kill();
    await exited; // Chrome writes to its profile until it exits
    await server.close();
    rmSync(profileDir, { recursive: true, force: true, maxRetries: 3 });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
