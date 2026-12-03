# CLAUDE.md — Inside The Machine

Read this before touching anything. It is the whole brief.

## What this is

A YouTube Shorts series of pixel-art "how it works" videos. No voiceover,
no stock footage. A machine is taken apart and the camera crawls into it
while the HUD counts down the scale.

First episode: **a CPU**. One composition, `Machine`, in `src/Machine.tsx`.

Final output: 720x1280, 30 fps, 40 s (1200 frames), music only.

Rendering happens on GitHub Actions, not on the author's PC. The PC only
runs Remotion Studio for preview.

## The one rule that governs every visual decision

**It must look drawn on a pixel grid, not vector art.**

That means:

- Every projected point is snapped to `SNAP` (2 px) — see `src/pixel/iso.ts`.
- The camera is applied in JavaScript (`camMap`), **never** through an SVG
  `viewBox`. A fractional viewBox scale re-introduces antialiasing and the
  whole thing turns smooth. This was already a bug once.
- `shapeRendering="crispEdges"` on the art `<svg>`.
- No `boxShadow`, no CSS `filter`, no `glow`, no gradients on shapes.
  Glow was removed on purpose. Soft light kills the pixel look.
- Curves are polygons: `ring()` samples a circle and the snapping turns it
  into a staircase.

If a change makes an edge look soft, the change is wrong.

## Coordinate system

Isometric, in `src/pixel/iso.ts`.

| Thing | Value | Notes |
|---|---|---|
| `U` | 18 | screen px per world unit |
| `SNAP` | 2 | all output points round to multiples of this |
| `ORIGIN` | 360, 660 | where world (0,0,0) lands on the 720x1280 frame |
| projection | 30° isometric | `x - y` horizontal, `x + y` vertical, minus `z` |

World units are small: the circuit board is `26 x 26` units, the package
`12 x 12`, a core `2.3 x 2.3`. Do not rescale these without rescaling the
camera.

`box(x,y,z,w,d,h)` returns the three visible faces (top, right, left) as
point strings. `Cube` in `Cpu.tsx` paints them.

## File map

| File | Owns |
|---|---|
| `src/Machine.tsx` | The timeline. `STAGES` = camera, HUD text, title, callouts. Edit here for pacing and copy. |
| `src/Root.tsx` | Composition size and duration. 720x1280 / 30fps / 1200. |
| `src/pixel/Cpu.tsx` | The machine itself. Board, package, pins, die, cores, transistor cells, explode. |
| `src/pixel/iso.ts` | Projection, `box`, `ring`, snapping. Change only with care. |
| `src/pixel/Camera.tsx` | `Cam` type, `lerp`, `camMap`. |
| `src/pixel/palette.ts` | All colours. Nothing hardcodes a hex outside this file except one-off greys in `Cpu.tsx`. |
| `src/pixel/Hud.tsx` | Top-left value + zoom multiplier, top-right counter. |
| `src/pixel/Title.tsx` | Two-line headline, second line accented. |
| `src/pixel/Callout.tsx` | Leader line + label, clamped inside the frame. |
| `src/pixel/Wave.tsx` | Bottom clock signal. Stretches as the shot slows down. |
| `src/pixel/Bits.tsx` | Electrons running along the board traces. |
| `src/pixel/Label.tsx` | `PixelText` — every string goes through it. |
| `src/pixel/Font.ts` | Injects Silkscreen via `@font-face`, held by `delayRender`. |
| `src/pixel/Chip.tsx` | Legacy alias re-exporting `Cpu`. Nothing should import it. |

## How to change things

Pick the smallest file that owns the thing.

- **Words, numbers, timing, camera moves** → `STAGES` in `src/Machine.tsx`.
- **A new body part of the chip** → `src/pixel/Cpu.tsx`.
- **Colour** → `src/pixel/palette.ts`.
- **A new overlay element** (gauge, bar, scale bar) → new file in
  `src/pixel/`, mounted in `Machine.tsx`.

`STAGES` entry shape:

```ts
{
  at: 380,                  // frame the camera arrives
  cam: {cx, cy, zoom},      // cx/cy are screen px, zoom is a multiplier
  value: '3', unit: 'NM',   // top-left HUD
  title: 'THE LID LIFTS',   // top-centre headline
  title2?: 'SECOND LINE',   // accent coloured
  count: 'ONE DIE',         // top-right counter
  callouts: [{x, y, z, dx, dy, lines: ['LABEL', 'sub line']}],
}
```

`x,y,z` are world units (where the leader line starts). `dx,dy` are screen
px offsets for the label. The camera moves over the 45 frames before `at`.

## Two traps that already bit us

1. **`viewBox` zoom makes it smooth.** Use `camMap`. Never reintroduce
   `viewBoxFor`.
2. **The exploded lid has to lift by `explode * 4 * zoom`.** A fixed world
   lift still hangs over the lens at 9x and fills the frame with a grey
   slab. It is in `Cpu.tsx` and it is not a magic number to tidy away.

## Facts

On-screen claims must be true. Current set, all checked:

| Shown | Reality |
|---|---|
| 5.0 GHZ | typical desktop boost clock |
| 1,700 CONTACTS | LGA1700 has 1,700 contact pads (pads, not pins) |
| 3 NM | current mainstream process class |
| 4 CORES | simplified, real chips have more |
| 0.2 NS | 1 / 5 GHz exactly |
| 3 BILLION | order of magnitude for a modern die |

Never invent a transistor count. They range 2–30 billion depending on chip.

## Handoff protocol

Sonnet writes, this repo receives. Two acceptable reply shapes:

**A — instructions.** A numbered list, each item naming the file and the
exact function/block, plus the new value. Cheapest, least risk.

**B — full file.** A complete replacement for one file, path in the first
line. Acceptable for `Cpu.tsx` or `Machine.tsx` rewrites.

Either way, say which files change and why in one line each. Do not paste
diffs against files you have not been shown.

## Commands

```bash
npx tsc --noEmit                       # typecheck, must be silent
npx remotion still Machine out/x.png --frame=900   # one frame, ~20 s
npm run dev                            # preview, author runs this
```

Never run a full render locally. That is what the workflow is for.

## Status

See `STATUS.md` for what is finished, what is in flight, and what is blocked.
