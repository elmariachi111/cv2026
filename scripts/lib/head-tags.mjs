// <head> metadata derived from CV.seo + CV content: title, description,
// canonical, Open Graph, Twitter card, llms.txt links and schema.org JSON-LD.
import { absoluteUrl } from './load-cv.mjs';
import { escapeHtml } from './markdown-to-html.mjs';
import { CV_FORMATS } from './resources.mjs';

// Contacts that are public profiles of the same person (schema.org sameAs).
const PROFILE_KEYS = new Set(['linkedin', 'x', 'github', 'bluesky']);

// actual pixel size of the rendered image (1.91:1, rendered at 2x)
export const OG_IMAGE_SIZE = { width: 2400, height: 1260 };

/** Vite HtmlTagDescriptor[] for transformIndexHtml. */
export function headTags(cv) {
  const { seo } = cv;
  const image = absoluteUrl(cv, seo.ogImage);
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });
  const prop = (property, content) => meta({ property, content });
  const name = (n, content) => meta({ name: n, content });

  return [
    { tag: 'title', children: escapeHtml(seo.title), injectTo: 'head' },
    name('description', seo.description),
    name('author', cv.name),
    { tag: 'link', attrs: { rel: 'canonical', href: seo.url }, injectTo: 'head' },
    // rendered from src-assets/pfp.png by scripts/render-icons.py
    { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '48x48' }, injectTo: 'head' },
    { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: '/icon-192.png', sizes: '192x192' }, injectTo: 'head' },
    { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }, injectTo: 'head' },

    // machine-readable versions of this page (llms.txt, markdown, JSON Resume, PDF)
    ...CV_FORMATS.map((f) => ({
      tag: 'link',
      attrs: { rel: 'alternate', type: f.type, title: f.title, href: f.path },
      injectTo: 'head',
    })),
    { tag: 'link', attrs: { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' }, injectTo: 'head' },

    prop('og:type', 'profile'),
    prop('og:url', seo.url),
    prop('og:site_name', cv.name),
    prop('og:locale', 'en_US'),
    prop('og:title', seo.shortTitle),
    prop('og:description', seo.socialDescription),
    prop('og:image', image),
    prop('og:image:type', 'image/jpeg'),
    prop('og:image:width', String(OG_IMAGE_SIZE.width)),
    prop('og:image:height', String(OG_IMAGE_SIZE.height)),
    prop('og:image:alt', seo.ogImageAlt),
    prop('profile:first_name', cv.name.split(' ')[0]),
    prop('profile:last_name', cv.name.split(' ').slice(1).join(' ')),
    prop('profile:username', cv.handle),

    name('twitter:card', 'summary_large_image'),
    name('twitter:creator', seo.twitter),
    name('twitter:title', seo.shortTitle),
    name('twitter:description', seo.socialDescription),
    name('twitter:image', image),
    name('twitter:image:alt', seo.ogImageAlt),

    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      // "<" escaped so the JSON can never close the script tag early
      children: JSON.stringify(jsonLd(cv)).replace(/</g, '\\u003c'),
      injectTo: 'head',
    },
  ];
}

/** schema.org ProfilePage describing the Person behind the CV. */
export function jsonLd(cv) {
  const employer = cv.flagships.find((f) => f.job)?.org ?? cv.history[0].company;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: cv.seo.url,
    name: cv.seo.title,
    description: cv.seo.description,
    mainEntity: {
      '@type': 'Person',
      name: cv.name,
      alternateName: cv.handle,
      jobTitle: cv.seo.shortTitle.split('—').pop().trim(),
      description: `${cv.tagline} ${cv.blurb}`,
      url: cv.seo.url,
      image: absoluteUrl(cv, '/portrait.jpg'),
      email: `mailto:${cv.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Berlin', addressCountry: 'DE' },
      worksFor: { '@type': 'Organization', name: employer },
      alumniOf: cv.education
        .filter((e) => /\b(master|bachelor|m\.eng|b\.sc|m\.sc)\b/i.test(e.ttl))
        .map((e) => ({ '@type': 'CollegeOrUniversity', name: e.where })),
      knowsAbout: cv.skills.flatMap((c) => c.items),
      sameAs: cv.contacts.filter((c) => PROFILE_KEYS.has(c.k)).map((c) => c.href),
    },
  };
}
