// Single source of truth for CV content is root cv-data.jsx, a plain script
// that assigns window.CV. This module loads its source via Vite's ?raw import
// and evaluates it in a sandbox; scripts/lib/load-cv.mjs does the same in Node
// for the build-time generators (llms.txt, cv.json, cv.pdf, …).
import raw from '../../cv-data.jsx?raw';

/** a keyword line, e.g. infrastructure: Terraform, Packer, … */
export interface SkillCategory {
  title: string;
  items: string[];
}

export interface HistoryEntry {
  from: string;
  to: string;
  dur: string;
  logo: string;
  logoImage?: string;
  company: string;
  role: string;
  /** what I did; **bold** marks the keyword, [text](url) links */
  points: string[];
  tech: string[];
  /** alt text / caption for the photo */
  label?: string;
  image?: string;
  imagePosition?: string;
}

/** an older role: one line, plus bullets for the big ones */
export interface EarlierEntry {
  from: string;
  to: string;
  company: string;
  role: string;
  line: string;
  /** optional bullets under the line */
  points?: string[];
}

/** something I co-founded: a card in the lane beside the timeline */
export interface Venture {
  from: string;
  to: string;
  name: string;
  href?: string;
  role: string;
  /** number of founders, me included */
  team: number;
  /** company of the history / earlier entry it sits next to */
  beside: string;
  pitch: string;
  /** what got built and who cared; **bold** marks the keyword */
  shipped: string[];
  /** why it ended, in one line */
  ended: string;
}

export interface QualEntry {
  yr: string;
  ttl: string;
  where: string;
  href?: string;
}

export interface ContactEntry {
  k: string;
  v: string;
  href: string;
  /** highlighted, listed first */
  primary?: boolean;
}

export interface Flagship {
  project: string;
  /** panels: square logo, light on dark. side quests: single-colour SVG mark */
  logo?: string;
  href: string;
  docsHref?: string;
  /** link text for docsHref, instead of the bare URL */
  docsLabel?: string;
  /** my role, e.g. 'Senior Engineer' or 'side quest' */
  role: string;
  /** more footer links after href / docsHref, e.g. { label: 'cli', href } */
  links?: { label: string; href: string }[];
  /** venture of another listed project: shown as a path prefix (molecule.xyz/elgora.ai) */
  parent?: { name: string; href: string };
  /** organisation the role is with, if not the project itself */
  org?: string;
  since?: string;
  /** my current employer: also heads the experience list in cv.json / PDF */
  job?: boolean;
  /** false: shown on the site, left out of the PDF */
  pdf?: boolean;
  /** side quest: a line in the muted strip under the panels */
  side?: boolean;
  /** what the project is; **bold** marks a keyword */
  pitch: string;
  /** what I do there; **bold** marks the keyword */
  points?: string[];
  stackLabel?: string;
  stack?: string[];
}

export interface SeoMeta {
  url: string;
  title: string;
  shortTitle: string;
  description: string;
  socialDescription: string;
  ogImage: string;
  ogImageAlt: string;
  twitter: string;
}

export interface CVData {
  seo: SeoMeta;
  name: string;
  handle: string;
  /** job title under the name (hero, PDF header) */
  title: string;
  tagline: string;
  blurb: string;
  location: string;
  email: string;
  site: string;
  codingSince: number;
  /** how I work: the inverted bar under the hero */
  principles: string[];
  /** hero subheadline; **bold** marks the highlight */
  dek: string;
  /** what I care about beyond work: the ID card's "cares" row */
  values: string[];
  flagships: Flagship[];
  skills: SkillCategory[];
  history: HistoryEntry[];
  earlier: EarlierEntry[];
  /** heads the ventures lane, set as a code comment (plain text) */
  venturesIntro: string;
  ventures: Venture[];
  education: QualEntry[];
  publications: QualEntry[];
  speaking: QualEntry[];
  contacts: ContactEntry[];
  /** public key material under the ID card; empty v = placeholder (dev only) */
  keys: KeyEntry[];
}

export interface KeyEntry {
  /** 'ens' | 'eth' | 'ssh' | … */
  k: string;
  v: string;
  href?: string;
  /** pgp: key algorithm and full fingerprint, shown instead of the key */
  algo?: string;
  fingerprint?: string;
}

// Evaluate the classic script's source once. It ends with `window.CV = CV`,
// so we provide a `window` shim and read the assigned object back.
function loadCV(): CVData {
  const sandboxWindow: { CV?: CVData } = {};
  // eslint-disable-next-line no-new-func
  new Function('window', 'module', raw)(sandboxWindow, undefined);
  const cv = sandboxWindow.CV;
  if (!cv) throw new Error('cv-data.jsx did not set window.CV');
  return cv;
}

export const CV: CVData = loadCV();
export const CODING_SINCE = CV.codingSince;