// Single source of truth for CV content is root cv-data.jsx.
// This module loads that file's source via Vite's ?raw import and evaluates it
// in a sandbox, so the standalone CV.html page (classic script + window.CV)
// and the Vite app share ONE data file that can never drift.
//
// Why not `import { CV } from '../../cv-data.jsx'`? babel-standalone on the
// standalone page transpiles text/babel scripts as CommonJS: an `export {}`
// statement in the shared file becomes `exports.CV = CV`, which throws
// "exports is not defined" in classic script scope (verified in a real
// browser). Keeping cv-data.jsx free of module syntax and evaluating the raw
// text here is the only shape that works for BOTH consumers.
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

/** an older role, shown as one line */
export interface EarlierEntry {
  from: string;
  to: string;
  company: string;
  role: string;
  line: string;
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
}

export interface Flagship {
  project: string;
  href: string;
  docsHref?: string;
  /** link text for docsHref, instead of the bare URL */
  docsLabel?: string;
  /** my role, e.g. 'Senior Engineer' or 'side quest' */
  role: string;
  /** organisation the role is with, if not the project itself */
  org?: string;
  since?: string;
  /** my current employer: also heads the experience list in cv.json / PDF */
  job?: boolean;
  /** half-height panel: pitch + stack only */
  compact?: boolean;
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
  tagline: string;
  blurb: string;
  location: string;
  email: string;
  site: string;
  birthYear: number;
  codingSince: number;
  roles: string[];
  principles: string[];
  flagships: Flagship[];
  skills: SkillCategory[];
  history: HistoryEntry[];
  earlier: EarlierEntry[];
  education: QualEntry[];
  publications: QualEntry[];
  speaking: QualEntry[];
  contacts: ContactEntry[];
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
export const BIRTH_YEAR = CV.birthYear;
export const CODING_SINCE = CV.codingSince;