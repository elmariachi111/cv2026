import { useEffect, useRef } from 'react';
import {
  CHECKPOINTS,
  CHUNKS,
  FRONT_RING,
  HEAD_CHUNKS,
  HEIGHT,
  HISTORY_DOTS,
  LAP_SECONDS,
  START,
  TAU,
  WIDTH,
  checkpointAngle,
  frame,
  oldestFirst,
  project,
} from './spiralGeometry';

/**
 * The loop.fun hero spiral: an agent circling Observe → Decide → Act → Check
 * while its earlier laps sink into history. Animated by setting SVG attributes
 * directly (no React re-render per frame); static under prefers-reduced-motion
 * and paused while offscreen. Colors come from CSS custom properties:
 * --loop-accent (the agent and its trail), --loop-trail, --loop-ink, --loop-muted.
 */
export function LoopSpiral({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const initial = frame(START);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const byIndex = <T extends Element>(attr: string) => {
      const els: T[] = [];
      svg.querySelectorAll<T>(`[${attr}]`).forEach((el) => {
        els[Number(el.getAttribute(attr))] = el;
      });
      return els;
    };
    const chunkEls = byIndex<SVGPathElement>('data-chunk');
    const dotEls = byIndex<SVGCircleElement>('data-dot');
    const agentEls = Array.from(svg.querySelectorAll<SVGCircleElement>('[data-agent]'));

    let raf = 0;
    let last = performance.now();
    let head = START;

    const tick = (now: number) => {
      // Clamp the step so a tab coming back from the background doesn't jump laps.
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      head += (dt / LAP_SECONDS) * TAU;
      const next = frame(head);
      next.chunks.forEach((c, i) => {
        chunkEls[i].setAttribute('d', c.d);
        chunkEls[i].setAttribute('stroke-opacity', c.opacity);
        chunkEls[i].setAttribute('stroke-width', c.width);
      });
      next.dots.forEach((d, i) => {
        dotEls[i].setAttribute('cx', d.cx);
        dotEls[i].setAttribute('cy', d.cy);
        dotEls[i].setAttribute('r', d.r);
        dotEls[i].setAttribute('fill-opacity', d.opacity);
      });
      for (const el of agentEls) {
        el.setAttribute('cx', next.agent.cx);
        el.setAttribute('cy', next.agent.cy);
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={className} aria-hidden="true">
      {/* History: the trail and the checkpoint dots it left, sinking and fading with age. */}
      <g fill="none" stroke="var(--loop-trail)" strokeLinejoin="round">
        {oldestFirst(CHUNKS).map((i) => (
          <path
            key={i}
            data-chunk={i}
            d={initial.chunks[i].d}
            strokeOpacity={initial.chunks[i].opacity}
            strokeWidth={initial.chunks[i].width}
            stroke={i < HEAD_CHUNKS ? 'var(--loop-accent)' : undefined}
          />
        ))}
      </g>
      <g fill="var(--loop-trail)">
        {oldestFirst(HISTORY_DOTS).map((i) => (
          <circle
            key={i}
            data-dot={i}
            cx={initial.dots[i].cx}
            cy={initial.dots[i].cy}
            r={initial.dots[i].r}
            fillOpacity={initial.dots[i].opacity}
          />
        ))}
      </g>

      {/* The front ring: the lap in progress, where the agent always is. */}
      <path d={FRONT_RING} fill="none" stroke="var(--loop-muted)" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 7" />
      {CHECKPOINTS.map((label, k) => {
        const a = checkpointAngle(k);
        const p = project(a, 0);
        const right = Math.cos(a) > 0;
        return (
          <g key={label}>
            <circle cx={p.x} cy={p.y} r="6" fill="var(--loop-card)" stroke="var(--loop-ink)" strokeOpacity="0.6" strokeWidth="1.5" />
            <text
              x={p.x + (right ? 14 : -14)}
              y={p.y + (Math.sin(a) > 0 ? 6 : -6)}
              textAnchor={right ? 'start' : 'end'}
              dominantBaseline="central"
              fill="var(--loop-muted)"
              className="loop-spiral-label"
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* The agent: the one red focal point. */}
      <circle data-agent="" cx={initial.agent.cx} cy={initial.agent.cy} r="13" fill="var(--loop-accent)" fillOpacity="0.2" />
      <circle data-agent="" cx={initial.agent.cx} cy={initial.agent.cy} r="7" fill="var(--loop-accent)" />
    </svg>
  );
}
