import React from 'react';
import {C, M, Mat} from '../pixel/palette';
import {MapPt, pts} from '../pixel/iso';
import {Ink} from '../pixel/raster';
import {cube, flat, up} from '../pixel/Cpu';

/* ---- model, world units. Four-cylinder inline, cutaway: back wall, no front wall. ---- */
export const ZC = 1.2; // crank axis height
const R = 0.55; // crank throw
const LR = 2.1; // rod length
const CX = [-2.4, -0.8, 0.8, 2.4]; // cylinder centres along x
export const FIRE_OFF = [0, 540, 180, 360]; // cycle angle at which each cylinder fires (order 1-3-4-2)
const WALL_Z0 = 1.7;
const WALL_Z1 = 5.4;
export const HEAD_Z = 5.4;

const shade = (hex: string, k: number) => {
  const c = (i: number) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * k)));
  return '#' + [0, 1, 2].map((i) => c(i).toString(16).padStart(2, '0')).join('');
};
const mix = (a: string, b: string, t: number) => {
  const c = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(c(a, i) + (c(b, i) - c(a, i)) * t).toString(16).padStart(2, '0')).join('');
};
const ramp = (hex: string): Mat => ({
  hi: shade(hex, 1.3),
  top: hex,
  right: shade(hex, 0.7),
  left: shade(hex, 0.5),
  line: shade(hex, 0.2),
});

const IRON: Mat = {hi: '#9aa6b5', top: '#6b7686', right: '#454e5c', left: '#2e3540', line: '#0c0f14'};
const CAST: Mat = {hi: '#6f82a0', top: '#4b586c', right: '#343e4e', left: '#232a36', line: '#07090c'};
const STEEL = M.lid;
const BRASS = M.gold;

const rad = (d: number) => (d * Math.PI) / 180;
const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Crank geometry for crank angle th (deg, 0 = piston at top). */
const geo = (th: number) => {
  const py = R * Math.sin(rad(th));
  const pz = ZC + R * Math.cos(rad(th));
  return {py, pz, pin: pz + Math.sqrt(LR * LR - py * py)};
};

export type CylState = {
  /** angle inside this cylinder's 720 deg cycle, 0 = ignition at top dead centre */
  a: number;
  stroke: 'POWER' | 'EXHAUST' | 'INTAKE' | 'COMPRESS';
};
export const cylState = (psi: number, i: number): CylState => {
  const a = mod(psi - FIRE_OFF[i], 720);
  return {a, stroke: a < 180 ? 'POWER' : a < 360 ? 'EXHAUST' : a < 540 ? 'INTAKE' : 'COMPRESS'};
};

const FLAME = ['#fff6d8', '#ffd34e', '#ff8a2b', '#d6402a', '#7a2a22'];
const gasColor = (s: CylState): string => {
  const {a} = s;
  if (a < 180) {
    if (a < 14) return FLAME[0];
    const k = ((a - 14) / 166) * 3;
    const i = Math.min(2, Math.floor(k));
    return mix(FLAME[i + 1], FLAME[i + 2], k - i);
  }
  if (a < 360) return mix('#7d8794', '#1b222c', (a - 180) / 180);
  if (a < 540) return mix('#1b222c', '#5aa8d6', Math.min(1, (a - 360) / 60));
  return mix('#5aa8d6', '#2f6aa8', (a - 540) / 180);
};

/** Ring / toothed-gear polygon in the y-z plane at world x. */
const discPts = (x: number, r: number, ang: number, teeth: number, map: MapPt) => {
  const list: [number, number, number][] = [];
  if (teeth === 0) {
    for (let k = 0; k < 32; k++) {
      const t = rad(ang + (k * 360) / 32);
      list.push([x, r * Math.cos(t), ZC + r * Math.sin(t)]);
    }
  } else {
    const step = 360 / teeth;
    for (let k = 0; k < teeth; k++) {
      const a0 = ang + k * step;
      [[0, 0], [0.2, 1], [0.8, 1], [1, 0]].forEach(([f, h]) => {
        const t = rad(a0 + f * step);
        const rr = r + h * 0.16;
        list.push([x, rr * Math.cos(t), ZC + rr * Math.sin(t)]);
      });
    }
  }
  return pts(list, map);
};

export const Engine: React.FC<{psi: number; frame: number; map: MapPt; zoom: number}> = ({psi, frame, map, zoom}) => {
  const ink = new Ink();
  const P = (x: number, y: number, z: number) => pts([[x, y, z]], map)[0];
  const seg = (a: [number, number, number], b: [number, number, number], c: string, thick = true) => {
    const p = P(...a);
    const q = P(...b);
    ink.line([p, q], c);
    if (thick) {
      ink.line([{x: p.x + 2, y: p.y}, {x: q.x + 2, y: q.y}], c);
      ink.line([{x: p.x + 4, y: p.y}, {x: q.x + 4, y: q.y}], c);
    }
  };

  /* floor grid */
  const FL = 9;
  for (let g = -FL; g <= FL; g += 1.5) {
    ink.line([P(g, -FL, 0), P(g, FL, 0)], '#121b28');
    ink.line([P(-FL, g, 0), P(FL, g, 0)], '#121b28');
  }

  cube(ink, map, -3.7, -1.3, 0, 7.4, 2.6, 0.5, CAST, {outline: true});
  cube(ink, map, -3.28, -0.95, WALL_Z0, 6.56, 0.15, WALL_Z1 - WALL_Z0, CAST, {shade: false});

  /* crank main journal */
  cube(ink, map, -3.7, -0.14, ZC - 0.14, 7.65, 0.28, 0.28, STEEL, {shade: false});

  for (let j = 0; j < 5; j++) {
    const wx = -3.2 + 1.6 * j;
    cube(ink, map, wx - 0.08, -0.8, WALL_Z0, 0.16, 0.35, WALL_Z1 - WALL_Z0, CAST, {shade: false});
    if (j === 4) break;
    const i = j;
    const cx = CX[i];
    const s = cylState(psi, i);
    const g = geo(s.a % 360);

    /* rod, crank pin, web */
    seg([cx, 0, g.pin], [cx, g.py, g.pz], STEEL.top);
    seg([cx, 0, ZC], [cx, g.py, g.pz], IRON.hi);
    cube(ink, map, cx - 0.16, g.py - 0.16, g.pz - 0.16, 0.32, 0.32, 0.32, BRASS, {shade: false});
    /* piston */
    cube(ink, map, cx - 0.65, -0.65, g.pin - 0.1, 1.3, 1.3, 0.7, STEEL);
    ink.line([P(cx - 0.65, 0.65, g.pin + 0.42), P(cx + 0.65, 0.65, g.pin + 0.42)], STEEL.line);
    ink.line([P(cx - 0.65, 0.65, g.pin + 0.52), P(cx + 0.65, 0.65, g.pin + 0.52)], STEEL.line);

    /* gas: its colour is the stroke */
    const top = g.pin + 0.6;
    const gh = HEAD_Z - top;
    if (gh > 0.02) {
      const gm = ramp(gasColor(s));
      cube(ink, map, cx - 0.72, -0.7, top, 1.44, 1.4, gh, gm, {outline: false, shade: false});
      if (s.a < 90) {
        const core = ramp(mix(FLAME[0], FLAME[1], s.a / 90));
        cube(ink, map, cx - 0.4, -0.45, top + 0.1, 0.8, 0.9, Math.max(0.05, gh - 0.2), core, {outline: false, shade: false});
      }
    }

    /* liner: front corner posts and sill so the chamber reads as a cylinder */
    [-0.72, 0.72].forEach((dx) => ink.line([P(cx + dx, 0.7, WALL_Z0), P(cx + dx, 0.7, WALL_Z1)], STEEL.right));
    ink.line([P(cx - 0.72, 0.7, WALL_Z0), P(cx + 0.72, 0.7, WALL_Z0)], STEEL.right);

    /* valves: intake opens 360-540, exhaust 180-360 */
    const inL = s.a >= 360 && s.a < 540 ? 0.32 * Math.sin(rad(((s.a - 360) / 180) * 180)) : 0;
    const exL = s.a >= 180 && s.a < 360 ? 0.32 * Math.sin(rad(((s.a - 180) / 180) * 180)) : 0;
    [[-0.32, inL], [0.32, exL]].forEach(([dx, lift]) => {
      cube(ink, map, cx + dx - 0.04, -0.04, HEAD_Z - lift - 0.3, 0.08, 0.08, 0.3 + lift, STEEL, {outline: false, shade: false});
      cube(ink, map, cx + dx - 0.16, -0.16, HEAD_Z - lift - 0.3, 0.32, 0.32, 0.08, BRASS, {outline: false, shade: false});
    });

    /* spark: a few degrees before top dead centre */
    if (s.a >= 712 || s.a < 4) {
      const sp = ramp('#ffffff');
      cube(ink, map, cx - 0.16, -0.16, HEAD_Z - 0.5, 0.32, 0.32, 0.32, sp, {outline: false, shade: false});
      flat(ink, map, cx - 0.45, -0.04, HEAD_Z - 0.34, 0.9, 0.08, '#ffe066');
      flat(ink, map, cx - 0.04, -0.45, HEAD_Z - 0.34, 0.08, 0.9, '#ffe066');
    }
  }

  /* head + plugs */
  cube(ink, map, -3.4, -1.0, HEAD_Z, 6.8, 2.0, 0.7, CAST);
  CX.forEach((cx, i) => {
    cube(ink, map, cx - 0.12, -0.12, HEAD_Z + 0.7, 0.24, 0.24, 0.6, STEEL, {shade: false});
    cube(ink, map, cx - 0.07, -0.07, HEAD_Z + 1.3, 0.14, 0.14, 0.25, BRASS, {shade: false});
    const s = cylState(psi, i);
    /* exhaust puff leaves the exhaust side, intake charge drops in the other */
    if (s.a >= 180 && s.a < 360) {
      for (let k = 0; k < 3; k++) {
        const t = mod((s.a - 180) / 180 + k / 3, 1);
        const sz = 0.38 * (1 - t * 0.5);
        cube(ink, map, cx + 0.32 - sz / 2, -sz / 2, HEAD_Z + 0.75 + t * 1.8, sz, sz, sz, ramp(mix('#aab3bf', '#4b5563', t)), {outline: false, shade: false});
      }
    }
    if (s.a >= 360 && s.a < 540) {
      for (let k = 0; k < 3; k++) {
        const t = mod((s.a - 360) / 180 + k / 3, 1);
        const sz = 0.3;
        cube(ink, map, cx - 0.32 - sz / 2, -sz / 2, HEAD_Z + 0.75 + (1 - t) * 1.8, sz, sz, sz, ramp('#7fc4ef'), {outline: false, shade: false});
      }
    }
  });

  /* flywheel, full crank speed, with timing mark */
  {
    const ang = -psi;
    const back = discPts(3.95, 1.1, ang, 0, map);
    ink.poly(back, IRON.left);
    ink.line(back, IRON.line, true);
    const front = discPts(4.2, 1.1, ang, 0, map);
    ink.poly(front, IRON.top);
    ink.line(front, IRON.line, true);
    ink.line(front.map((p) => up(p)), IRON.hi);
    for (let k = 0; k < 5; k++) {
      const t = rad(ang + k * 72);
      const c0 = P(4.2, 0, ZC);
      const c1 = P(4.2, 0.85 * Math.cos(t), ZC + 0.85 * Math.sin(t));
      ink.line([c0, c1], IRON.line);
      ink.line([{x: c0.x, y: c0.y + 2}, {x: c1.x, y: c1.y + 2}], IRON.line);
    }
    const mk = rad(ang);
    const m0 = P(4.22, 0.9 * Math.cos(mk), ZC + 0.9 * Math.sin(mk));
    ink.rect(m0.x - 4, m0.y - 4, 8, 8, C.white);
    cube(ink, map, 4.2, -0.2, ZC - 0.2, 0.15, 0.4, 0.4, STEEL, {shade: false});
  }

  return <g>{ink.render()}</g>;
};
