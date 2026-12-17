// Crawler and agent discovery: robots.txt, sitemap.xml, a 404 page that points
// to the real resources, and Netlify _headers / _redirects.
import { execFileSync } from 'node:child_process';
import { absoluteUrl, CV_DATA_PATH } from './load-cv.mjs';
import { ALIASES, CONTACT_FILES, CV_FORMATS } from './resources.mjs';
import { escapeHtml } from './markdown-to-html.mjs';

/** Last commit date of cv-data.jsx (the content), falling back to today. */
function contentLastModified() {
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cs', '--', CV_DATA_PATH], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (iso) return iso;
  } catch {
    // not a git checkout (or a shallow one without this file's history)
  }
  return new Date().toISOString().slice(0, 10);
}

export function renderRobotsTxt(cv) {
  return [
    `# ${cv.seo.url} — ${cv.name}'s CV. Search engines, crawlers and AI agents are welcome.`,
    '# The same CV in machine-readable formats:',
    ...CV_FORMATS.map((f) => `#   ${absoluteUrl(cv, f.path)}  ${f.title}`),
    '',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${absoluteUrl(cv, '/sitemap.xml')}`,
    '',
  ].join('\n');
}

export function renderSitemapXml(cv) {
  const lastmod = contentLastModified();
  const urls = [
    { loc: cv.seo.url, priority: '1.0' },
    { loc: absoluteUrl(cv, '/cv.pdf'), priority: '0.8' },
    { loc: absoluteUrl(cv, '/llms.txt'), priority: '0.5' },
  ];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${escapeHtml(u.loc)}</loc><lastmod>${lastmod}</lastmod><priority>${u.priority}</priority></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');
}

/** Served by Netlify for any unknown path, with status 404. */
export function renderNotFoundHtml(cv) {
  const links = CV_FORMATS.map(
    (f) => `<li><a href="${f.path}">${f.path}</a> <span>${escapeHtml(f.title)}</span></li>`,
  ).join('\n      ');
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>404 · ${escapeHtml(cv.name)}</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0b0c0d; color: #d6d8dc;
             font: 15px/1.6 ui-monospace, "JetBrains Mono", Menlo, monospace; }
      main { max-width: 64ch; padding: 2rem 1.25rem; }
      h1 { font-size: 1rem; font-weight: 500; color: #9a9ea7; margin: 0 0 1.5rem; }
      h1 b { color: #f35b44; font-weight: 600; }
      a { color: #7ee0a1; text-decoration: none; }
      a:hover { text-decoration: underline; }
      ul { list-style: none; padding: 0; margin: 1rem 0 1.5rem; }
      li span { color: #9a9ea7; }
      li span::before { content: " — "; }
    </style>
  </head>
  <body>
    <main>
      <h1>$ cat <span id="p"></span><br /><b>404</b> no such file or directory</h1>
      <p>This is ${escapeHtml(cv.name)}'s CV. The page lives at <a href="/">${escapeHtml(cv.seo.url)}</a>,
        and the same CV is published in these machine-readable formats:</p>
      <ul>
      ${links}
      </ul>
    </main>
    <script>document.getElementById('p').textContent = location.pathname;</script>
  </body>
</html>
`;
}

/** Netlify _headers: correct types, CORS for agents in browsers, Link discovery on /. */
export function renderNetlifyHeaders(cv) {
  const blocks = [
    [
      '/',
      ...CV_FORMATS.filter((f) => f.path !== '/llms-full.txt').map(
        (f) => `  Link: <${f.path}>; rel="alternate"; type="${f.type}"`,
      ),
      `  Link: </sitemap.xml>; rel="sitemap"`,
    ],
    ...CV_FORMATS.map((f) => [
      f.path,
      `  Content-Type: ${f.type}${f.type.startsWith('text/') || f.type.endsWith('json') ? '; charset=utf-8' : ''}`,
      '  Access-Control-Allow-Origin: *',
      '  Cache-Control: public, max-age=3600',
    ]),
    ...CONTACT_FILES.map((f) => [
      f.path,
      `  Content-Type: ${f.type}; charset=utf-8`,
      '  Access-Control-Allow-Origin: *',
      '  Cache-Control: public, max-age=3600',
    ]),
  ];
  return `# Generated from cv-data.jsx for ${cv.seo.url}\n` + blocks.map((b) => b.join('\n')).join('\n\n') + '\n';
}

/** Netlify _redirects: common guesses at CV / llms paths. */
export function renderNetlifyRedirects() {
  return Object.entries(ALIASES)
    .map(([from, to]) => `${from}  ${to}  301`)
    .join('\n') + '\n';
}
