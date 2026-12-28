import { CV, type EarlierEntry, type HistoryEntry, type Venture } from '../../../data/cv';
import { SecHead } from './SecHead';
import { RichText } from './RichText';

const period = (from: string, to: string) => (from === to ? from : `${from} → ${to}`);

const venturesBeside = (company: string) => CV.ventures.filter((v) => v.beside === company);

const VenturesIntro = () => <p className="t-lane-intro">{CV.venturesIntro}</p>;

function VentureCard({ v }: { v: Venture }) {
  return (
    <article className="t-venture">
      <div className="t-venture-yr">{period(v.from, v.to)}</div>
      <h3 className="t-venture-name">
        {v.href ? <a href={v.href} target="_blank" rel="noreferrer">{v.name}</a> : v.name}
      </h3>
      <div className="t-venture-role">{v.role} · team of {v.team}</div>
      <p>{v.pitch}</p>
      <ul className="t-points">
        {v.shipped.map((s) => (
          <li key={s}><RichText text={s} /></li>
        ))}
      </ul>
      <p className="t-venture-end"><span>ended:</span> {v.ended}</p>
    </article>
  );
}

function HistoryRow({ h, current, first }: { h: HistoryEntry; current: boolean; first: boolean }) {
  const ventures = venturesBeside(h.company);
  return (
    <div className="t-history-row">
      <div className="t-when">
        <span className="yr">{period(h.from, h.to)}</span>
        {current ? <span className="badge">CURRENT</span> : <span className="dur">{h.dur}</span>}
      </div>

      <div className="t-history-body">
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

      {(first || ventures.length > 0) && (
        <div className={`t-lane${ventures.length ? '' : ' is-intro'}`}>
          {first && <div className="t-wide-only"><VenturesIntro /></div>}
          {/* narrow screens have no track headers: introduce the lane here */}
          {ventures[0] === CV.ventures[0] && (
            <div className="t-narrow-only">
              <div className="t-track-name">ventures</div>
              <VenturesIntro />
            </div>
          )}
          {ventures.map((v) => <VentureCard key={v.name} v={v} />)}
        </div>
      )}
    </div>
  );
}

// The older roles with their ventures. The markup is in date order (that's
// what phones show); on wide screens a venture moves into the lane, starting
// at the row it sits beside and running down to the next venture.
function EarlierList({ entries }: { entries: EarlierEntry[] }) {
  const starts = entries.flatMap((e, i) => (venturesBeside(e.company).length ? [i + 1] : []));
  return (
    <ul>
      {entries.map((e, i) => {
        const row = i + 1;
        const job = (
          <li key={e.company} className="t-earlier-job" style={{ gridRow: row }}>
            <span className="t-earlier-yr">{period(e.from, e.to)}</span>
            <span>
              <span className="t-earlier-co">{e.company}</span>
              <span className="t-earlier-role"> · {e.role}</span>
              <span className="t-earlier-line"><RichText text={e.line} /></span>
              {e.points && (
                <ul className="t-points">
                  {e.points.map((p) => (
                    <li key={p}><RichText text={p} /></li>
                  ))}
                </ul>
              )}
            </span>
          </li>
        );
        const ventures = venturesBeside(e.company);
        if (!ventures.length) return job;
        const end = starts.find((s) => s > row) ?? entries.length + 1;
        const lane = (
          <li key={`${e.company}-ventures`} className="t-lane" style={{ gridRow: `${row} / ${end}` }}>
            {ventures.map((v) => <VentureCard key={v.name} v={v} />)}
          </li>
        );
        // started after that job ended: newer, so it comes first
        return Number(ventures[0].from) > Number(e.to) ? [lane, job] : [job, lane];
      })}
    </ul>
  );
}

export function HistorySection() {
  return (
    <section className="t-section">
      <SecHead num="01" marker="#" title="tail history.log" hint="newest first" />
      <div className="t-history">
        {/* two tracks running side by side; see .t-history in terminal.css */}
        <div className="t-tracks">
          <div className="t-track"><span className="t-track-name">main</span> jobs and companies</div>
          <div className="t-track is-lane"><span className="t-track-name">ventures</span> in parallel</div>
        </div>
        {CV.history.map((h, i) => (
          <HistoryRow key={`${h.company}-${h.from}`} h={h} current={h.to === 'now' && i === 0} first={i === 0} />
        ))}
        <div className="t-earlier">
          <div className="t-earlier-head">// earlier</div>
          <EarlierList entries={CV.earlier} />
        </div>
      </div>
    </section>
  );
}
