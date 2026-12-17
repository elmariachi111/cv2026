import { CV } from "../../../data/cv";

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
            <span className="sub">// agentic systems engineer</span>
          </h1>

          <p className="t-tagline">
            twenty years of shipping{" "}
            <span className="acc">production-grade, resilient and maintainable</span>{" "}
            software. Now building an on-chain settlement layer for agentic
            work, and running the agent fleets and self-hosted inference behind it.
          </p>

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
