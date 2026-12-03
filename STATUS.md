# STATUS

Last updated: 2026-12-03

## Goal

Pixel-art "how it works" shorts. Machine cutaway, camera crawls in until one
part is bigger than the screen, HUD counters, leader-line callouts, clock
waveform at the bottom, music only. Rendered on GitHub, not locally.

Episode 1: CPU. Series name: **Inside The Machine**.

## Decisions and why

| Decision | Why |
|---|---|
| Fresh Remotion project, not a copy of `D:\my-shorts-studio` | The old project is a voiceover pipeline. Sharing it would drag in Story/Short/Captions machinery that has no role here. |
| 720x1280, 30 fps, 1200 frames | Matches the two reference videos exactly. Any other size means non-integer upscaling, which softens pixels. |
| Isometric SVG polygons, not CSS 3D | CSS 3D transforms are sampled at final resolution. A `rotateX` cube has smooth edges no matter what you do. Polygons with snapped integer coordinates stay hard. |
| Camera transform in JS, not `viewBox` | Same reason. `viewBox` scale is fractional, so it antialiases. This was tried first and produced a smooth render. |
| Silkscreen (OFL) as the only font | Pixel font, two weights, self-hosted in `public/fonts`. No network dependency during render. |
| `explode * 4 * zoom` lift for the lid | A fixed lift leaves the lid hanging over the camera at 9x. |
| Snapping at `SNAP = 2` | 360 art pixels across 720. Chunky without destroying the pin detail. |

## Done

- Project scaffolded, `git init -b main`, one commit `bee9c9d`.
- `npm install` done (246 packages). `esbuild` postinstall is still pending
  approval — Remotion works without it so far.
- Silkscreen Regular + Bold downloaded into `public/fonts/`.
- Both reference videos analysed frame by frame (saved in
  `C:\Users\HP\AppData\Local\Temp\opencode\ref\`).
- Full v1 rebuild to match the references:
  - isometric projection + snapping (`iso.ts`)
  - JS camera (`Camera.tsx`)
  - isometric CPU with board, package, gold contacts, die, 4 cores,
    transistor cells, explode (`Cpu.tsx`)
  - HUD, title, callouts, clock wave, electrons
  - 6-stage timeline with slow-mo clock (`Machine.tsx`)
- Pixel edges verified by still renders at frames 60, 420, 900.
- Upload pack written: playlist title/description, episode naming format,
  tags, thumbnail direction, fact table (`UPLOAD.md`).

## In flight

- Composition polish. Home shot (frame 60) is correct but sits low with dead
  space at the bottom; the fix in progress is the always-on clock waveform
  and `ORIGIN.y` moved 700 → 660.
- Deep-zoom readability. At 9x the die fills the frame and the four cores
  crowd each other. Cells may need more contrast and the camera may need to
  centre on a single core rather than the die.

## Blocked

1. **GitHub repo does not exist.** `gh` CLI is not installed on this machine,
   so the repo has to be created in the browser, then its URL given to set
   `origin` and push. Until then nothing renders on Actions.
2. **No music.** Needs a royalty-free track at `public\music\track.mp3`.
   The workflow expects it; audio is what the pacing will be cut to.

## Next

1. Finish composition fixes, re-verify with stills.
2. Commit and push once the repo URL exists.
3. First Action run: confirm the render produces 720x1280 and that the font
   loads in the CI container (this is the one thing that can silently break
   off-machine).
4. Cut a rough 40 s render with music and judge pacing.
5. Episode 2: jet engine, same skeleton, new `Cpu.tsx` equivalent.

## Environment

- Node 26.14.0, npm 11.21.3, git 2.56.1
- Windows, PowerShell. `gh` absent. ffmpeg/ffprobe 9.1 present.
- Repo path: `D:\youtube channel`
