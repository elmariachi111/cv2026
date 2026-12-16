// Renders public/og-image.jpg from the real, built page: the terminal hero and
// principles strip, plus a "now building" strip listing CV.flagships.
//
//   pnpm og        (builds first, then runs this script)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { loadCV } from './lib/load-cv.mjs';
import { OG_IMAGE_SIZE } from './lib/head-tags.mjs';
import { withChromePage } from './lib/chrome.mjs';
import { recordAsset } from './lib/asset-manifest.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCALE = 2; // render at 2x for crisp text; CSS viewport is SIZE / SCALE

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
  try {
    const jpeg = await withChromePage(async (page) => {
      await page.send('Emulation.setDeviceMetricsOverride', {
        width: OG_IMAGE_SIZE.width / SCALE,
        height: OG_IMAGE_SIZE.height / SCALE,
        deviceScaleFactor: SCALE,
        mobile: false,
      });
      await page.goto(server.resolvedUrls.local[0]);
      await page.evaluate(composeOgFrame, cv.flagships.map(({ project }) => ({ project })));
      const { data } = await page.send('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
      return Buffer.from(data, 'base64');
    });
    const out = join(ROOT, 'public', cv.seo.ogImage);
    writeFileSync(out, jpeg);
    recordAsset('og-image.jpg');
    console.log(`wrote ${out}`);
  } finally {
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
