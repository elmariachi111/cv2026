// Geometry of the loop.fun hero spiral, ported from elmariachi111/loopfun
// (components/hero-spiral.tsx). Pure functions, no React: the agent circles
// on the front ring past four checkpoints; older laps sink away from the
// viewer, shrink toward a vanishing point and fade out.

export const WIDTH = 360;
export const HEIGHT = 340;
const CX = WIDTH / 2;
const CY = 112;
const R = 112; // front ring radius
const PITCH = 40; // depth of the lap finished one lap ago
const SINK = 1.7; // depth grows faster than age, so the latest lap stays near the front ring
const FOCAL = 360; // perspective focal length
const TILT = (38 * Math.PI) / 180; // the camera looks down on the spiral: older laps sit lower
const TURNS = 5; // laps of history drawn before they have faded out
const CHUNKS_PER_TURN = 24; // the trail is drawn in short pieces, each with its own opacity and width
const POINTS_PER_CHUNK = 4;
export const HEAD_CHUNKS = 6; // the newest quarter lap is drawn in the accent, as the agent's own trail
export const LAP_SECONDS = 9;

export const CHECKPOINTS = ['Observe', 'Decide', 'Act', 'Check'] as const;
export const TAU = 2 * Math.PI;
const QUARTER = TAU / CHECKPOINTS.length;
// Checkpoints sit on the diagonals, clockwise from the top left.
const OFFSET = (-3 * Math.PI) / 4;
export const checkpointAngle = (k: number) => OFFSET + k * QUARTER;

export const CHUNKS = TURNS * CHUNKS_PER_TURN;
export const HISTORY_DOTS = TURNS * CHECKPOINTS.length;

export type Point = { x: number; y: number; s: number };
export type ChunkAttrs = { d: string; opacity: string; width: string };
export type DotAttrs = { cx: string; cy: string; r: string; opacity: string };
export type Frame = { chunks: ChunkAttrs[]; dots: DotAttrs[]; agent: { cx: string; cy: string } };

/** Project a point at `angle` around the axis, `depth` behind the front ring. */
export function project(angle: number, depth: number, radius = R): Point {
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  const y2 = y * Math.cos(TILT) + depth * Math.sin(TILT);
  const z2 = -y * Math.sin(TILT) + depth * Math.cos(TILT);
  const s = FOCAL / (FOCAL + z2);
  return { x: CX + x * s, y: CY + y2 * s, s };
}

/** How far behind the front ring something `laps` laps old sits. */
const depthOf = (laps: number) => PITCH * laps ** SINK;

/** Opacity of something `laps` laps old: 1 at the front, 0 at the back. */
const fade = (laps: number) => Math.max(0, 1 - laps / TURNS) ** 1.5;

const f = (n: number) => n.toFixed(2);

/** The front ring, where the agent always is. */
export const FRONT_RING = (() => {
  const pts = Array.from({ length: 96 }, (_, i) => project((i / 96) * TAU, 0));
  return `M${pts.map((p) => `${f(p.x)} ${f(p.y)}`).join('L')}Z`;
})();

/** Everything that moves, for the agent's angle `head` (it only ever grows). */
export function frame(head: number): Frame {
  // The trail, newest first: chunk i covers ages i/CHUNKS_PER_TURN to (i+1)/CHUNKS_PER_TURN laps.
  const chunks: ChunkAttrs[] = [];
  for (let i = 0; i < CHUNKS; i++) {
    const pts: Point[] = [];
    for (let j = 0; j <= POINTS_PER_CHUNK; j++) {
      const laps = (i + j / POINTS_PER_CHUNK) / CHUNKS_PER_TURN;
      pts.push(project(head - laps * TAU, depthOf(laps)));
    }
    const mid = (i + 0.5) / CHUNKS_PER_TURN;
    const scale = pts.reduce((sum, p) => sum + p.s, 0) / pts.length;
    chunks.push({
      d: `M${pts.map((p) => `${f(p.x)} ${f(p.y)}`).join('L')}`,
      opacity: f(fade(mid)),
      width: f(3 * scale),
    });
  }

  // A dot at every checkpoint the agent has passed, newest first.
  const lastPassed = Math.floor((head - OFFSET) / QUARTER);
  const dots: DotAttrs[] = [];
  for (let i = 0; i < HISTORY_DOTS; i++) {
    const angle = OFFSET + (lastPassed - i) * QUARTER;
    const laps = (head - angle) / TAU;
    const p = project(angle, depthOf(laps));
    dots.push({ cx: f(p.x), cy: f(p.y), r: f(4.5 * p.s), opacity: f(fade(laps)) });
  }

  const agent = project(head, 0);
  return { chunks, dots, agent: { cx: f(agent.x), cy: f(agent.y) } };
}

/** The phase rendered first and shown under reduced motion: just past "Act". */
export const START = checkpointAngle(2) + 0.4;

/** Indices oldest first, so newer laps draw on top of older ones. */
export const oldestFirst = (n: number) => Array.from({ length: n }, (_, i) => n - 1 - i);
