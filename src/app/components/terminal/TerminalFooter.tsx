import { CV, CODING_SINCE } from '../../../data/cv';
import { useClock, uptimeFrom } from './hooks';

// set at build time from NOAA's Mauna Loa weekly means (vite.config.ts)
declare const __CO2__: { ppm: number; date: string } | null;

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
      <span>© 2026 · {CV.handle} · big ring, full gas</span>
    </div>
  );
}
