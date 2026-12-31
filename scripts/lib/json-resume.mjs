// The CV in JSON Resume format (https://jsonresume.org/schema), served as /cv.json.
import { absoluteUrl } from './load-cv.mjs';
import { stripMarkdownLinks } from './resources.mjs';

const SCHEMA = 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json';

// Contacts that are social profiles, with the network name JSON Resume tools expect.
const NETWORKS = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  bluesky: 'Bluesky',
  x: 'X',
  telegram: 'Telegram',
  signal: 'Signal',
  ens: 'ENS',
};

const DEGREE = /\b(master|bachelor|m\.eng|b\.sc|m\.sc)\b/i;
const AWARD = /\b(award|finalist|winner|prize)\b/i;

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** CV dates ("2026", "Dec 2026") -> ISO 8601 as JSON Resume expects ("2026", "2026-12"). */
function isoDate(date) {
  const m = date.trim().match(/^([a-z]{3})[a-z]*\.?\s+(\d{4})$/i);
  if (!m) return date.trim();
  const month = MONTHS.indexOf(m[1].toLowerCase()) + 1;
  if (!month) throw new Error(`json-resume: unknown month in "${date}"`);
  return `${m[2]}-${String(month).padStart(2, '0')}`;
}

/** "1998–2002" -> { startDate: "1998", endDate: "2002" }; "2002" -> { endDate: "2002" } */
function yearRange(yr) {
  const [start, end] = yr.split(/[–-]/).map((s) => s.trim());
  return end ? { startDate: start, endDate: end } : { endDate: start };
}

function work(h) {
  return {
    name: h.company,
    position: h.role,
    startDate: isoDate(h.from),
    ...(h.to === 'now' ? {} : { endDate: isoDate(h.to) }),
    highlights: h.points.map((p) => stripMarkdownLinks(p).replace(/\*\*/g, '')),
    keywords: h.tech,
  };
}

/** Search terms first, then the stack, without repeats. */
const flagshipKeywords = (f) => [...new Set([...(f.keywords ?? []), ...(f.stack ?? [])])];

const plain = (text) => stripMarkdownLinks(text).replace(/\*\*/g, '');

function currentJob(f) {
  return {
    name: f.org,
    position: f.role,
    url: f.href,
    startDate: f.since,
    summary: plain(f.pitch),
    highlights: (f.points ?? []).map(plain),
    keywords: flagshipKeywords(f),
  };
}

function earlierWork(e) {
  return {
    name: e.company,
    position: e.role,
    startDate: isoDate(e.from),
    endDate: isoDate(e.to),
    summary: plain(e.line),
    ...(e.points ? { highlights: e.points.map(plain) } : {}),
    keywords: e.keywords,
  };
}

function venture(v) {
  return {
    name: v.name,
    description: plain(v.pitch),
    highlights: [...v.shipped.map(plain), `Why it ended: ${v.ended}`],
    roles: [`${v.role}, team of ${v.team}`],
    ...(v.href ? { url: v.href } : {}),
    startDate: isoDate(v.from),
    endDate: isoDate(v.to),
    type: 'venture',
    keywords: v.keywords,
  };
}

function education(e) {
  // "Master of Engineering (M.Eng.), Mathematics & Computer Science"
  const [studyType, ...area] = e.ttl.split(', ');
  return { institution: e.where, studyType, area: area.join(', '), ...yearRange(e.yr) };
}

export function renderJsonResume(cv) {
  const resume = {
    $schema: SCHEMA,
    basics: {
      name: cv.name,
      label: cv.seo.shortTitle.split('—').pop().trim(),
      image: absoluteUrl(cv, '/portrait.jpg'),
      email: cv.email,
      url: cv.seo.url,
      summary: `${cv.tagline} ${cv.blurb}`,
      location: { city: 'Berlin', countryCode: 'DE' },
      profiles: [...cv.contacts, ...cv.keys.filter((c) => c.v && c.href)]
        .filter((c) => NETWORKS[c.k])
        .map((c) => ({ network: NETWORKS[c.k], username: c.v.replace(/^@/, ''), url: c.href })),
    },
    work: [...cv.flagships.filter((f) => f.job).map(currentJob), ...cv.history.map(work), ...cv.earlier.map(earlierWork)],
    education: cv.education.filter((e) => DEGREE.test(e.ttl)).map(education),
    awards: [...cv.education, ...cv.speaking]
      .filter((e) => AWARD.test(e.ttl))
      .map((e) => ({ title: e.ttl, date: e.yr, awarder: e.where })),
    publications: cv.publications.map((p) => ({
      name: p.ttl,
      publisher: p.where,
      releaseDate: p.yr,
      ...(p.href ? { url: p.href } : {}),
    })),
    skills: cv.skills.map((cat) => ({
      name: cat.title,
      keywords: cat.items,
    })),
    projects: [...cv.flagships.map((f) => ({
      name: f.project,
      description: plain(f.pitch),
      highlights: (f.points ?? []).map(plain),
      roles: [f.role],
      url: f.href,
      ...(f.since ? { startDate: f.since } : {}),
      ...(f.org ? { entity: f.org } : {}),
      keywords: flagshipKeywords(f),
    })), ...cv.ventures.map(venture)],
    interests: [
      { name: 'How I work', keywords: cv.principles },
      { name: 'Cares about', keywords: cv.values },
    ],
    meta: {
      canonical: absoluteUrl(cv, '/cv.json'),
      version: 'v1.0.0',
    },
  };
  return JSON.stringify(resume, null, 2) + '\n';
}
