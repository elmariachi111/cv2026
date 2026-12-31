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

/** `lang` e.g. 'de': translated fields replace the English ones. */
export function withTranslation(cv, lang) {
  const t = cv.translations?.[lang];
  if (!t) throw new Error(`cv-variants: no translation "${lang}"`);
  const { draft, flagships, ...fields } = t;
  return {
    ...cv,
    ...fields,
    lang,
    flagships: cv.flagships.map((f) => {
      if (f.pdf === false) return f;
      const own = flagships[f.project];
      if (own?.points.length !== f.points.length) {
        throw new Error(`cv-variants: ${lang} needs ${f.points.length} points for ${f.project}`);
      }
      return { ...f, ...own };
    }),
  };
}

/** cv-data.jsx source without its pdf-only block, for the page's bundle. */
export function stripPdfOnly(source) {
  const stripped = source.replace(/^ *\/\/ ── pdf-only: start ──[\s\S]*?^ *\/\/ ── pdf-only: end ──.*\n/m, '');
  if (stripped === source) throw new Error('cv-variants: no pdf-only block in cv-data.jsx');
  return stripped;
}
