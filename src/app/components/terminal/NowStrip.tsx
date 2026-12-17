import { CV } from '../../../data/cv';
import { ElgoraWordmark } from './ElgoraWordmark';
import { SecHead } from './SecHead';
import { LoopMark } from './loopfun/LoopMark';
import { LoopSpiral } from './loopfun/LoopSpiral';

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
        <SecHead
          marker="//"
          title="ls ~/current-work"
          hint="what I'm building right now"
        />
      {CV.flagships.map((f) => (
        <div
          className={`t-flagship${f.tone !== 'accent' ? ` is-${f.tone}` : ''}${f.illustration ? ' has-illustration' : ''}`}
          key={f.project}
        >
          {f.illustration === 'loop-spiral' && <LoopSpiral className="f-illustration" />}
          <div className="f-head">
            {f.label && (
              <span className="t-live">
                <span className="t-pulse" />
                {f.label}
              </span>
            )}
            {f.logo === 'elgora-wordmark' && <ElgoraWordmark className="f-wordmark" />}
            {f.mark && <img className="f-mark" src={f.mark} alt={`${f.project} mark`} />}
          </div>
          <h3 className="f-title">
            <a className="f-link" href={f.href} target="_blank" rel="noreferrer">
              {f.titleMark === 'loop-mark' && <LoopMark className="f-title-mark" />}
              {f.project}
            </a>
            {f.org && <span className="f-org"> — {f.org}</span>}
          </h3>
          {f.headline && <p className="f-headline">{f.headline}</p>}
          <p className="f-narrative">{f.narrative}</p>
          {(f.duties?.length || f.stack?.length) && (
            <div className={`f-cols${f.duties?.length && f.stack?.length ? '' : ' is-single'}`}>
              {f.duties?.length ? (
                <div>
                  <div className="f-label">// {f.dutiesLabel}</div>
                  <ul className="f-duties">
                    {f.duties.map((d) => (
                      <li key={d}>
                        <span className="pre">─</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {f.stack?.length ? (
                <div>
                  <div className="f-label">// {f.stackLabel}</div>
                  <div className="f-stack">
                    {f.stack.map((s) => (
                      <span className="f-chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}
          <div className="f-links">
            {[...new Set([f.href, f.docsHref].filter(Boolean) as string[])].map((url) => (
              <a className="f-docs" href={url} target="_blank" rel="noreferrer" key={url}>
                <span className="arrow">→</span>{' '}
                {url === f.docsHref && f.docsLabel ? f.docsLabel : url.replace(/^https:\/\//, '').replace(/\/$/, '')}
              </a>
            ))}
          </div>
        </div>
      ))}
      </section>
    </>
  );
}
