import { CV, type QualEntry } from '../../../data/cv';
import { SecHead } from './SecHead';

function QualList({ items }: { items: QualEntry[] }) {
  return (
    <ul>
      {items.map((e, i) => (
        <li key={i}>
          <span className="t-qual-yr">{e.yr}</span>
          <span>
            <div className="t-qual-ttl">
              {e.href
                ? <a href={e.href} target="_blank" rel="noopener noreferrer" className="t-desc-link">{e.ttl}</a>
                : e.ttl}
            </div>
            <div className="t-qual-where">{e.where}</div>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function QualificationsSection() {
  return (
    <section className="t-section">
      <SecHead
        num="02"
        marker=">>>"
        title='printf(_qualifications)'
        hint="education · talks · writing"
      />
      <div className="t-quals">
        <div className="t-qual-block">
          <h4><span className="acc">//</span> education & speaking</h4>
          <QualList items={[...CV.education, ...CV.speaking]} />
        </div>
        <div className="t-qual-block">
          <h4><span className="acc">//</span> selected writing</h4>
          <QualList items={CV.publications} />
        </div>
      </div>
    </section>
  );
}
