import { CV, type HistoryEntry } from '../../../data/cv';
import { SecHead } from './SecHead';
import { RichText } from './RichText';

const period = (from: string, to: string) => (from === to ? from : `${from} → ${to}`);

function HistoryRow({ h, current }: { h: HistoryEntry; current: boolean }) {
  return (
    <div className="t-history-row">
      <div className="t-when">
        <span className="yr">{period(h.from, h.to)}</span>
        {current ? <span className="badge">CURRENT</span> : <span className="dur">{h.dur}</span>}
      </div>

      <div>
        <div className="t-company">
          <div className="t-logo">
            {h.logoImage ? <img src={h.logoImage} alt={h.company} className="t-logo-img-co" /> : h.logo}
          </div>
          <div>
            <div className="t-co-name">{h.company}</div>
            <div className="t-co-role">{h.role}</div>
          </div>
        </div>
        <ul className="t-points">
          {h.points.map((p) => (
            <li key={p}><RichText text={p} /></li>
          ))}
        </ul>
        <div className="t-tech">
          {h.tech.map((t) => (
            <span key={t} className="t-tech-tag">{t}</span>
          ))}
        </div>
      </div>

      {h.image && (
        <div className="t-screen">
          <div className="t-scr-bar">
            <span className="t-scr-d" />
            <span className="t-scr-d" />
            <span className="t-scr-d" />
            <span style={{ marginLeft: 6 }}>{h.company.toLowerCase().replace(/[^a-z0-9.]+/g, '-')}.jpg</span>
          </div>
          <div className="t-scr-body">
            <img
              src={h.image}
              alt={h.label ?? h.company}
              className="t-scr-img"
              style={h.imagePosition ? { objectPosition: h.imagePosition } : undefined}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function HistorySection() {
  return (
    <section className="t-section">
      <SecHead num="01" marker="#" title="tail history.log" hint="newest first" />
      <div className="t-history">
        {CV.history.map((h, i) => (
          <HistoryRow key={`${h.company}-${h.from}`} h={h} current={h.to === 'now' && i === 0} />
        ))}
        <div className="t-earlier">
          <div className="t-earlier-head">// earlier</div>
          <ul>
            {CV.earlier.map((e) => (
              <li key={e.company}>
                <span className="t-earlier-yr">{period(e.from, e.to)}</span>
                <span>
                  <span className="t-earlier-co">{e.company}</span>
                  <span className="t-earlier-role"> · {e.role}</span>
                  <span className="t-earlier-line"><RichText text={e.line} /></span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
