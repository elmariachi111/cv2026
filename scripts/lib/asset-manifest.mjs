// Tracks which version of cv-data.jsx the committed, locally rendered assets
// (public/og-image.jpg, public/cv.pdf) were made from. They need Chrome, so
// they can't be built on the host; the build warns when they're out of date.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CV_DATA_PATH } from './load-cv.mjs';

const MANIFEST_PATH = fileURLToPath(new URL('../generated-assets.json', import.meta.url));

export function cvDataHash() {
  return createHash('sha256').update(readFileSync(CV_DATA_PATH)).digest('hex').slice(0, 16);
}

function readManifest() {
  return existsSync(MANIFEST_PATH) ? JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) : {};
}

/** Record that `asset` was just rendered from the current cv-data.jsx. */
export function recordAsset(asset) {
  const manifest = { ...readManifest(), [asset]: cvDataHash() };
  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
}

/** Rendered assets whose source cv-data.jsx has changed since. */
export function staleAssets(assets) {
  const manifest = readManifest();
  const hash = cvDataHash();
  return assets.filter((a) => manifest[a] !== hash);
}
