import { CV, type Flagship } from '../../../data/cv';
import { SecHead } from './SecHead';

/** "**word** rest" → <strong>word</strong> rest */
function withBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

const bareUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function WorkEntry({ f }: { f: Flagship }) {
  const links = [...new Set([f.href, f.docsHref].filter(Boolean) as string[])];
  return (
    <article className="t-flagship">
      <header className="f-head">
        <h3 className="f-title">
          <a href={f.href} target="_blank" rel="noreferrer">{f.project}</a>
        </h3>
        <span className="f-role">
          {f.role}
          {f.org && <> @ {f.org}</>}
          {f.since && <span className="f-since"> · {f.since} → now</span>}
        </span>
      </header>
      <p className="f-pitch">{f.pitch}</p>
      <ul className="f-points">
        {f.points.map((p) => (
          <li key={p}>{withBold(p)}</li>
        ))}
      </ul>
      <footer className="f-foot">
        {f.stack?.length ? (
          <span className="f-stack">
            <span className="f-label">{f.stackLabel ?? 'stack'}:</span> {f.stack.join(' · ')}
          </span>
        ) : null}
        <span className="f-links">
          {links.map((url) => (
            <a href={url} target="_blank" rel="noreferrer" key={url}>
              → {url === f.docsHref && f.docsLabel ? f.docsLabel : bareUrl(url)}
            </a>
          ))}
        </span>
      </footer>
    </article>
  );
}

export function NowStrip() {
  return (
    <>
      <div className="t-values-strip">
        <span className="lbl">// operating principles</span>
        {CV.principles.map((txt, i) => (
          <span key={txt} style={{ display: 'contents' }}>
            <span className="val">{txt}</span>
            {i < CV.principles.length - 1 && <span className="sep">·</span>}
          </span>
        ))}
      </div>
      <section className="t-section t-now">
        <SecHead marker="//" title="ls ~/current-work" hint="what I'm building right now" />
        {CV.flagships.map((f) => (
          <WorkEntry f={f} key={f.project} />
        ))}
      </section>
    </>
  );
}
