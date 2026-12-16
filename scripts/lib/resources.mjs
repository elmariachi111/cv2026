// The machine-readable versions of the CV, in one place: llms.txt, <head>
// links, the 404 page and the Netlify headers/redirects are all built from it.

/** Every format the CV is published in. `rendered` ones are built from cv-data.jsx on build. */
export const CV_FORMATS = [
  { path: '/llms.txt', type: 'text/plain', title: 'llms.txt: short index for LLMs and agents' },
  { path: '/llms-full.txt', type: 'text/plain', title: 'Full CV as markdown (llms-full.txt)' },
  { path: '/cv.md', type: 'text/markdown', title: 'Full CV as markdown' },
  { path: '/cv.txt', type: 'text/plain', title: 'Full CV as plain text' },
  { path: '/cv.json', type: 'application/json', title: 'CV in JSON Resume format (jsonresume.org)' },
  // rendered locally with Chrome (pnpm assets) and committed to public/
  { path: '/cv.pdf', type: 'application/pdf', title: 'CV as PDF' },
];

/** Common guesses, redirected to the real files. */
export const ALIASES = {
  '/llm.txt': '/llms.txt',
  '/llm-full.txt': '/llms-full.txt',
  '/.well-known/llms.txt': '/llms.txt',
  '/index.md': '/cv.md',
  '/resume.md': '/cv.md',
  '/resume.txt': '/cv.txt',
  '/resume.json': '/cv.json',
  '/resume.pdf': '/cv.pdf',
  '/cv': '/cv.pdf',
  '/resume': '/cv.pdf',
};

/** Remove markdown link syntax: "[Nillion](https://…)" -> "Nillion". */
export function stripMarkdownLinks(text) {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');
}
