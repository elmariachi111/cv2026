# CV26 — Claude Notes

## Logo sourcing

**Primary source:** `https://cdn.simpleicons.org/{slug}` — covers ~3000 tech brands. Slug is usually the lowercase brand name (e.g. `postgresql`, `docker`, `nextdotjs`, `amazonwebservices`). Use `curl -sf -o name.svg URL` to download; a non-zero exit means the slug is wrong, not that the logo doesn't exist.

**Common slug gotchas:**
- AWS → `amazonwebservices` (fails as of mid-2025; fallback: `https://api.iconify.design/logos/aws.svg`)
- Next.js → `nextdotjs`
- Java → `openjdk`
- Base (Coinbase L2) → use `coinbase` slug

**Fallbacks in priority order:**
1. `https://api.iconify.design/logos/{name}.svg` — colorful variants, good for AWS, GCP, etc.
2. GitHub raw: `https://raw.githubusercontent.com/{org}/{repo}/main/assets/icon.svg`
3. Official site (e.g. `https://www.getfoundry.sh/foundry-logo.png`) — PNG is fine, Vite handles it
4. Text abbreviation badge in the component (no file needed)

**Rendering:** everything is shown in grayscale (the site uses one accent color, no brand colors). Mono logos get `filter: brightness(0) invert(0.8)` (flatten, then light gray), so black or dark source fills still read on the dark tiles. Multi-color logos whose shading matters (AWS, GCP, Python, Postgres…) set the `colored` flag, which swaps that for `grayscale(1)`. A logo that is one dark solid shape (e.g. Base's blue square) should NOT be `colored`, or it disappears on the dark tile.

## Visual style

One accent (`--t-accent`, terminal green) used only for links, the prompt/cursor and a few "live" markers; everything else is grays. Inline highlights (`**bold**` in the data) sit on `--t-hilite`, a desaturated version of the accent, at 50 % (80 % on hover); the inverted bars (how I work, panel footers) stay gray. No glows (`text-shadow`/`box-shadow`), no ambient gradients, no per-section or per-entry hue coding, no brand palettes on the flagship cards. Gradients are only allowed where they do a job (hero photo fade, marquee edge fade).

## Timeline & ventures

`history` / `earlier` in `cv-data.jsx` are the jobs; `ventures` are things Stefan co-founded, shown as a second, parallel track to the right of them (tinted column, dashed rail, hollow nodes; `beside` names the entry each one sits next to; the build fails if it matches none). Keep `ended` to the market or product reason: this repo is public, so nothing about co-founders. `venturesIntro` heads the lane; `earlier` entries can take `points` when one line isn't enough.

Side quests (`side: true` in `flagships`) borrow that look for a muted strip under the current-work panels; keep them to a one-line pitch and, at most, a stack line.

## Stack

Vite + React 19, no Next.js, no Tailwind or UI kit: styles are plain CSS (`src/styles/index.css` reset + `src/styles/terminal.css`), and `react`/`react-dom` are the only runtime deps. Use plain `<img>` tags, not `next/image`.

## SEO, discoverability & agent-readable output

All derived from `cv-data.jsx` by `scripts/vite-plugin-agent-readable.mjs`: don't hand-edit meta tags in `index.html` or add these files to `public/`.
- Title, description, OG/Twitter copy: the `seo` block in `cv-data.jsx`.
- Generated on build (served in dev): `llms.txt`, `llms-full.txt`, `cv.md`, `cv.txt`, `cv.json` (JSON Resume), `contact.vcf`, `/.well-known/keys/ssh.pub` (from `CV.keys`), `robots.txt`, `sitemap.xml`, `404.html`, Netlify `_headers` / `_redirects`. The list of formats lives in `scripts/lib/resources.mjs`.
- Favicons and the vCard photo come from `src-assets/pfp.png` and `public/portrait.jpg` via `python3 scripts/render-icons.py`; rerun it when either changes. Keep photos as JPEGs sized for display (a few hundred KB at most), not multi-MB PNGs.
- `#root` is pre-filled with the CV as static HTML for no-JS agents; React replaces it on mount.
- `public/og-image.jpg` and `public/cv.pdf` need Chrome, so they're rendered locally and committed: run `pnpm assets` after changing `cv-data.jsx` (the build warns when they're stale, via `scripts/generated-assets.json`).
- `pnpm assets` also renders two PDF variants from the pdf-only block at the end of `cv-data.jsx` (kept out of the page's bundle): `public/cv-forward-deployed.pdf` (`emphasis.fde`) and the German `public/cv-de.pdf` (`translations.de`; with `draft: true` it goes to `drafts/`, undeployed). When an English text changes, change the German one too. Neither is linked from the site.
- Hosting is Netlify (static `dist/`).
- The footer's CO₂ figure is NOAA's latest Mauna Loa weekly mean, fetched at build time (`scripts/lib/co2.mjs`, injected as `__CO2__`); offline builds hide it, and `CO2_PPM=… pnpm dev` fakes one. It's only as fresh as the last deploy.
- Never publish the birth year anywhere (data, generated files, copy); the footer's "born at 334 ppm" is the only hint.
