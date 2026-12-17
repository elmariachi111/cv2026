// Renders the CV as agent-readable markdown, following https://llmstxt.org:
//   /llms.txt       short index: who, what, where to read more
//   /llms-full.txt  the complete CV as one markdown document
import { absoluteUrl } from './load-cv.mjs';
import { CV_FORMATS } from './resources.mjs';

const LLMS_FULL_PATH = '/llms-full.txt';
const PROFILE_NAMES = { linkedin: 'LinkedIn', x: 'X', github: 'GitHub' };

const join = (lines) => lines.filter((l) => l !== null && l !== undefined).join('\n') + '\n';
const link = (text, href) => (href ? `[${text}](${href})` : text);
// [elgora.ai](https://elgora.ai): readable text, full URL as target
const urlLink = (href) => link(href.replace(/^https?:\/\//, '').replace(/\/$/, ''), href);

function qualLine(e) {
  return `- ${e.yr}: ${link(e.ttl, e.href)} (${e.where})`;
}

// "Senior Engineer at Molecule, since 2026"
function flagshipRole(f) {
  return [f.org ? `${f.role} at ${f.org}` : capitalize(f.role), f.since ? `since ${f.since}` : null]
    .filter(Boolean)
    .join(', ');
}

function flagshipSection(f) {
  const links = [`Website: ${urlLink(f.href)}`];
  if (f.docsHref && f.docsHref !== f.href) links.push(`${/github\.com/.test(f.docsHref) ? 'Code' : 'Docs'}: ${urlLink(f.docsHref)}`);
  return [
    `### ${f.project}`,
    '',
    `${flagshipRole(f)} · ${links.join(' · ')}`,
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

// the current employer, which lives in the current-work section
function currentJobSection(f, cv) {
  const projects = cv.flagships.filter((p) => p.org === f.org).map((p) => p.project).join(', ');
  return [`### ${f.role} · ${f.org}`, '', `${f.since} – now`, '', `- See current work: ${projects}`, ''];
}

function earlierLine(e) {
  return `- ${e.from} – ${e.to}: **${e.role}, ${e.company}.** ${e.line}`;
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
    `> ${cv.tagline} ${cv.blurb}`,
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
    `- Roles: ${cv.roles.join(' · ')}`,
    `- How I work: ${cv.principles.join('; ')}`,
    `- Cares about: ${cv.values.join('; ')}`,
  ];
}

/** ENS name and Ethereum address from cv.keys (the ssh key stays on the page). */
function publicAddresses(cv) {
  const ens = cv.keys.find((x) => x.k === 'ens');
  const eth = cv.keys.find((x) => x.k === 'eth' && x.v);
  return [
    ens && ['ens', ens.v, ens.href],
    eth && ['ethereum', eth.v, `https://etherscan.io/address/${eth.v}`],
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
    '',
    '## Current work',
    '',
    ...cv.flagships.map((f) => `- ${link(f.project, f.href)} (${flagshipRole(f)}): ${f.pitch}`),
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

/** Complete CV as a single markdown document (llms-full.txt). */
export function renderLlmsFullTxt(cv) {
  return join([
    ...intro(cv),
    ...facts(cv),
    '',
    '## Current work',
    '',
    ...cv.flagships.flatMap(flagshipSection),
    '## Skills',
    '',
    ...cv.skills.map(skillLine),
    '',
    '## Experience',
    '',
    ...cv.flagships.filter((f) => f.job).flatMap((f) => currentJobSection(f, cv)),
    ...cv.history.flatMap(historySection),
    '### Earlier',
    '',
    ...cv.earlier.map(earlierLine),
    '',
    '## Education & speaking',
    '',
    ...[...cv.education, ...cv.speaking].map(qualLine),
    '',
    '## Publications',
    '',
    ...cv.publications.map(qualLine),
    '',
    '## Contact',
    '',
    ...cv.contacts.map((c) => `- ${c.k}: ${link(c.v, c.href)}`),
    ...publicAddresses(cv).map(([k, v, href]) => `- ${k}: ${link(v, href)}`),
  ]);
}
