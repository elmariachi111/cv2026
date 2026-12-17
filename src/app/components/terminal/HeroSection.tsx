import { CV } from "../../../data/cv";
import { RichText } from "./RichText";

/** Document outline with an inverted "PDF" label across it. */
function PdfIcon() {
  return (
    <svg className="t-pdf-icon" viewBox="0 0 24 28" width="21" height="24" aria-hidden="true">
      <path d="M5 1.5h10l6 6v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-23a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 1.5v6h6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="0.5" y="13" width="19" height="9" fill="currentColor" />
      <text x="10" y="20.2" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="inherit" className="t-pdf-label">PDF</text>
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="t-section t-hero-sec">
      <div className="t-hero-banner" aria-hidden="true">
        <img src="/assets/desci2.png" alt="" />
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

          <a className="t-pdf" href="/cv.pdf" target="_blank" rel="noopener">
            <PdfIcon />
            <span>
              cv.pdf <span className="t-pdf-sub">· open / download</span>
            </span>
          </a>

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
