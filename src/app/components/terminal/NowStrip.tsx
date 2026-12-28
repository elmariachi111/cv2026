import { CV, type Flagship } from '../../../data/cv';
import { SecHead } from './SecHead';
import { RichText } from './RichText';

const bareUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function WorkEntry({ f }: { f: Flagship }) {
  const links = [...new Set([f.href, f.docsHref].filter(Boolean) as string[])];
  return (
    <article className="t-flagship">
      <header className={`f-head${f.logo ? ' has-logo' : ''}`}>
        {f.logo && (
          <div className="t-logo"><img className="t-logo-img-co" src={f.logo} alt="" /></div>
        )}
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
          {f.links?.map((l) => (
            <a href={l.href} target="_blank" rel="noreferrer" key={l.href}>
              → {l.label}
            </a>
          ))}
        </span>
      </footer>
    </article>
  );
}

function SideQuest({ f }: { f: Flagship }) {
  return (
    <article className="t-side">
      <h3 className="t-side-name">
        {f.logo && <img src={f.logo} alt="" />}
        <a href={f.href} target="_blank" rel="noreferrer">{f.project}</a>
      </h3>
      <p><RichText text={f.pitch} /></p>
      {f.stack?.length ? <p>{f.stack.join(' · ')}</p> : null}
    </article>
  );
}

export function NowStrip() {
  return (
    <section className="t-section t-now">
        <SecHead marker="//" title="ls ~/current-work" hint="what I'm building right now" />
        <div className="t-now-grid">
          {CV.flagships.filter((f) => !f.side).map((f) => (
            <WorkEntry f={f} key={f.project} />
          ))}
        </div>
        <div className="t-sides">
          <div className="t-sides-head"><span className="t-track-name">side quests</span> in parallel</div>
          {CV.flagships.filter((f) => f.side).map((f) => (
            <SideQuest f={f} key={f.project} />
          ))}
        </div>
    </section>
  );
}
