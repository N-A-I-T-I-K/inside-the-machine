# Inside The Machine - full project context

One file: the brief, the state, then every source file in full.

Reply with full replacement files, path on the first line.


<<< FILE: BRIEF.md

# Inside The Machine — brief, state, and what I want from you

You are the senior reviewer. The code below is mine, it compiles and it renders.
Improve it. Reply with full replacement files, path on the first line of each.
Do not send diffs against files you were not given; everything relevant is here.

---

## 1. What we are making

A YouTube Shorts series, **Inside The Machine**: pixel-art "how it works" videos.
A machine is shown as an isometric cutaway, a camera crawls into it until one
part is larger than the screen, a HUD counts the scale down, leader lines name
the parts, a clock waveform runs along the bottom. No voiceover. Music only.
40 seconds. The point of the format is that the viewer sees the scale collapse
from a whole chip to a single transistor.

Episode 1 is a **CPU**. One composition, `Machine`.

Final output: **720x1280, 30 fps, 1200 frames**, upscaled 2x with nearest
neighbour to 1440x2560.

Rendering runs on **GitHub Actions**, because the author's PC is weak: a local
render takes a long time and ties the machine up. The PC only starts Remotion
Studio for preview. Nothing in this project may depend on the author rendering
locally — every change has to be renderable in a clean Linux container with no
GPU, no extra system packages beyond ffmpeg, and no files that exist only on
this machine.

The pipeline: `workflow_dispatch` → `npm ci` → `remotion browser ensure` →
render `Machine` at 720x1280 → ffmpeg 2x nearest to 1440x2560 → upload artifact.
Render time is someone else's quota, so keep the composition cheap: no
thousands of DOM nodes, no per-frame image decoding, no filters.

## 2. The rule that governs every visual decision

**It must look drawn on a pixel grid, not vector art.**

Every projected point is snapped to `SNAP = 2` px. The camera is applied in
JavaScript (`camMap`), never through an SVG `viewBox` — a fractional viewBox
scale antialiases and the whole picture turns smooth. That bug already happened
once and cost a full rebuild. `shapeRendering="crispEdges"` on the art `<svg>`.

Curves are polygons: `ring()` samples a circle and the snapping turns it into a
staircase.

If a change makes an edge look soft, the change is wrong, however good it looks
in isolation.

## 3. What exists today

Six stages, one camera move each, exponential zoom between them:

| Frames | Zoom | HUD | Headline | What the camera is on |
|---|---|---|---|---|
| 0–150 | 1x | 5.0 GHZ | HOW A CPU THINKS? | whole board, home shot |
| 150–380 | 1.9x | 1,700 CONTACTS | PACKAGE | package + gold contact pads |
| 380–640 | 2.2x | 3 NM | THE LID LIFTS | lid explodes up, die exposed |
| 640–880 | 4.5x | 4 CORES | CORE | four cores, cells flickering |
| 880–1080 | 9x | 0.2 NS | TRANSISTOR | inside one core |
| 1080–1200 | 1x | 5.0 GHZ | ALL IT DOES / IS SWITCH | pull back to home |

The clock waveform at the bottom stretches as the shot slows: `stretch` maps
zoom 1→9 to 1→5, and the electron animation uses a separate "screen time" array
that is integrated from zoom, so electrons crawl when we are deep inside.

### File map

| File | Owns |
|---|---|
| `src/Machine.tsx` | Timeline. `STAGES` = camera, HUD copy, headline, callouts. |
| `src/Root.tsx` | Composition size, fps, duration. |
| `src/pixel/iso.ts` | Isometric projection, `U`, `SNAP`, `box()`, `ring()`, `project()`. |
| `src/pixel/Camera.tsx` | `Cam {cx, cy, zoom}`, `lerp`, `camMap(cam)`. |
| `src/pixel/Cpu.tsx` | The machine: platform, board, package, pins, die, 4 cores, cells, lid, explode. |
| `src/pixel/Bits.tsx` | Electrons on the board edge. |
| `src/pixel/Hud.tsx` | Top-left value+unit+multiplier, top-right counter. |
| `src/pixel/Title.tsx` | Two-line headline, line 2 accented. |
| `src/pixel/Callout.tsx` | Leader line + two-line label, clamped to frame. |
| `src/pixel/Wave.tsx` | Bottom clock signal. |
| `src/pixel/Scale.tsx` | Bottom-left scale bar, label per stage. |
| `src/pixel/Label.tsx` | `PixelText`, the only text primitive. |
| `src/pixel/Font.ts` | Silkscreen via `@font-face`, held with `delayRender`. |
| `src/pixel/palette.ts` | Every colour. |
| `src/pixel/grid.ts` | `W`, `H`, `ORIGIN` (360, 660). |

### Current numbers

`U = 14` screen px per world unit. `SNAP = 2`. Board 18x18 units, height 1.2.
Package 10x10, height 2.2. Die 4.6. Core 2.05. Transistor cell 0.17, pitch 0.215
— so at 1x a cell is about 2x3 px, at 9x about 21x27 px.

## 4. Constraints that are not negotiable

1. No `viewBox` camera. `camMap` only.
2. No 1-decimal coordinates. Points snap to `SNAP`.
3. The exploded lid lifts by `explode * 5 * zoom`, not a fixed world height. A
   fixed lift leaves the lid hanging over the lens at 9x and fills the frame
   with a grey slab. This already happened.
4. No `blur`, `filter`, `boxShadow`, or glow on the art. The only gradients in
   the frame are the full-frame backdrop and the vignette, which sit outside the
   art `<svg>` and never touch a shape.
5. Silkscreen is the only typeface, self-hosted in `public/fonts`, loaded
   through `@font-face` and held by `delayRender` so CI does not render a
   fallback font.
6. On-screen numbers must be true:

| Shown | Reality |
|---|---|
| 5.0 GHZ | typical desktop boost clock |
| 1,700 CONTACTS | LGA1700 has 1,700 contact pads (pads, not pins) |
| 3 NM | current mainstream process class |
| 4 CORES | deliberately simplified; real chips have more |
| 0.2 NS | 1 / 5 GHz |
| 3 BILLION | order of magnitude only; real dies range 2–30 billion |

7. 720x1280, 30 fps, 1200 frames. Other sizes mean fractional upscaling, which
   softens the pixels.

## 5. What I think is weak. Be blunt if I am wrong.

1. **The art reads as flat low-poly, not as authored pixel art.** Each box is
   three flat tones and no outline. There is no dithering, no 1-px edge
   highlight, no palette ramp, no texture. It is crisp, but it has no
   character — it looks like vector art drawn with square corners, which is
   exactly what the reference videos are not.
2. **Stage 5 is static.** Frames 880–1080 sit on one 9x shot; the only motion is
   the cell pattern changing on a `% 11 < 3` hash every 3 frames. It reads as
   noise, not as logic gates switching.
3. **Every push lands dead centre.** `cx` is 360 in all six stages. The camera
   only changes zoom and `cy`. There is no lateral drift, no parallax, so the
   moves feel like a slider rather than a camera.
4. **The HUD multiplier is invented.** `Math.round(cam.zoom * 1000)` prints
   `x1000` at the home shot and `x9000` at the deepest. It means nothing, and it
   contradicts rule 6 in spirit.
5. **The home shot still has a dead band** between the chip's near corner and
   the waveform. A scale bar was added there; it is not enough.
6. **No audio exists.** `src/` contains no music import; `public/music/` holds
   only a README. The 40 s is currently silent.
7. **All six stages are equal length** (~6.7 s). A cut this even has no build.

## 6. What I want from you, in priority order

1. Make the machine read as pixel art rather than flat vector polygons. Say
   exactly what to add — outline pass, ramp, dither, bevel — and in which file.
2. Fix the 9x stage so it moves and so the cells read as switching logic.
3. Give the camera lateral drift and varied move lengths so it stops feeling
   like a zoom slider.
4. Decide the HUD multiplier's honest meaning, or remove it.
5. Close the dead band in the home shot.

Keep `iso.ts` and `Camera.tsx` contracts intact unless you are replacing them
whole. If you change `U`, `SNAP`, or `ORIGIN`, say so loudly — every callout
coordinate and every stage `cy` depends on them.

## 7. After this

- Music: one royalty-free track, cut to the 40 s.
- Thumbnail and upload copy already drafted (`UPLOAD.md`).
- Episode 2 is a jet engine: same skeleton, new machine component, same HUD.
- The long game is a template where a new episode is one new file plus a
  `STAGES` table.

>>> END FILE

<<< FILE: src\Root.tsx

import React from 'react';
import {Composition} from 'remotion';
import {Machine} from './Machine';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Machine"
    component={Machine}
    durationInFrames={1200}
    fps={30}
    width={720}
    height={1280}
  />
);

>>> END FILE

<<< FILE: src\Machine.tsx

import React, {useEffect, useMemo, useState} from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Cam, camMap, lerp} from './pixel/Camera';
import {Cpu} from './pixel/Cpu';
import {Bits} from './pixel/Bits';
import {Hud, HudCount} from './pixel/Hud';
import {Title} from './pixel/Title';
import {Callout} from './pixel/Callout';
import {Wave} from './pixel/Wave';
import {Scale} from './pixel/Scale';
import {project} from './pixel/iso';
import {H, W} from './pixel/grid';
import {C} from './pixel/palette';
import {loadPixelFont} from './pixel/Font';

const MOVE = 45;

type CalloutSpec = {
  x: number;
  y: number;
  z: number;
  dx: number;
  dy: number;
  lines: string[];
  /** Anchor rides with the exploded package when true. */
  lift?: boolean;
};

type Stage = {
  at: number;
  cam: Cam;
  value: string;
  unit: string;
  title: string;
  title2?: string;
  count: string;
  scale: string;
  callouts: CalloutSpec[];
};

const HOME: Cam = {cx: 360, cy: 650, zoom: 1};

const STAGES: Stage[] = [
  {at: 0, cam: HOME, value: '5.0', unit: 'GHZ', title: 'HOW A CPU', title2: 'THINKS?', count: 'LIVE', scale: '3 CM', callouts: []},
  {
    at: 150,
    cam: {cx: 360, cy: 646, zoom: 1.9},
    value: '1,700',
    unit: 'CONTACTS',
    title: 'PACKAGE',
    count: 'LGA 1700',
    scale: '1 CM',
    callouts: [{x: -5, y: 5, z: 1.2, lift: true, dx: -205, dy: -130, lines: ['PACKAGE', '1,700 CONTACTS']}],
  },
  {
    at: 380,
    cam: {cx: 360, cy: 636, zoom: 2.2},
    value: '3',
    unit: 'NM',
    title: 'THE LID LIFTS',
    count: 'ONE DIE',
    scale: '1.4 CM',
    callouts: [{x: -2.3, y: 2.3, z: 1.65, dx: 190, dy: 120, lines: ['DIE', 'PURE SILICON']}],
  },
  {
    at: 640,
    cam: {cx: 360, cy: 612, zoom: 4.5},
    value: '4',
    unit: 'CORES',
    title: 'CORE',
    count: 'X86',
    scale: '7 MM',
    callouts: [{x: -2.15, y: 2.15, z: 1.77, dx: -200, dy: -120, lines: ['ONE CORE', 'ONE JOB']}],
  },
  {
    at: 880,
    cam: {cx: 360, cy: 605, zoom: 9},
    value: '0.2',
    unit: 'NS',
    title: 'TRANSISTOR',
    count: '3 BILLION',
    scale: '3 MM',
    callouts: [{x: -2.15, y: 2.15, z: 1.77, dx: 175, dy: 205, lines: ['ON = 1', 'OFF = 0']}],
  },
  {
    at: 1080,
    cam: HOME,
    value: '5.0',
    unit: 'GHZ',
    title: 'ALL IT DOES',
    title2: 'IS SWITCH',
    count: 'LIVE',
    scale: '3 CM',
    callouts: [],
  },
];

function camAt(frame: number, stages: Stage[]): Cam {
  let prev = stages[0].cam;
  for (let i = 1; i < stages.length; i++) {
    const s = stages[i];
    const start = s.at - MOVE;
    if (frame < start) return prev;
    if (frame < s.at) {
      const p = interpolate(frame, [start, s.at], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        cx: lerp(prev.cx, s.cam.cx, p),
        cy: lerp(prev.cy, s.cam.cy, p),
        zoom: Math.exp(lerp(Math.log(prev.zoom), Math.log(s.cam.zoom), p)),
      };
    }
    prev = s.cam;
  }
  return prev;
}

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Machine: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  const [handle] = useState(() => delayRender('pixel font'));
  useEffect(() => {
    loadPixelFont()
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);

  const cam = camAt(frame, STAGES);

  // Screen time, throttled by zoom so the electrons crawl when we are deep inside.
  const clock = useMemo(() => {
    const out = new Float64Array(durationInFrames);
    let t = 0;
    for (let f = 0; f < durationInFrames; f++) {
      const speed = interpolate(camAt(f, STAGES).zoom, [1, 9], [1, 0.12], clamp);
      t += speed / fps;
      out[f] = t;
    }
    return out;
  }, [durationInFrames, fps]);

  const idx = STAGES.reduce((acc, s, i) => (frame >= s.at ? i : acc), 0);
  const stage = STAGES[idx];
  const nextAt = STAGES[idx + 1]?.at ?? durationInFrames;

  const rise = spring({frame: frame - stage.at, fps, config: {damping: 200, mass: 0.6}});
  const fade = interpolate(frame, [nextAt - 45, nextAt - 15], [1, 0], clamp);
  const show = Math.min(rise, fade);

  const calloutShow = Math.min(
    spring({frame: frame - stage.at - 12, fps, config: {damping: 200, mass: 0.7}}),
    fade,
  );

  const explode = interpolate(frame, [300, 385, 1040, 1115], [0, 1, 1, 0], clamp);
  const waveShow = interpolate(frame, [0, 18], [0, 1], clamp);
  const stretch = interpolate(cam.zoom, [1, 9], [1, 5], clamp);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bgTop} 0%, ${C.bgBottom} 100%)`, overflow: 'hidden'}}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        shapeRendering="crispEdges"
        style={{position: 'absolute', inset: 0}}
      >
        <Cpu explode={explode} frame={frame} map={camMap(cam)} zoom={cam.zoom} />
        <Bits t={clock[Math.min(frame, durationInFrames - 1)]} map={camMap(cam)} />
      </svg>

      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 55%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Title line1={stage.title} line2={stage.title2} show={show} />

      <Hud value={stage.value} unit={stage.unit} zoom={Math.round(cam.zoom * 1000)} count={stage.count} show={Math.min(1, fade)} />
      <HudCount count={stage.count} show={Math.min(1, fade)} />

      {stage.callouts.map((c, i) => (
        <Callout
          key={`${idx}-${i}`}
          at={project(c.x, c.y, c.z + (c.lift ? explode * 5 * cam.zoom : 0))}
          cam={cam}
          dx={c.dx}
          dy={c.dy}
          lines={c.lines}
          show={calloutShow}
        />
      ))}

      <Wave frame={frame} stretch={stretch} show={waveShow} />
      <Scale label={stage.scale} show={Math.min(1, fade)} />

      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 4px)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

>>> END FILE

<<< FILE: src\pixel\Bits.tsx

import React from 'react';
import {C} from './palette';
import {asPoints, MapPt, U} from './iso';

/** Electrons running around the board traces. `t` is seconds of screen time. */
export const Bits: React.FC<{t: number; map: MapPt}> = ({t, map}) => {
  const out: React.ReactNode[] = [];
  const EDGE = 8.6;

  for (let i = 0; i < 7; i++) {
    const p = (t * 0.38 + i * 0.14) % 1;
    const v = -EDGE + p * EDGE * 2;
    const edges: [number, number][] = [
      [v, -EDGE],
      [v, EDGE],
      [-EDGE, v],
      [EDGE, v],
    ];
    edges.forEach(([x, y], k) => {
      out.push(
        <polygon
          key={`b${i}-${k}`}
          points={asPoints(
            [
              [x, y, 1.25],
              [x + 0.45, y, 1.25],
              [x + 0.45, y + 0.45, 1.25],
              [x, y + 0.45, 1.25],
            ],
            U,
            map,
          )}
          fill={C.glow}
        />,
      );
    });
  }

  return <g>{out}</g>;
};

>>> END FILE

<<< FILE: src\pixel\Callout.tsx

import React from 'react';
import {C} from './palette';
import {Cam, toScreen} from './Camera';
import {PixelText} from './Label';
import {H, W} from './grid';

const BW = 210;
const PAD = 24;

/**
 * Leader line from a point on the machine out to a label.
 * The end point is clamped inside the frame so labels never fall off screen.
 */
export const Callout: React.FC<{
  at: {x: number; y: number};
  cam: Cam;
  dx: number;
  dy: number;
  lines: string[];
  show: number;
}> = ({at, cam, dx, dy, lines, show}) => {
  const s = toScreen(at, cam);

  const ex = Math.max(PAD, Math.min(W - PAD, s.x + dx));
  const ey = Math.max(190, Math.min(H - 260, s.y + dy));

  const len = Math.hypot(ex - s.x, ey - s.y);
  const angle = (Math.atan2(ey - s.y, ex - s.x) * 180) / Math.PI;

  const left = Math.max(
    PAD,
    Math.min(W - PAD - BW, ex + 12 + BW > W - PAD ? ex - BW - 12 : ex + 12),
  );

  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: show}}>
      <div
        style={{
          position: 'absolute',
          left: s.x,
          top: s.y,
          width: len * show,
          height: 2,
          background: C.accent2,
          transform: `rotate(${angle}deg)`,
          transformOrigin: '0 0',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: s.x - 4,
          top: s.y - 4,
          width: 8,
          height: 8,
          background: C.accent2,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left,
          top: ey - 14,
          width: BW,
        }}
      >
        {lines.map((l, i) => (
          <div key={i} style={{marginBottom: 2}}>
            <PixelText size={i === 0 ? 18 : 16} color={i === 0 ? C.white : C.accent}>
              {l}
            </PixelText>
          </div>
        ))}
      </div>
    </div>
  );
};

>>> END FILE

<<< FILE: src\pixel\Camera.tsx

import {H, W} from './grid';
import {MapPt, SNAP} from './iso';

export type Cam = {cx: number; cy: number; zoom: number};

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/**
 * The camera is applied in JS, not with an SVG viewBox, so every point can be
 * rounded to a whole art pixel. That is the difference between "small drawing"
 * and "pixel art".
 */
export const camMap = (cam: Cam): MapPt => (p) => {
  const x = (p.x - cam.cx) * cam.zoom + W / 2;
  const y = (p.y - cam.cy) * cam.zoom + H / 2;
  return {x: Math.round(x / SNAP) * SNAP, y: Math.round(y / SNAP) * SNAP};
};

/** World point -> pixel position on the final frame. */
export const toScreen = (p: {x: number; y: number}, cam: Cam) => {
  const m = camMap(cam)(p);
  return {x: m.x, y: m.y};
};

>>> END FILE

<<< FILE: src\pixel\Chip.tsx

/**
 * Old flat (non-isometric) CPU drawing. Superseded by Cpu.tsx.
 * Kept as an alias so nothing that imports `Chip` breaks.
 */
export {Cpu as Chip} from './Cpu';

>>> END FILE

<<< FILE: src\pixel\Cpu.tsx

import React from 'react';
import {C} from './palette';
import {asPoints, box, BoxFaces, MapPt, ring, U} from './iso';
import {ORIGIN} from './grid';

type CubeProps = {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  top: string;
  right: string;
  left: string;
  map: MapPt;
  stroke?: string;
};

const Cube: React.FC<CubeProps> = ({x, y, z, w, d, h, top, right, left, map, stroke}) => {
  const f: BoxFaces = box(x, y, z, w, d, h, U, map);
  return (
    <>
      <polygon points={f.left} fill={left} stroke={stroke} />
      <polygon points={f.right} fill={right} stroke={stroke} />
      <polygon points={f.top} fill={top} stroke={stroke} />
    </>
  );
};

/** A flat quad on a horizontal plane, used for engravings and cell pixels. */
const Flat: React.FC<{
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  fill: string;
  map: MapPt;
}> = ({x, y, z, w, d, fill, map}) => (
  <polygon
    points={asPoints(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y + d, z],
        [x, y + d, z],
      ],
      U,
      map,
    )}
    fill={fill}
  />
);

/* ---- model -------------------------------------------------------------
   World units. Board 18 wide, package 10, die 4.6, core 2.05.
   The 26-wide board used to overflow the 720 frame at 1x, which turned every
   push-in into flat green. Do not grow these without checking the home shot.
------------------------------------------------------------------------- */

const BOARD = {s: 9, h: 1.2};
const PKG = {s: 5, h: 2.2, z: BOARD.h};
const LID = {s: 4.3, h: 0.25, z: PKG.z + PKG.h};
const DIE = {s: 2.3, h: 0.45, z: BOARD.h};
const CORE = {s: 2.05, h: 0.12, z: DIE.z + DIE.h};
const CELL_Z = CORE.z + CORE.h;

const CORES: [number, number][] = [
  [-2.15, -2.15],
  [0.1, -2.15],
  [-2.15, 0.1],
  [0.1, 0.1],
];

const PINS = Array.from({length: 9}, (_, i) => -4.4 + i * 1.1);

export const Cpu: React.FC<{explode: number; frame: number; map: MapPt; zoom: number}> = ({
  explode,
  frame,
  map,
  zoom,
}) => {
  // Lifted in world units and scaled by zoom, so the lid always clears the
  // lens. A fixed lift still hangs over the camera at 9x.
  const L = explode * 5 * zoom;

  const cells: React.ReactNode[] = [];
  CORES.forEach(([cx, cy], ci) => {
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        const on = (i * 7 + j * 13 + Math.floor(frame / 3) + ci * 5) % 11 < 3;
        cells.push(
          <Flat
            key={`c${ci}-${i}-${j}`}
            x={cx + 0.06 + i * 0.215}
            y={cy + 0.06 + j * 0.215}
            z={CELL_Z}
            w={0.17}
            d={0.17}
            fill={on ? C.core : C.coreOff}
            map={map}
          />,
        );
      }
    }
  });

  return (
    <g>
      {/* studio platform, drawn as a staircase ring */}
      <polygon points={ring(ORIGIN.x, ORIGIN.y + 54, 300, 172, 96, map)} fill="#0a0d12" />
      <polygon
        points={ring(ORIGIN.x, ORIGIN.y + 54, 272, 155, 96, map)}
        fill="none"
        stroke={C.line}
        strokeWidth={2}
      />
      <polygon
        points={ring(ORIGIN.x, ORIGIN.y + 54, 205, 118, 96, map)}
        fill="none"
        stroke={C.line}
        strokeWidth={2}
        opacity={0.55}
      />

      {/* circuit board */}
      <Cube map={map} x={-BOARD.s} y={-BOARD.s} z={0} w={BOARD.s * 2} d={BOARD.s * 2} h={BOARD.h} top={C.pcb} right={C.pcbSide} left={C.pcbDark} />

      {/* die, sitting in the package cavity */}
      <Cube map={map} x={-DIE.s} y={-DIE.s} z={DIE.z} w={DIE.s * 2} d={DIE.s * 2} h={DIE.h} top={C.dieHi} right={C.die} left="#171d25" />

      {/* four cores */}
      {CORES.map(([cx, cy], i) => (
        <Cube key={i} map={map} x={cx} y={cy} z={CORE.z} w={CORE.s} d={CORE.s} h={CORE.h} top="#0a2a22" right={C.coreOff} left={C.coreOff} />
      ))}

      {cells}

      {/* package + pins float away when exploded */}
      {PINS.map((t, i) => (
        <React.Fragment key={i}>
          <Cube map={map} x={t} y={-5.35} z={0.2 + L} w={0.5} d={0.55} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
          <Cube map={map} x={t} y={4.8} z={0.2 + L} w={0.5} d={0.55} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
          <Cube map={map} x={-5.35} y={t} z={0.2 + L} w={0.55} d={0.5} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
          <Cube map={map} x={4.8} y={t} z={0.2 + L} w={0.55} d={0.5} h={1.0} top={C.pin} right={C.pinDark} left={C.pinDark} />
        </React.Fragment>
      ))}

      <Cube map={map} x={-PKG.s} y={-PKG.s} z={PKG.z + L} w={PKG.s * 2} d={PKG.s * 2} h={PKG.h} top={C.pkgTop} right={C.pkgRight} left={C.pkgLeft} />
      <Cube map={map} x={-LID.s} y={-LID.s} z={LID.z + L} w={LID.s * 2} d={LID.s * 2} h={LID.h} top="#8d97a6" right={C.pkgRight} left={C.pkgLeft} />

      {/* lid detail: bevel, engraved block, corner notch */}
      <Flat map={map} x={-LID.s + 0.35} y={-LID.s + 0.35} z={LID.z + L + LID.h} w={LID.s * 2 - 0.7} d={0.16} fill="#9aa4b2" />
      <Flat map={map} x={-LID.s + 0.35} y={LID.s - 0.51} z={LID.z + L + LID.h} w={LID.s * 2 - 0.7} d={0.16} fill="#6f7a89" />
      <Flat map={map} x={-LID.s + 0.35} y={-LID.s + 0.35} z={LID.z + L + LID.h} w={0.16} d={LID.s * 2 - 0.7} fill="#9aa4b2" />
      <Flat map={map} x={LID.s - 0.51} y={-LID.s + 0.35} z={LID.z + L + LID.h} w={0.16} d={LID.s * 2 - 0.7} fill="#6f7a89" />

      <Flat map={map} x={-1.5} y={-0.9} z={LID.z + L + LID.h} w={3.0} d={0.42} fill="#5f6a78" />
      <Flat map={map} x={-1.5} y={-0.1} z={LID.z + L + LID.h} w={2.1} d={0.24} fill="#6d7887" />
      <Flat map={map} x={-1.5} y={0.32} z={LID.z + L + LID.h} w={2.7} d={0.18} fill="#6d7887" />

      {/* corner notch */}
      <Flat map={map} x={-LID.s} y={-LID.s} z={LID.z + L + LID.h} w={0.7} d={0.7} fill="#3b434f" />
    </g>
  );
};

>>> END FILE

<<< FILE: src\pixel\Hud.tsx

import React from 'react';
import {C} from './palette';
import {PixelText} from './Label';

/** Top-left measurement block, like the reference's "4.308 MS / x400". */
export const Hud: React.FC<{
  value: string;
  unit: string;
  zoom: number;
  count: string;
  show: number;
}> = ({value, unit, zoom, count, show}) => (
  <div
    style={{
      position: 'absolute',
      left: 44,
      top: 52,
      opacity: show,
      transform: `translateY(${(1 - show) * -20}px)`,
    }}
  >
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 12}}>
      <PixelText size={52}>
        {value}
      </PixelText>
      <PixelText size={24} style={{paddingBottom: 8}}>
        {unit}
      </PixelText>
    </div>
    <div style={{marginTop: 8}}>
      <PixelText size={26} color={C.accent}>
        x{zoom.toLocaleString('en-US')}
      </PixelText>
    </div>
  </div>
);

/** Top-right ticking counter. */
export const HudCount: React.FC<{count: string; show: number}> = ({count, show}) => (
  <div
    style={{
      position: 'absolute',
      right: 44,
      top: 60,
      textAlign: 'right',
      opacity: show,
    }}
  >
    <PixelText size={30} color={C.accent2}>
      {count}
    </PixelText>
  </div>
);

>>> END FILE

<<< FILE: src\pixel\Label.tsx

import React from 'react';
import {FONT} from './palette';

/** Every piece of text in the video goes through here, so the font never drifts. */
export const PixelText: React.FC<{
  size?: number;
  bold?: boolean;
  color?: string;
  tracking?: number;
  glow?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({size = 20, bold = true, color = '#eef3f8', tracking = 0, glow = 0, style, children}) => (
  <span
    style={{
      fontFamily: FONT,
      fontWeight: bold ? 700 : 400,
      fontSize: size,
      letterSpacing: tracking,
      lineHeight: 1.3,
      color,
      textShadow: glow ? `0 0 ${glow}px currentColor` : undefined,
      ...style,
    }}
  >
    {children}
  </span>
);

>>> END FILE

<<< FILE: src\pixel\Scale.tsx

import React from 'react';
import {C} from './palette';
import {PixelText} from './Label';

/** Map-style scale bar, bottom left. Changes with the zoom so it stays honest. */
export const Scale: React.FC<{label: string; show: number; width?: number}> = ({
  label,
  show,
  width = 132,
}) => {
  const x = 44;
  const y = 986;

  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: show}}>
      <PixelText size={16} color={C.dim}>
        {label}
      </PixelText>
      <div style={{position: 'relative', marginTop: 6, width, height: 12}}>
        <div style={{position: 'absolute', left: 0, top: 4, width, height: 4, background: C.dim}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 4, height: 12, background: C.dim}} />
        <div style={{position: 'absolute', left: width - 4, top: 0, width: 4, height: 12, background: C.dim}} />
      </div>
    </div>
  );
};

>>> END FILE

<<< FILE: src\pixel\Title.tsx

import React from 'react';
import {C} from './palette';
import {PixelText} from './Label';

/** Centred headline. Second line carries the accent colour. */
export const Title: React.FC<{
  line1: string;
  line2?: string;
  show: number;
  top?: number;
}> = ({line1, line2, show, top = 168}) => (
  <div
    style={{
      position: 'absolute',
      left: 40,
      right: 40,
      top,
      textAlign: 'center',
      opacity: show,
      transform: `translateY(${(1 - show) * 18}px)`,
    }}
  >
    <div>
      <PixelText size={36} tracking={1}>
        {line1}
      </PixelText>
    </div>
    {line2 ? (
      <div style={{marginTop: 8}}>
        <PixelText size={36} color={C.accent} tracking={1}>
          {line2}
        </PixelText>
      </div>
    ) : null}
  </div>
);

>>> END FILE

<<< FILE: src\pixel\Wave.tsx

import React from 'react';
import {C} from './palette';
import {W} from './grid';

/** Clock signal at the bottom. Stretches as the video slows down. */
export const Wave: React.FC<{frame: number; stretch: number; show: number}> = ({
  frame,
  stretch,
  show,
}) => {
  const period = 26 * stretch;
  const phase = frame * 3;
  const pts: string[] = [];

  for (let x = 0; x <= W; x += 6) {
    const on = ((x + phase) % period) < period / 2;
    pts.push(`${x},${on ? 46 : 96}`);
  }

  return (
    <svg
      width={W}
      height={120}
      viewBox={`0 0 ${W} 120`}
      style={{position: 'absolute', left: 0, bottom: 96, opacity: show}}
      shapeRendering="crispEdges"
    >
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke={C.accent2}
        strokeWidth={3}
        opacity={0.9}
      />
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke={C.accent2}
        strokeWidth={9}
        opacity={0.12}
      />
    </svg>
  );
};

>>> END FILE

<<< FILE: src\pixel\Font.ts

import {staticFile} from 'remotion';

let injected = false;

/** Loads the Silkscreen pixel font before anything renders. */
export const loadPixelFont = (): Promise<void> => {
  if (!injected) {
    injected = true;
    const style = document.createElement('style');
    style.textContent = `
@font-face{font-family:'Silkscreen';src:url('${staticFile(
      'fonts/Silkscreen-Regular.ttf',
    )}') format('truetype');font-weight:400;font-style:normal;font-display:block;}
@font-face{font-family:'Silkscreen';src:url('${staticFile(
      'fonts/Silkscreen-Bold.ttf',
    )}') format('truetype');font-weight:700;font-style:normal;font-display:block;}
`;
    document.head.appendChild(style);
  }

  return Promise.all([
    document.fonts.load('400 24px Silkscreen'),
    document.fonts.load('700 24px Silkscreen'),
  ]).then(() => undefined);
};

>>> END FILE

<<< FILE: src\pixel\grid.ts

export const W = 720;
export const H = 1280;

/** 1 art pixel. Everything chunky snaps to this. */
export const PX = 2;

/** Where the machine sits in screen space. */
export const ORIGIN = {x: W / 2, y: 660};

>>> END FILE

<<< FILE: src\pixel\iso.ts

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

>>> END FILE

<<< FILE: src\pixel\palette.ts

export const C = {
  bgTop: '#151b24',
  bgBottom: '#06080b',
  panel: '#0d1117',
  line: '#1c2431',

  accent: '#ffb03a',
  accent2: '#5eead4',

  white: '#eef3f8',
  dim: '#818c9b',

  pcb: '#2b8f66',
  pcbSide: '#14402e',
  pcbDark: '#0f3325',

  pkgTop: '#808b9c',
  pkgRight: '#4d5665',
  pkgLeft: '#333b47',

  pin: '#e0a93f',
  pinDark: '#8f6a1e',

  die: '#232a34',
  dieHi: '#39424f',
  core: '#2fbf8a',
  coreOff: '#0f3b30',

  glow: '#5eead4',
} as const;

export const FONT = "'Silkscreen', monospace";

>>> END FILE
