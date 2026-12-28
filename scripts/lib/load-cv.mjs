// Node-side loader for the single CV source of truth (cv-data.jsx).
// Mirrors src/data/cv.ts: the file is a classic script that assigns
// `window.CV`, so we evaluate it with a `window` shim instead of importing it.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const CV_DATA_PATH = fileURLToPath(new URL('../../cv-data.jsx', import.meta.url));

export function loadCV(path = CV_DATA_PATH) {
  const raw = readFileSync(path, 'utf8');
  const sandboxWindow = {};
  new Function('window', 'module', raw)(sandboxWindow, undefined);
  if (!sandboxWindow.CV) throw new Error(`${path} did not set window.CV`);
  checkVentures(sandboxWindow.CV);
  return sandboxWindow.CV;
}

/** A venture whose `beside` matches no entry would silently vanish from the page. */
function checkVentures(cv) {
  const companies = new Set([...cv.history, ...cv.earlier].map((e) => e.company));
  for (const v of cv.ventures) {
    if (!companies.has(v.beside)) throw new Error(`venture "${v.name}": no timeline entry "${v.beside}"`);
  }
}

/** Absolute URL for a site-relative path, based on CV.seo.url. */
export function absoluteUrl(cv, path) {
  return new URL(path, cv.seo.url).toString();
}
