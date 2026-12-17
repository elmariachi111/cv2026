import { CV, CODING_SINCE } from '../../../data/cv';
import { useClock, uptimeFrom } from './hooks';

// set at build time from NOAA's Mauna Loa weekly means (vite.config.ts)
declare const __CO2__: { ppm: number; date: string } | null;

/** A chainring: dashed outer stroke for the teeth, five spider arms to the bolt. */
function ChainringIcon() {
  const arms = [0, 72, 144, 216, 288].map((deg) => {
    const r = (deg - 90) * (Math.PI / 180);
    return `M8 8L${(8 + 5 * Math.cos(r)).toFixed(2)} ${(8 + 5 * Math.sin(r)).toFixed(2)}`;
  });
  return (
    <svg className="t-foot-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      {/* 16 teeth: circumference 2π·6.9 ≈ 43.4, so a 1.36/1.35 dash pattern */}
      <circle cx="8" cy="8" r="6.9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="1.36 1.35" />
      <circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d={arms.join('')} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="8" cy="8" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function TerminalFooter() {
  useClock(); // re-render each second so uptime stays live
  return (
    <div className="t-foot">
      {/* two groups that wrap as pairs on narrow screens: the session, then the air */}
      <span className="t-foot-stats">
        <span>$ exit 0 · uptime {uptimeFrom(CODING_SINCE)}y</span>
        <span>
          {__CO2__ && (
            <span
              title={`atmospheric CO₂, Mauna Loa weekly mean (NOAA GML)${__CO2__.date ? `, week of ${__CO2__.date}` : ''}`}
            >
              co₂ {__CO2__.ppm.toFixed(1)} ppm ·{' '}
            </span>
          )}
          born at 334 ppm
        </span>
      </span>
      <span>
        © 2026 · {CV.handle} ·{' '}
        <span className="t-foot-ring" title="riding the big chainring, going all out">
          <ChainringIcon /> big ring, full gas
        </span>
      </span>
    </div>
  );
}
