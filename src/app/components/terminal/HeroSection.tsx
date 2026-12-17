import { CV } from "../../../data/cv";
import { RichText } from "./RichText";

/** Document outline with an inverted "PDF" label across it. */
function PdfIcon() {
  return (
    <svg className="t-dl-icon" viewBox="0 0 24 28" width="21" height="24" aria-hidden="true">
      <path d="M5 1.5h10l6 6v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-23a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 1.5v6h6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="0.5" y="13" width="19" height="9" fill="currentColor" />
      <text x="10" y="20.2" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="inherit" className="t-dl-label">PDF</text>
    </svg>
  );
}

/** Robot head: antenna, two eyes, a mouth slot. */
function AgentIcon() {
  return (
    <svg className="t-dl-icon" viewBox="0 0 24 28" width="21" height="24" aria-hidden="true">
      <path d="M12 2v5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="2.5" r="1.8" fill="currentColor" />
      <rect x="2.75" y="7.75" width="18.5" height="15.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7" y="12" width="3" height="4" fill="currentColor" />
      <rect x="14" y="12" width="3" height="4" fill="currentColor" />
      <path d="M8 19.5h8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="t-section t-hero-sec">
      <div className="t-hero-banner" aria-hidden="true">
        <img src="/assets/desci2.jpg" alt="" />
      </div>
      <div className="t-hero">
        <div>
          <div className="t-prompt">
            <span className="who">{CV.handle}</span>
            <span style={{ color: "var(--t-fg-dim)" }}>@</span>
            <span className="host">berlin</span>
            <span style={{ color: "var(--t-fg-dim)" }}>:~$</span>
            <span className="cmd t-cursor"> whoami</span>
          </div>

          <h1>
            <span>Stefan Adolf</span>
            <br />
            <span className="sub">// {CV.title.toLowerCase()}</span>
          </h1>

          <p className="t-tagline">
            <RichText text={CV.dek} />
          </p>

          <div className="t-hero-actions">
            <a className="t-dl" href="/cv.pdf" target="_blank" rel="noopener">
              <PdfIcon />
              <span>
                cv.pdf <span className="t-dl-sub">· open / download</span>
              </span>
            </a>
            <a className="t-dl" href="/llms.txt" target="_blank" rel="noopener">
              <AgentIcon />
              <span>
                for agents <span className="t-dl-sub">· llms.txt</span>
              </span>
            </a>
          </div>

        </div>
      </div>
      <div className="t-principles">
        <span className="lbl">how I work</span>
        {CV.principles.map((txt) => (
          <span className="val" key={txt}>{txt}</span>
        ))}
      </div>
    </section>
  );
}
