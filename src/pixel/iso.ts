import {ORIGIN} from './grid';

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

/** Screen pixels per isometric unit. */export const U = 14;

/** Everything snaps to this. 2 = 360 art pixels across a 720 wide frame. */
export const SNAP = 2;

export type Pt = {x: number; y: number};
export type MapPt = (p: Pt) => Pt;

/** World -> unzoomed screen point. */
export const project = (x: number, y: number, z: number, u = U): Pt => ({
  x: ORIGIN.x + (x - y) * COS30 * u,
  y: ORIGIN.y + (x + y) * SIN30 * u - z * u,
});

const fmt = (p: Pt) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;

const snap = (p: Pt): Pt => ({
  x: Math.round(p.x / SNAP) * SNAP,
  y: Math.round(p.y / SNAP) * SNAP,
});

const paint = (p: Pt, map?: MapPt): Pt => snap(map ? map(p) : p);

export const asPoints = (list: [number, number, number][], u = U, map?: MapPt) =>
  list.map(([x, y, z]) => fmt(paint(project(x, y, z, u), map))).join(' ');

export type BoxFaces = {top: string; right: string; left: string};

/** Three visible faces of an axis-aligned isometric box. */
export const box = (
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  u = U,
  map?: MapPt,
): BoxFaces => ({
  top: asPoints(
    [
      [x, y, z + h],
      [x + w, y, z + h],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ],
    u,
    map,
  ),
  right: asPoints(
    [
      [x + w, y, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x + w, y, z + h],
    ],
    u,
    map,
  ),
  left: asPoints(
    [
      [x, y + d, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ],
    u,
    map,
  ),
});

/**
 * Circle sampled into a polygon. Snapping the samples turns the curve into a
 * staircase, which is what makes it read as pixels instead of vector art.
 */
export const ring = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  steps = 96,
  map?: MapPt,
) => {
  const out: string[] = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    out.push(fmt(paint({x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry}, map)));
  }
  return out.join(' ');
};
