// Renders public/cv.pdf: the same text as /cv.md, typeset for print (A4), and
// its variants: cv-forward-deployed.pdf and the German cv-de.pdf. A translation
// marked `draft` goes to drafts/, which isn't deployed.
//
//   pnpm pdf
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCV } from './lib/load-cv.mjs';
import { renderLlmsFullTxt } from './lib/llms.mjs';
import { escapeHtml, markdownToHtml } from './lib/markdown-to-html.mjs';
import { withChromePage } from './lib/chrome.mjs';
import { recordAsset } from './lib/asset-manifest.mjs';
import { withEmphasis, withTranslation } from './lib/cv-variants.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const ACCENT = '#1f7a4d'; // the site's green, darkened for paper

const PRINT_CSS = `
  @page { size: A4; margin: 12mm 16mm 15mm; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #1c1e21; font: 9.3pt/1.45 "Inter", -apple-system, "Helvetica Neue", Arial, sans-serif; }
  h1, h2, h3 { font-family: "JetBrains Mono", ui-monospace, Menlo, monospace; font-weight: 600; break-after: avoid; }
  h1 { font-size: 22pt; letter-spacing: -0.01em; margin: 0 0 2pt; }
  blockquote { margin: 0 0 8pt; padding: 0; color: #4a4e55; font-size: 10.5pt; }
  blockquote p { margin: 0; }
  h2 { font-size: 10.5pt; text-transform: lowercase; color: ${ACCENT}; margin: 12pt 0 5pt;
       padding-bottom: 3pt; border-bottom: 0.75pt solid #d5d8dc; }
  h2::before { content: "// "; color: #9aa0a8; }
  h3 { font-size: 9.8pt; margin: 8pt 0 1pt; }
  p { margin: 0 0 5pt; }
  ul { margin: 0 0 6pt; padding-left: 12pt; }
  li { margin: 0 0 1.5pt; }
  a { color: ${ACCENT}; text-decoration: none; }
  strong { font-weight: 600; }
  /* header: title line, dek, contact line, how-I-work / cares lines */
  h1 + p { font-family: "JetBrains Mono", ui-monospace, Menlo, monospace; color: #6b7079; margin-bottom: 6pt; }
  blockquote { margin-top: 0; }
  blockquote strong { font-weight: 400; background: #cbebd7; color: #1c1e21; padding: 0 2pt; } /* the site's --t-hilite at 50 % */
  blockquote + p { margin-bottom: 6pt; }
  blockquote + p ~ p { margin-bottom: 1pt; color: #4a4e55; }
  /* last section (other contacts, keys): one column, addresses are long */
  h2:last-of-type + ul { columns: 1; }
  /* keep an entry's heading with its first lines */
  h3 + p { break-before: avoid; break-after: avoid; }
  p:has(+ ul) { break-after: avoid; }
`;

function documentHtml(cv) {
  return `<!DOCTYPE html>
<html lang="${cv.lang ?? 'en'}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(cv.name)} · CV</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=JetBrains+Mono:wght@600&display=swap" />
  <style>${PRINT_CSS}</style>
</head>
<body>
${markdownToHtml(renderLlmsFullTxt(cv, { print: true }))}
</body>
</html>`;
}

const footer = (cv) => `
  <div style="width:100%; font: 7pt -apple-system, Helvetica, sans-serif; color:#9aa0a8; padding: 0 16mm; display:flex; justify-content:space-between;">
    <span>${escapeHtml(cv.name)} · ${escapeHtml(cv.seo.url.replace(/^https:\/\//, '').replace(/\/$/, ''))} · ${cv.labels?.['machine-readable'] ?? 'machine-readable'}: /cv.json, /llms.txt</span>
    <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
  </div>`;

async function renderPdf(cv, file, draft = false) {
  const pdf = await withChromePage(async (page) => {
    const { frameTree } = await page.send('Page.getFrameTree');
    await page.send('Page.setDocumentContent', { frameId: frameTree.frame.id, html: documentHtml(cv) });
    // wait for the font stylesheet, then for the faces actually used
    await page.evaluate(async () => {
      await Promise.all(
        [...document.querySelectorAll('link[rel=stylesheet]')].map((l) =>
          l.sheet ? null : new Promise((res) => { l.onload = l.onerror = res; }),
        ),
      );
      await Promise.all(['400 10pt Inter', '600 10pt Inter', '600 10pt "JetBrains Mono"'].map((f) => document.fonts.load(f)));
      await document.fonts.ready;
      return true;
    });
    const { data } = await page.send('Page.printToPDF', {
      preferCSSPageSize: true,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: footer(cv),
      generateDocumentOutline: true,
      generateTaggedPDF: true,
    });
    return Buffer.from(data, 'base64');
  });
  const [dir, other] = draft ? ['drafts', 'public'] : ['public', 'drafts'];
  const out = join(ROOT, dir, file);
  mkdirSync(join(ROOT, dir), { recursive: true });
  writeFileSync(out, pdf);
  rmSync(join(ROOT, other, file), { force: true }); // `draft` was flipped
  recordAsset(file);
  console.log(`wrote ${out}`);
}

async function main() {
  const cv = loadCV();
  await renderPdf(cv, 'cv.pdf');
  await renderPdf(withEmphasis(cv, 'fde'), 'cv-forward-deployed.pdf');
  await renderPdf(withTranslation(cv, 'de'), 'cv-de.pdf', cv.translations.de.draft);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
