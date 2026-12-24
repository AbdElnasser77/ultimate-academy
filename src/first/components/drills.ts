import type { DrillId } from "@/first/content/types";

/**
 * Coordinates are on a 1200 x 600 board attacking the goal on the right.
 * A keyframe is [time 0..1, x, y].
 */
export type Key = readonly [number, number, number];
export type Shoulder = "L1" | "R1";
export type Face = "cross" | "circle" | "triangle" | "square";

export interface Token {
  id: string;
  team: "us" | "them" | "keeper";
  number?: number;
  keys: Key[];
}

export interface Move {
  /** Seconds. */
  duration: number;
  /** The buttons to press: `hold` first if there is one, then `press`. */
  hold?: Shoulder;
  press: Face;
  /** Where the move stops, 0..1, and waits for the player to press them. */
  freeze: number;
  tokens: Token[];
  ball: Key[];
  /** Drawn on the pitch as the move unfolds. `at` is [start, end] in time. */
  lines: { kind: "pass" | "run" | "shot"; d: Key[]; at: readonly [number, number] }[];
}

/** Samples a quadratic curve into keyframes, for a ball that bends. */
function bend(t0: number, t1: number, a: [number, number], c: [number, number], b: [number, number]): Key[] {
  const n = 14;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [
      t0 + (t1 - t0) * t,
      u * u * a[0] + 2 * u * t * c[0] + t * t * b[0],
      u * u * a[1] + 2 * u * t * c[1] + t * t * b[1],
    ] as const;
  });
}

const throughRun = bend(0.14, 0.6, [560, 505], [670, 520], [880, 372]);
const cutInside = bend(0.06, 0.48, [600, 96], [690, 120], [800, 232]);
const curl = bend(0.6, 0.8, [812, 240], [1040, 452], [1148, 350]);

export const moves: Record<DrillId, Move> = {
  oneTwo: {
    duration: 4.6,
    hold: "L1",
    press: "cross",
    freeze: 0.13,
    tokens: [
      { id: "a", team: "us", number: 10, keys: [[0, 290, 430], [0.14, 290, 430], [0.56, 745, 415], [0.74, 890, 350]] },
      { id: "b", team: "us", number: 9, keys: [[0, 560, 190], [0.3, 575, 205], [0.6, 590, 210], [1, 700, 190]] },
      { id: "c", team: "them", keys: [[0, 470, 415], [0.18, 440, 400], [0.4, 500, 330], [0.7, 640, 330]] },
      { id: "d", team: "them", keys: [[0, 690, 165], [0.5, 670, 190], [0.75, 780, 270]] },
      { id: "k", team: "keeper", keys: [[0, 1100, 300], [0.7, 1096, 315], [0.88, 1104, 338]] },
    ],
    ball: [[0, 316, 426], [0.14, 316, 426], [0.3, 562, 226], [0.36, 562, 230], [0.56, 772, 408], [0.74, 916, 344], [0.8, 916, 344], [0.92, 1150, 262]],
    lines: [
      { kind: "pass", d: [[0, 316, 426], [1, 562, 226]], at: [0.14, 0.3] },
      { kind: "run", d: [[0, 290, 430], [1, 745, 415]], at: [0.16, 0.56] },
      { kind: "pass", d: [[0, 562, 230], [1, 772, 408]], at: [0.36, 0.56] },
      { kind: "shot", d: [[0, 916, 344], [1, 1150, 262]], at: [0.8, 0.92] },
    ],
  },
  through: {
    duration: 4.4,
    press: "triangle",
    freeze: 0.27,
    tokens: [
      { id: "a", team: "us", number: 10, keys: [[0, 320, 300], [0.24, 372, 304], [1, 470, 304]] },
      { id: "b", team: "us", number: 7, keys: [[0, 560, 505], [0.14, 560, 505], ...throughRun, [0.74, 960, 330]] },
      { id: "c", team: "them", keys: [[0, 640, 205], [0.3, 640, 215], [0.7, 800, 250]] },
      { id: "d", team: "them", keys: [[0, 640, 415], [0.3, 640, 405], [0.7, 810, 385]] },
      { id: "k", team: "keeper", keys: [[0, 1100, 300], [0.6, 1070, 310], [0.9, 1062, 300]] },
    ],
    ball: [[0, 346, 304], [0.24, 398, 306], [0.28, 398, 306], [0.6, 896, 350], [0.74, 984, 324], [0.8, 984, 324], [0.9, 1150, 352]],
    lines: [
      { kind: "run", d: throughRun, at: [0.14, 0.6] },
      { kind: "pass", d: [[0, 398, 306], [1, 896, 350]], at: [0.28, 0.6] },
      { kind: "shot", d: [[0, 984, 324], [1, 1150, 352]], at: [0.8, 0.9] },
    ],
  },
  finesse: {
    duration: 4.4,
    hold: "R1",
    press: "circle",
    freeze: 0.58,
    tokens: [
      { id: "a", team: "us", number: 11, keys: [[0, 600, 96], [0.06, 600, 96], ...cutInside, [1, 812, 240]] },
      { id: "b", team: "us", number: 9, keys: [[0, 720, 470], [0.5, 860, 480], [1, 930, 470]] },
      { id: "c", team: "them", keys: [[0, 740, 110], [0.28, 756, 136], [0.6, 880, 206]] },
      { id: "d", team: "them", keys: [[0, 860, 330], [0.5, 948, 288], [1, 966, 280]] },
      { id: "k", team: "keeper", keys: [[0, 1100, 292], [0.55, 1092, 280], [0.8, 1112, 306]] },
    ],
    ball: [[0, 614, 112], [0.06, 614, 112], ...cutInside.map(([t, x, y]) => [t, x + 14, y + 16] as const), [0.6, 812, 246], ...curl.slice(1)],
    lines: [
      { kind: "run", d: cutInside, at: [0.06, 0.48] },
      { kind: "shot", d: curl, at: [0.6, 0.8] },
    ],
  },
};

/** How much of a line has been drawn at time `t`, from 0 to 1, in step with whatever travels along it. */
export function drawn({ d, at: [from, to] }: Move["lines"][number], t: number) {
  const p = Math.min(1, Math.max(0, (t - from) / (to - from)));
  if (p === 0 || p === 1) return p;
  if (d.length === 2) return p * p * (3 - 2 * p);
  // A curve's points are evenly spaced in time, not in distance.
  let total = 0;
  let done = 0;
  for (let i = 1; i < d.length; i++) {
    const hop = Math.hypot(d[i][1] - d[i - 1][1], d[i][2] - d[i - 1][2]);
    done += hop * Math.min(1, Math.max(0, p * (d.length - 1) - (i - 1)));
    total += hop;
  }
  return done / total;
}

/** Position on a keyframed path at time `t`, easing between keyframes. */
export function sample(keys: readonly Key[], t: number): [number, number] {
  if (t <= keys[0][0]) return [keys[0][1], keys[0][2]];
  for (let i = 1; i < keys.length; i++) {
    const [t1, x1, y1] = keys[i];
    if (t > t1) continue;
    const [t0, x0, y0] = keys[i - 1];
    const p = t1 === t0 ? 1 : (t - t0) / (t1 - t0);
    // Dense runs of keyframes are already a smooth curve, so only ease long hops.
    const e = t1 - t0 < 0.06 ? p : p * p * (3 - 2 * p);
    return [x0 + (x1 - x0) * e, y0 + (y1 - y0) * e];
  }
  const last = keys[keys.length - 1];
  return [last[1], last[2]];
}
