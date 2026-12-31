// Renders the CV as agent-readable markdown, following https://llmstxt.org:
//   /llms.txt       short index: who, what, where to read more
//   /llms-full.txt  the complete CV as one markdown document
import { absoluteUrl } from './load-cv.mjs';
import { CONTACT_FILES, CV_FORMATS } from './resources.mjs';

const LLMS_FULL_PATH = '/llms-full.txt';
const PROFILE_NAMES = { linkedin: 'LinkedIn', x: 'X', github: 'GitHub' };

const join = (lines) => lines.filter((l) => l !== null && l !== undefined).join('\n') + '\n';
const link = (text, href) => (href ? `[${text}](${href})` : text);
// [elgora.ai](https://elgora.ai): readable text, full URL as target
const urlLink = (href) => link(href.replace(/^https?:\/\//, '').replace(/\/$/, ''), href);

// heading or label, translated if the CV variant has one (see cv-variants.mjs)
const label = (cv, text) => cv.labels?.[text] ?? text;

function qualLine(e) {
  return `- ${e.yr}: ${link(e.ttl, e.href)} (${e.where})`;
}

// "Senior Engineer at Molecule, since 2026"
function flagshipRole(f) {
  return [f.org ? `${f.role} at ${f.org}` : capitalize(f.role), f.since ? `since ${f.since}` : null]
    .filter(Boolean)
    .join(', ');
}

// "Senior Engineer @ Molecule · 2026 – now · molecule.xyz · docs"; a venture's
// org is already in its heading (molecule.xyz/elgora.ai)
function flagshipMeta(cv, f, print) {
  const role = f.org && !f.parent ? `${f.role} @ ${f.org}` : capitalize(f.role);
  const links = [urlLink(f.href)];
  // full URLs, so they still read on paper
  if (f.docsHref && f.docsHref !== f.href) links.push(urlLink(f.docsHref));
  if (!print) links.push(...(f.links ?? []).map((l) => link(l.label, l.href)));
  return [role, f.since ? `${f.since} – ${label(cv, 'now')}` : null, ...links].filter(Boolean).join(' · ');
}

function flagshipSection(cv, f, print) {
  return [
    `### ${f.parent ? `${f.parent.name}/` : ''}${f.project}`,
    '',
    flagshipMeta(cv, f, print),
    '',
    f.pitch,
    '',
    ...(f.points ?? []).map((p) => `- ${p}`),
    f.stack?.length ? `\n${capitalize(f.stackLabel ?? 'stack')}: ${f.stack.join(', ')}` : null,
    '',
  ];
}

function historySection(h) {
  const period = h.from === h.to ? h.from : `${h.from} – ${h.to}`;
  return [
    `### ${h.role} · ${h.company}`,
    '',
    `${period} (${h.dur})`,
    '',
    ...h.points.map((p) => `- ${p}`),
    '',
    `Tech: ${h.tech.join(', ')}`,
    '',
  ];
}

function earlierLine(e) {
  return `- ${e.from} – ${e.to}: **${e.role}, ${e.company}.** ${[e.line, ...(e.points ?? []).map((p) => `${p}.`)].join(' ')}`;
}

function ventureSection(cv, v) {
  const period = v.from === v.to ? v.from : `${v.from} – ${v.to}`;
  return [
    `### ${v.name}`,
    '',
    [`${v.role}, ${label(cv, 'team of')} ${v.team}`, period, v.href ? urlLink(v.href) : null].filter(Boolean).join(' · '),
    '',
    v.pitch,
    '',
    ...v.shipped.map((p) => `- ${p}`),
    `- ${label(cv, 'Why it ended')}: ${v.ended}`,
    '',
  ];
}

function skillLine(cat) {
  return `- **${capitalize(cat.title)}:** ${cat.items.join(', ')}`;
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function intro(cv) {
  return [
    `# ${cv.name}`,
    '',
    `> ${cv.tagline} Open to: ${cv.openTo}. ${cv.blurb}`,
    '',
  ];
}

function facts(cv) {
  return [
    `- Location: ${cv.location}`,
    `- Writing code since: ${cv.codingSince}`,
    `- Website: ${urlLink(cv.seo.url)}`,
    `- Email: ${cv.email}`,
    `- Follow: ${cv.contacts.filter((c) => c.primary).map((c) => link(`${PROFILE_NAMES[c.k] ?? capitalize(c.k)} ${c.v}`, c.href)).join(' · ')}`,
    `- How I work: ${cv.principles.join('; ')}`,
    `- Cares about: ${cv.values.join('; ')}`,
  ];
}

// Header of the full CV (cv.md, llms-full.txt, PDF): mirrors the page's hero
function fullHeader(cv) {
  const primary = cv.contacts.filter((c) => c.primary);
  return [
    `# ${cv.name}`,
    '',
    `${cv.title} · ${cv.location}`,
    '',
    `> ${cv.dek}`,
    '',
    [
      urlLink(cv.seo.url),
      link(cv.email, `mailto:${cv.email}`),
      ...primary.map((c) => link(`${PROFILE_NAMES[c.k] ?? capitalize(c.k)} ${c.v}`, c.href)),
    ].join(' · '),
    '',
    cv.blurb,
    '',
    `**${label(cv, 'Open to')}:** ${cv.openTo}`,
    '',
    `**${label(cv, 'How I work')}:** ${cv.principles.join(' · ')}`,
    '',
    `**${label(cv, 'Cares about')}:** ${cv.values.join(' · ')}`,
    '',
  ];
}

// contacts not already in the header
function otherContacts(cv) {
  return [
    ...cv.contacts.filter((c) => !c.primary && c.k !== 'email').map((c) => `- ${c.k}: ${link(c.v, c.href)}`),
    ...publicAddresses(cv).map(([k, v, href]) => `- ${k}: ${link(v, href)}`),
  ];
}

/** ENS name, Ethereum address and PGP fingerprint from cv.keys (the ssh key stays on the page). */
function publicAddresses(cv) {
  const ens = cv.keys.find((x) => x.k === 'ens');
  const eth = cv.keys.find((x) => x.k === 'eth' && x.v);
  const pgp = cv.keys.find((x) => x.k === 'pgp' && x.v);
  return [
    ens && ['ens', ens.v, ens.href],
    eth && ['ethereum', eth.v, `https://etherscan.io/address/${eth.v}`],
    pgp && ['pgp', pgp.fingerprint, absoluteUrl(cv, '/.well-known/keys/pgp.asc')],
  ].filter(Boolean);
}

/** Short llms.txt index. */
export function renderLlmsTxt(cv) {
  const full = absoluteUrl(cv, LLMS_FULL_PATH);
  return join([
    ...intro(cv),
    `${cv.seo.socialDescription}`,
    '',
    `This is ${cv.name}'s personal CV site. The complete CV, as one markdown file, is at ${full}.`,
    '',
    ...facts(cv),
    '',
    '## CV',
    '',
    `- ${link('Website', cv.seo.url)}: the interactive, terminal-style version of the CV`,
    ...CV_FORMATS.filter((f) => f.path !== '/llms.txt').map(
      (f) => `- ${link(f.path.slice(1), absoluteUrl(cv, f.path))}: ${f.title}`,
    ),
    ...CONTACT_FILES.map((f) => `- ${link(f.path.slice(1), absoluteUrl(cv, f.path))}: ${f.title}`),
    '',
    '## Current work',
    '',
    ...cv.flagships.map((f) => `- ${link(f.project, f.href)} (${flagshipRole(f)}): ${f.pitch}`),
    '',
    '## Ventures',
    '',
    cv.venturesIntro,
    '',
    ...cv.ventures.map((v) => `- ${link(v.name, v.href)} (${v.role}, team of ${v.team}, ${v.from}): ${v.pitch}`),
    '',
    '## Contact',
    '',
    ...cv.contacts.map((c) => `- ${link(`${c.k}: ${c.v}`, c.href)}`),
    ...publicAddresses(cv).map(([k, v, href]) => `- ${link(`${k}: ${v}`, href)}`),
    '',
    '## Optional',
    '',
    ...cv.publications.filter((p) => p.href).map((p) => `- ${link(p.ttl, p.href)}: ${p.where}, ${p.yr}`),
  ]);
}

/**
 * Complete CV as a single markdown document (llms-full.txt, cv.md).
 * `print: true` is the PDF variant: flagships with `pdf: false` are left out.
 */
export function renderLlmsFullTxt(cv, { print = false } = {}) {
  const flagships = print ? cv.flagships.filter((f) => f.pdf !== false) : cv.flagships;
  return join([
    ...fullHeader(cv),
    `## ${label(cv, 'Current work')}`,
    '',
    ...flagships.flatMap((f) => flagshipSection(cv, f, print)),
    `## ${label(cv, 'Skills')}`,
    '',
    ...cv.skills.map(skillLine),
    '',
    `## ${label(cv, 'Experience')}`,
    '',
    ...cv.history.flatMap(historySection),
    `### ${label(cv, 'Earlier')}`,
    '',
    ...cv.earlier.map(earlierLine),
    '',
    `## ${label(cv, 'Ventures')}`,
    '',
    cv.venturesIntro,
    '',
    ...cv.ventures.flatMap((v) => ventureSection(cv, v)),
    `## ${label(cv, 'Education & speaking')}`,
    '',
    ...[...cv.education, ...cv.speaking].map(qualLine),
    '',
    `## ${label(cv, 'Publications')}`,
    '',
    ...cv.publications.filter((p) => !p.minor).map(qualLine),
    '',
    `## ${label(cv, 'Elsewhere')}`,
    '',
    ...otherContacts(cv),
  ]);
}
