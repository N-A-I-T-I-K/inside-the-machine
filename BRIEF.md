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
