// Makes the CV discoverable and readable for search engines and agents,
// including those that never run JavaScript. Everything is derived from
// cv-data.jsx, so it can't drift from the page:
//   - llms.txt, llms-full.txt, cv.md, cv.txt, cv.json (JSON Resume)
//   - contact.vcf and /.well-known/keys/ (ssh.pub, pgp.asc)
//   - robots.txt, sitemap.xml, 404.html, Netlify _headers / _redirects
//   - <head> title, description, Open Graph / Twitter tags, alternate links, JSON-LD
//   - a static HTML copy of the CV inside #root, which React replaces on mount
// Served from memory in dev, emitted into dist/ on build.
import { readFileSync } from 'node:fs';
import { CV_DATA_PATH, loadCV } from './lib/load-cv.mjs';
import { renderLlmsFullTxt, renderLlmsTxt } from './lib/llms.mjs';
import { renderJsonResume } from './lib/json-resume.mjs';
import {
  renderNetlifyHeaders,
  renderNetlifyRedirects,
  renderNotFoundHtml,
  renderRobotsTxt,
  renderSitemapXml,
} from './lib/discovery.mjs';
import { headTags } from './lib/head-tags.mjs';
import { renderPgpKey, renderSshKeys, renderVcard } from './lib/contact-files.mjs';
import { markdownToHtml } from './lib/markdown-to-html.mjs';
import { stripPdfOnly } from './lib/cv-variants.mjs';
import { staleAssets } from './lib/asset-manifest.mjs';

/** fileName -> [render(cv), dev-server Content-Type] */
const GENERATED_FILES = {
  'llms.txt': [renderLlmsTxt, 'text/plain; charset=utf-8'],
  'llms-full.txt': [renderLlmsFullTxt, 'text/plain; charset=utf-8'],
  'cv.md': [renderLlmsFullTxt, 'text/markdown; charset=utf-8'],
  'cv.txt': [renderLlmsFullTxt, 'text/plain; charset=utf-8'],
  'cv.json': [renderJsonResume, 'application/json; charset=utf-8'],
  'contact.vcf': [renderVcard, 'text/vcard; charset=utf-8'],
  '.well-known/keys/ssh.pub': [renderSshKeys, 'text/plain; charset=utf-8'],
  '.well-known/keys/pgp.asc': [renderPgpKey, 'application/pgp-keys; charset=utf-8'],
  'robots.txt': [renderRobotsTxt, 'text/plain; charset=utf-8'],
  'sitemap.xml': [renderSitemapXml, 'application/xml; charset=utf-8'],
  '404.html': [renderNotFoundHtml, 'text/html; charset=utf-8'],
  // Netlify config files; meaningless in dev but harmless
  _headers: [renderNetlifyHeaders, 'text/plain; charset=utf-8'],
  _redirects: [renderNetlifyRedirects, 'text/plain; charset=utf-8'],
};

/** Committed assets rendered locally with Chrome (`pnpm assets`). */
const RENDERED_ASSETS = ['og-image.jpg', 'cv.pdf', 'cv-forward-deployed.pdf', 'cv-de.pdf'];

// Visually hidden while JS boots (no flash before React mounts), but plain
// DOM text for parsers. Shown normally when JS is disabled.
const FALLBACK_CLASS = 'agent-readable';
const HIDDEN_CSS = `.${FALLBACK_CLASS}{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`;
const NOSCRIPT_CSS = `.${FALLBACK_CLASS}{position:static;width:auto;height:auto;overflow:visible;clip:auto;white-space:normal;max-width:72ch;margin:2rem auto;padding:0 1rem;font-family:ui-monospace,monospace;line-height:1.5;color:#ddd}body{background:#111}a{color:#7ee0a1}.${FALLBACK_CLASS} :is(h1,h2,h3,p,ul,blockquote){margin:.9em 0}.${FALLBACK_CLASS} h2{margin-top:2em}.${FALLBACK_CLASS} ul{padding-left:1.4em;list-style:disc}`;

function staticCvHtml(cv) {
  return `<article class="${FALLBACK_CLASS}">\n${markdownToHtml(renderLlmsFullTxt(cv))}\n</article>`;
}

/** The page imports cv-data.jsx?raw: leave out the texts only the PDFs use. */
function pageData() {
  return {
    name: 'cv-page-data',
    enforce: 'pre',
    load(id) {
      if (id !== `${CV_DATA_PATH}?raw`) return null;
      this.addWatchFile(CV_DATA_PATH);
      return `export default ${JSON.stringify(stripPdfOnly(readFileSync(CV_DATA_PATH, 'utf8')))}`;
    },
  };
}

export function agentReadable() {
  return [pageData(), {
    name: 'agent-readable',

    configureServer(server) {
      // re-read cv-data.jsx per request so edits show up without a restart
      server.watcher.add(CV_DATA_PATH);
      server.middlewares.use((req, res, next) => {
        const file = req.url?.split('?')[0].replace(/^\//, '');
        const entry = GENERATED_FILES[file];
        if (!entry) return next();
        const [render, contentType] = entry;
        res.setHeader('Content-Type', contentType);
        res.end(render(loadCV()));
      });
    },

    transformIndexHtml(html) {
      const cv = loadCV();
      const withFallback = html.replace(
        '<div id="root"></div>',
        `<div id="root">${staticCvHtml(cv)}</div>`,
      );
      if (withFallback === html) throw new Error('agent-readable: <div id="root"></div> not found in index.html');
      return {
        html: withFallback,
        tags: [
          ...headTags(cv),
          { tag: 'style', children: HIDDEN_CSS, injectTo: 'head' },
          {
            tag: 'noscript',
            children: [{ tag: 'style', children: NOSCRIPT_CSS }],
            injectTo: 'head',
          },
        ],
      };
    },

    generateBundle() {
      const cv = loadCV();
      for (const [fileName, [render]] of Object.entries(GENERATED_FILES)) {
        this.emitFile({ type: 'asset', fileName, source: render(cv) });
      }
      const stale = staleAssets(RENDERED_ASSETS);
      if (stale.length) {
        this.warn(`cv-data.jsx changed since ${stale.join(', ')} was rendered; run \`pnpm assets\` and commit the result`);
      }
    },
  }];
}
