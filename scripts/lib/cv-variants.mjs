// Variants of the PDF, from `emphasis` and `translations` in cv-data.jsx: the
// same CV object with parts reordered or translated. A name that matches
// nothing throws, so a variant can't silently fall back to the default text.

/** Items matching `isFirst` to the front, the order otherwise kept. */
function toFront(items, isFirst, what) {
  const first = items.filter(isFirst);
  if (!first.length) throw new Error(`cv-variants: nothing matches ${what}`);
  return [...first, ...items.filter((x) => !isFirst(x))];
}

/** `emphasis` e.g. 'fde': its own dek, with some skills and points first. */
export function withEmphasis(cv, name) {
  const e = cv.emphasis?.[name];
  if (!e) throw new Error(`cv-variants: no emphasis "${name}"`);
  let { skills, flagships } = cv;
  for (const [title, items] of Object.entries(e.skillsFirst)) {
    skills = toFront(skills, (s) => s.title === title, `skills "${title}"`).map((s) =>
      s.title === title ? { ...s, items: items.reduceRight((all, i) => toFront(all, (x) => x === i, `skill "${i}"`), s.items) } : s,
    );
  }
  for (const [project, start] of Object.entries(e.pointsFirst)) {
    flagships = flagships.map((f) =>
      f.project === project ? { ...f, points: toFront(f.points, (p) => p.startsWith(start), `point "${start}"`) } : f,
    );
  }
  return { ...cv, dek: e.dek, skills, flagships };
}

// Lists a translation covers, and the field that names their entries.
const ENTRY_KEY = {
  flagships: 'project',
  skills: 'title',
  history: 'company',
  earlier: 'company',
  ventures: 'name',
  education: 'ttl',
  speaking: 'ttl',
};

/** One translated entry over the English one; lists must match in length. */
function translateEntry(entry, own, what) {
  for (const [field, value] of Object.entries(own)) {
    if (Array.isArray(value) && value.length !== entry[field].length) {
      throw new Error(`cv-variants: ${what} needs ${entry[field].length} ${field}, has ${value.length}`);
    }
  }
  return { ...entry, ...own };
}

/** `lang` e.g. 'de': translated fields replace the English ones. */
export function withTranslation(cv, lang) {
  const t = cv.translations?.[lang];
  if (!t) throw new Error(`cv-variants: no translation "${lang}"`);
  const { draft, ...fields } = t;
  for (const [list, key] of Object.entries(ENTRY_KEY)) {
    const names = cv[list].map((e) => e[key]);
    const unknown = Object.keys(t[list]).find((name) => !names.includes(name));
    if (unknown) throw new Error(`cv-variants: ${lang} ${list} "${unknown}" matches no entry`);
    fields[list] = cv[list].map((e) => {
      if (e.pdf === false) return e;
      if (!t[list][e[key]]) throw new Error(`cv-variants: ${lang} ${list} lacks "${e[key]}"`);
      return translateEntry(e, t[list][e[key]], `${lang} ${list} "${e[key]}"`);
    });
  }
  return { ...cv, ...fields, lang };
}

/** cv-data.jsx source without its pdf-only block, for the page's bundle. */
export function stripPdfOnly(source) {
  const stripped = source.replace(/^ *\/\/ ── pdf-only: start ──[\s\S]*?^ *\/\/ ── pdf-only: end ──.*\n/m, '');
  if (stripped === source) throw new Error('cv-variants: no pdf-only block in cv-data.jsx');
  return stripped;
}
