import { CV, type Flagship } from '../../../data/cv';
import { SecHead } from './SecHead';
import { RichText } from './RichText';

const bareUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function WorkEntry({ f }: { f: Flagship }) {
  const links = [...new Set([f.href, f.docsHref].filter(Boolean) as string[])];
  return (
    <article className={`t-flagship${f.compact ? ' is-compact' : ''}`}>
      <header className="f-head">
        <h3 className="f-title">
          {f.parent && (
            <a className="f-parent" href={f.parent.href} target="_blank" rel="noreferrer">
              {f.parent.name}/
            </a>
          )}
          <a href={f.href} target="_blank" rel="noreferrer">{f.project}</a>
        </h3>
        <span className="f-role">
          {f.role}
          {f.org && !f.parent && <> @ {f.org}</>}
          {f.since && <span className="f-since"> · {f.since} → now</span>}
        </span>
      </header>
      <p className="f-pitch"><RichText text={f.pitch} /></p>
      {f.points?.length ? (
        <ul className="f-points">
          {f.points.map((p) => (
            <li key={p}><RichText text={p} /></li>
          ))}
        </ul>
      ) : null}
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
        <div className="t-now-grid">
          {CV.flagships.map((f) => (
            <WorkEntry f={f} key={f.project} />
          ))}
        </div>
      </section>
    </>
  );
}
