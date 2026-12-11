# Reference Video Analysis — "How Does A Drill Work?" (@engineeredwithin1)

> Purpose: complete, cross-checked breakdown of the reference video so the same theme can be
> applied to Inside The Machine (Episode 2: Engine). Nothing in the project was changed yet.
>
> Method (how this was verified — not just "watched"):
> - ffprobe: container/codec facts
> - 56 full-resolution frame samples (every 0.5 s) + all 840 frames at 180x320 for motion statistics
> - Programmatic palette extraction, pixel run-length measurement, silhouette step measurement,
>   text stroke measurement, per-frame color counts (all with Python/PIL/numpy)
> - Audio DSP: RMS loudness curve, spectral-flux onset detection (156 onsets), IOI histogram,
>   7-band spectral energy over time, climax-window search, loop self-similarity check
> - ASR (speech recognition) over the full soundtrack: returned empty -> no narration
> - VLM frame-by-frame descriptions of 16 key frames + 6 zoomed 3x crops
> Every number below is a measurement or a VLM reading; where they disagree, both are noted.

---

## 1. Hard technical facts

| Property | Value |
|---|---|
| Resolution | 720 x 1280 (9:16) |
| Frame rate | 30 fps |
| Duration | 28.012 s (840 frames) |
| Video codec | H.264 High profile, yuv420p, bt709, ~2.67 Mbps |
| Audio | HE-AAC, 48 kHz, stereo (but effectively mono: side/mid energy = 0.015) |
| On-screen narration | NONE (ASR returned empty — all narrative is on-screen text) |
| Music tempo | 120 BPM (onset clusters at 0.123 s and 0.251 s = 16th/8th notes at 120 BPM) |
| Audio climax | loudest 1 s window starts t = 19.50 s (frame 585) |
| Audio restarts/loops | none detected (first-4s vs all-later-4s spectral similarity 0.99+) |

## 2. The core narrative device (the thing that makes this video work)

A **powers-of-two speed ladder**. The drill really runs at **15,360 rpm the entire time**
(15,360 rpm = exactly 256 rps = a power of two, chosen so that halving lands on musical rates).
The video never changes the machine's real speed — it changes the **slow-motion factor**:

| Slow-mo factor (pill) | Displayed motor RPM | Chapter content |
|---|---|---|
| REAL SPEED | 15360 | Opening wide shot, drill driving a screw into a golden beam |
| 4x SLOWER | 03840 | Close-up: chuck + screw + thread detail |
| (counter glitches) | 0X9X0 scrambled | "TOO FAST TO SEE" — white flash transition |
| 512x (implied) | 00030 | Ch.1 motor internals: magnet N/S, copper coils, field lines |
| 256x (implied) | 00060 | Ch.2 "WHY GEARS?" — pinion gear exploded view |
| 128x SLOWER | 00120 | planetary gearbox, ring/planet/sun gears labeled |
| 64x (implied) | 00240 | Ch.3 "WHY THE NUMBERS?" — coil drum, torque ring numbers |
| 32x SLOWER | 00480 | torque clutch: spring, "TIGHTER SPRING = MORE FORCE" |
| ... | 00960 | Ch.4 "WHAT HOLDS THE BIT?" — chuck jaws |
| 8x SLOWER | 01920 | "ALL TOGETHER" — full reassembly, glowing chuck |
| 4x SLOWER | 03840 | Ch.5 "WHAT POWERS IT?" — trigger / chip / battery cutaway |
| 2x (implied) | 07680 | X-ray finale: whole drill translucent, all systems visible |
| REAL SPEED | 15360 | "256 TURNS A SECOND" — blazing bit, screw driven home, end card |

Key mathematical identity (verified from on-screen values): **displayed RPM x slow-factor = 15,360 always**.
Chapter transitions land every **4.00 s** (f113 3.77s, f233 7.77s, f353 11.77s — exactly 2 bars @ 120 BPM),
each marked by a white flash cut (measured: brightness spikes +12 to +40 at f90, f113/115, f233, f353, f750, f762, f779, f818).

The finale uses a strobe burst: flashes at f749 (24.97s), f762 (25.40s), f779 (25.97s), then the end-card
pop at f818 (27.27s).

## 3. Complete timeline (frame-accurate where measured)

| Time | Frames | What happens (cross-checked VLM + motion stats + audio) |
|---|---|---|
| 0.0-1.0 | 0-30 | Dark navy wide shot (brightness 64). Full drill 3/4 view driving a screw into a golden girder. Title plaque "HOW DOES A DRILL WORK?" ("DRILL" in red), red banner "15,360 RPM: FASTER THAN F1", HUD active. Glow + arc sparks at contact point. Heavy motion (avg diff 14.8). |
| 1.0-2.5 | 30-75 | Cut to close-up "4x SLOWER": silver chuck, screw with thread ridges, girder face. Brightness ~100. |
| 2.5-3.0 | 75-90 | "TOO FAST TO SEE" plaque replaces title; RPM LCD glitches/scrambles; screw motion-blur smears; **white flash cut at f90 (3.00s)**. |
| 3.8 | f115 | Second flash (chapter-1 entry). |
| 4.0-7.7 | 120-230 | Ch.1 "TOO FAST TO SEE" (badge 1): front-on motor cutaway — red N / blue S magnet blocks, copper coils, silver shaft, dotted white field-line arcs, big bloom on coils. RPM counter climbs 30 -> 60. Loudness build resumes (-17.8 dB trough at t=2 to -13.3 at t=6). |
| 7.77 | f233 | **Flash cut** -> Ch.2. |
| 8.0-11.7 | 240-350 | Ch.2 "WHY GEARS?" (badge 2): side profile, exploded pinion gear floating right of drill; then "128x SLOW" + "PLANETS" callout, full planetary gearbox (ring/planets/sun/carrier). Brightness spikes at f240 (8.0s). |
| 11.77 | f353 | **Flash cut** -> Ch.3. Brightness spike f360 (12.0s). |
| 12.0-14.5 | 360-435 | Ch.3 "WHY THE NUMBERS?" (badge 3): exploded drivetrain strung horizontally; coil drum with numbered yellow band; output shaft. |
| 14.5-17.5 | 435-525 | Ch.3b "32x SLOWER": torque clutch close-up — blue spring coils dithered, red copper coils, yellow numbered ring "2 3 4 5", "TIGHTER SPRING = MORE FORCE" sub-banner, "FORCE 4" callout with mini bar-graph. Darkest section of the video (brightness 48-56 at t=17-19 — the deeper inside, the darker). |
| 17.5-19.0 | 525-570 | Ch.4 "WHAT HOLDS THE BIT?" (badge 4): chuck jaws; then "ALL TOGETHER" banner (no badge): full drill reassembles, glowing white-orange orb at chuck, RPM 1920, "8x SLOWER". |
| 19.5 | f585 | **Audio climax** (loudest 1 s window). Ch.5 "WHAT POWERS IT?" (badge 5): deepest cutaway — motor windings, red/yellow/green/black wiring, green PCB with LED, six blue battery cells, drill biting a steel/wood beam under load. Warm radial shockwave rings at impact point; golden I-beam; warm-vs-cool split lighting. |
| 20.5-23.5 | 615-705 | Ch.5 continues with callouts "TRIGGER" and "CHIP" (cream tags with colored left bar + white leader line), "4x SLOWER", RPM 3840, battery cells glow white from within. |
| 23.5-25.0 | 705-750 | X-RAY FINALE: whole drill becomes translucent (faint yellow outline); motor windings, gear train, wires, PCB, cells all visible at once. "REAL SPEED" white bubble letters lower-left. RPM 7680. Brightness rising (94). |
| 25.0-27.3 | 750-818 | **Strobe finale**: flashes at f749, f762, f779. Bit blazing white-hot, sparks, "REAL SPEED" yellow plaque, RPM 15360, banner "256 TURNS A SECOND" (with spin-blur on the "0"), motion-blur dither streaks on the chuck. Brightness peaks 138 at t=26. Heaviest motion of the whole video (avg diff 20-22/s). |
| 27.3-28.0 | 818-840 | END CARD: fully-assembled (non-x-ray) drill screws the channel's sign into place. Sign: gold 3D letters "FOLLOW...", red ribbon "FOR MORE", white CTA text, round red/white/blue gear logo. Flash pop at f818. |

Brightness arc (measured): 64 (open) -> 98-100 (exterior scenes) -> 75-83 (cutaway chapters) ->
48-49 (deepest interior, t=17-19) -> 64-73 (climax) -> 94-138 (finale). The video literally darkens
as the camera goes deeper inside, then blazes back for the reveal.

## 4. HUD system (every element, all persistent top-of-frame)

| Element | Position | Style (measured + VLM) |
|---|---|---|
| Speed pill ("REAL SPEED" / "4x SLOWER" / "128x SLOW" / "8x SLOWER") | top-left (~x=25-200, y=145-185) | cream/white pixel-serif text in a gold-bordered pill, sometimes red-yellow gradient fill; swaps value each chapter; brief "empty underline" state during transitions |
| "MOTOR RPM" badge | top-right (~x=470-660, y=30-80) | small dark pixel caps on yellow badge, label "MOTOR" above "RPM" |
| RPM counter | inside badge | 7-segment LCD: dark digits on mint-green panel; 5 digits ("15360"), zero-padded ("00480"); glitches/scrambles when "too fast"; measured digit cell ~12x33 px |
| Lightning bolt icon | right of counter | small yellow pixel bolt (energy motif) |
| Channel watermark | under RPM badge | tiny white/dark pixel text "@ENGINEEREDWITHIN1" |
| Equalizer bar graph | top-center (~x=235-445) | 11-14 vertical silver/white cylinder bars on dark navy tray, one bar highlighted white; grows with RPM; gold baseline rule |
| Chapter banner | upper-center (~y=200-320) | cream panel (#F2ECD9 / #F5EFE0), gold border, diagonal yellow/black hazard stripes at the ends; large dark-navy slab-serif pixel caps; the keyword colored red ("DRILL" #C43A2E); red circular chapter badge with white numeral (1-5) at its left corner |
| Sub-banner | below chapter banner | same kit, orange-red bold text ("TIGHTER SPRING = MORE FORCE", "15,360 RPM: FASTER THAN F1") |
| Part callouts | next to parts | cream tag, colored left edge stripe, dark pixel caps ("TRIGGER", "CHIP", "PLANETS", "FORCE 4"), thin 1px white leader line from a white square node to the part; sometimes a mini bar-graph or big number chip |
| On-product labels | printed on the machine | "ENGINEERED WITHIN 1" on the yellow body; "18V" on the battery label; torque numbers "2 3 4 5" rotated to follow the ring's perspective |

## 5. Typography system (3 tiers)

1. **Banner caps** — chunky SLAB-SERIF pixel font (visible serif slabs on letterforms), large
   (cap height ~40-60 px), dark navy #2B2233 or dark red on cream. Measured stroke runs cluster at
   2/5/10 px (thin-but-heavy display face, NOT Silkscreen — Silkscreen is sans).
2. **Small pixel caps** — HUD labels, callouts, watermark, pills (mimics Silkscreen-class fonts).
3. **LCD digits** — 7-segment digital readout, mint-green panel, zero-padded, glitchable.
   All text is ALL-CAPS. No lowercase anywhere.

## 6. Pixel-art style (measured, the important part)

- **Effective pixel density: ~1 px, not 2 px.** Silhouette edge steps measured at 1-2-3 px mixed;
  flat-region run-length mode = 1 px; sparks are 1-3 px particles; wires are 1 px lines.
  At 720x1280 this reads as fine, high-detail pixel art. (Our project's SNAP=2 produces art 2x coarser
  than this reference.)
- **Cel-shading with hard cells:** every part has a base color + one highlight band + one shadow band,
  hard-edged, light consistently from **upper-left** (VLM confirmed in every scene).
- **Dithering:** checkerboard dither on dark housings (measured "checkerboard dithering" in navy ring,
  1-2 px), dithered ramps on gear teeth and coil shading.
- **Genuine soft glow/bloom:** NOT pixel-pure. White->pale-yellow radial halos on coils, chuck orb,
  bit tip, battery cells; 4-point star streak on gear hub; sun-like bloom swallowing centers.
  Evidence: 53,000-125,000 unique colors per frame (flat-palette art would have hundreds);
  sustained soft ramps measured in the glow zone. This is modern "pixel art + bloom" compositing.
- **Motion smear:** spinning parts get translucent white/yellow arc streaks and stacked smear ghosts
  (screw threads, chuck). Implemented as alpha-faded streak layers, not strict pixel cells.
- **X-ray mode:** finale renders the whole machine translucent (faint yellow outline, internal parts
  at reduced contrast visible through the shell).
- **Outlines:** strong black/dark-navy outlines on the machine and banners; HUD tiles have gold borders
  and dark outline separation from art.

## 7. Palette (measured from pixels, quantized to 8-step)

Background/base (34.5% of ALL pixels): **#081028** deep navy; siblings #101028, #201028, #080828, #202038.
Cream/white kit: **#F8F8F8, #F8F8E8, #F8F0D0, #F2ECD9**. Gold/amber: **#F8D860, #F8C018, #D89008, #D09820, #E0AC38**.
Steel blues: **#383858, #303850, #98A0C0, #585880**. Copper/rust: **#884828, #D08840, #C4796B**.
Accent reds: **#C43A2E / #C93A2E / #D93B2B, #E05A4A**. LCD mint: **#7BE0A8** (VLM read, verify when remaking).
Scheme: dark navy world + warm amber/gold machine + cream HUD kit + red accents + cool steel blues —
a strict warm-vs-cool split (cool navy left/field, warm gold action side) at the climax.

## 8. Effects inventory (complete)

| Effect | Where | Behavior |
|---|---|---|
| Contact-point glow | bit vs workpiece | white core, cream->amber halo, radial; biggest at finale |
| Impact shockwave rings | drilling contact | warm brown radial rings expanding |
| Arc spark particles | around contact | 1-3 px orange squares drifting down-left |
| Spark square burst | flashes | white full/near-full frame flash, 1-2 frames, on chapter beats and finale strobe |
| Coil/energy bloom | coils, hubs, cells, LED | soft radial white->pale-yellow halo, 4-point star streak variant |
| Rotation field lines | rotor, gears | dotted white arcs/circles sweeping around rotating parts |
| Rotation guide ellipse | chuck assembly | faint white outline ellipse |
| Motion smear streaks | spinning screw/chuck | translucent white/yellow arcs, dithered blur lines |
| Counter glitch | RPM LCD | digits scramble/half-form during "too fast" |
| White ring flash | torque ring pointer | circular stroke pulse |
| Vignette/glow rings | around contact on girder | dark concentric rings |

Camera grammar: static or slowly drifting 3/4 views; hard CUT + white flash on every chapter beat
(every 4 s); exploded assemblies float parts beside the machine; pull-back reveal for "ALL TOGETHER";
push-in dives between chapters; final pull-back to wide for the end card. No easing gimmicks — cuts are hard.

## 9. Audio design (measured)

- **No narration at all** (ASR empty). Sound = music + machine SFX only ("satisfying sounds" genre).
- **Tempo: 120 BPM** constant; events quantized to 8th (0.25 s) and 16th (0.125 s) grid.
- **Structure:** intro burst (dense 16ths t=0-0.5) -> trough t=2 (quietest, -17.8 dB) -> layers build
  each chapter; new spectral energy at t=8 (mids), t=18-22 (himid+hi = climax layers), t=24-26 (finale).
  **Climax: t=19.5 s** (loudest window). No restart, no loop (self-similarity 0.99+ throughout).
- **SFX tick rate doubles with the RPM ladder** (IOI clusters 0.25 s in 30-rpm chapters, 0.123 s in
  faster ones) — the slowed mechanism's own cadence is audible and musical. Sub/bass (thump) strong
  throughout = the "engine heartbeat". High band >12 kHz always low (-16 to -28 dB): dark, warm mix.
- Effectively **mono** (side/mid 0.015) — no stereo spectacle; loudness comes from layering, not width.
- Flash cuts land ON musical events (f90/f113/f233/f353/f750/f762/f779 all coincide with onsets).

## 10. Copy feasibility — what transfers and what must NOT be copied verbatim

Everything structural can be replicated with our pipeline: the speed-ladder narrative, chapter banner
kit, HUD grammar, palette, dithering, callout system, flash-cut pacing, audio design rules, end-card gag.
These are unprotectable style/grammar elements, and this genre is well established.

Do NOT copy verbatim: the creator's art assets (the drill sprites), their banner wording ("FASTER THAN F1",
"256 TURNS A SECOND" as applied to a drill), their handle/branding, or their exact end-card. We apply the
grammar to OUR engine with OUR numbers (which are real: 1998 cc, 6000 rpm, 1-3-4-2, 300 Nm, etc.).

## 11. Conflicts with our current hard rules (honest list)

| # | Reference does | Our current rule | Conflict |
|---|---|---|---|
| 1 | Real soft glow/bloom, gradients, alpha smears | Rule 3: no blur/filters/glow, crisp pixels only | DIRECT conflict — the reference's signature look is the bloom |
| 2 | ~1 px effective pixel density | Rule 1: SNAP=2 | Reference is 2x finer than our output |
| 3 | Slab-serif banner font + LCD digits + small sans (3 tiers) | Rule 4: Silkscreen only | Banner font is distinctly serif; Silkscreen cannot imitate it |
| 4 | Hard cuts + white-flash transitions every 4 s | camMap continuous camera (current Episode 2 = 13 continuous stages) | Pacing grammar differs; both can coexist but reference is cut-driven |
| 5 | Chapter narrative with numbered badges, banners per chapter | Current Episode 2 has one continuous HUD + stage labels | Presentation grammar differs |
| 6 | Machine rendered as flat-shaded detailed sprites with bloom | our current rect-stack "boxes" (user's complaint) | Reference proves the fix direction: authored sprite art |

## 12. Setup-change options: pros, cons, clearance verdicts

### Change A — Amend "no glow" to "baked-glow sprites allowed"
Allow glow ONLY as pre-rasterized PNG sprite assets (baked radial gradients with alpha) placed like any
other sprite. No runtime CSS/SVG filters, no live blur.
- Pros: matches the reference's signature look almost exactly; keeps render deterministic; works on
  GitHub Actions unchanged; pixel discipline survives everywhere except intentional bloom sprites.
- Cons: amends an iron rule; hand-authoring 6-10 glow sprite variants (orb, halo, star streak, smear arc)
  is extra asset work; purists lose strict flat-pixel guarantee.
- **Clearance: HIGH.** This is the single change with the biggest visual payoff and no pipeline cost.
  The alternative (dithered ring "fake glow") will NOT reach the reference look — measured unique-color
  counts prove the reference uses true gradients.

### Change B — Pixel density: render at 2x (1440x2560, SNAP=2 = 1px effective) or SNAP=1 at 720p
- Pros: matches the reference's measured 1 px detail (finer silhouettes, 1-3 px sparks, readable small text).
- Cons: all existing Episode 2 sprites must be re-authored at 2x resolution (4x the cells);
  Episode 1 (frozen, SNAP=2 at 720p) would look coarser next to Episode 2; Actions render time up
  (more pixels, still fine).
- **Clearance: MEDIUM.** Strongly recommended for Episode 2+ going forward (new assets only), but do
  NOT retro-touch Episode 1. Decide before re-authoring the part sprites (Fix 1) or the work is done twice.

### Change C — Add a second banner font + LCD digit font
- Pros: reference's 3-tier typography is a core part of its polish; Silkscreen alone reads "HUD-only".
- Cons: amends the Silkscreen-only rule; must pick fonts that ship in the repo (bundled woff2) —
  candidates: a slab-serif pixel face for banners (e.g. a licensed bitmap-style slab serif) + a
  7-segment/LCD face for counters.
- **Clearance: HIGH.** Low cost, big polish gain, no pipeline impact.

### Change D — Rebuild Episode 2 narrative around the speed-ladder
Chapters with numbered badges ("1 PISTONS", "2 CRANK", "3 VALVES", "4 TURBO", "5 ALL TOGETHER"),
flash cuts every 4 s on musical bars, "100x SLOWER"-style pills, glitch counter, x-ray finale,
"ALL TOGETHER" reassembly, end-card gag.
- Pros: this is the reference's actual storytelling engine, and it fixes the user's "music doesn't sync
  with the machine" complaint by construction: 6000 rpm 4-cyl = 200 power strokes/s; at 100x slow-mo
  strokes land at 2 Hz = exactly 120 BPM on the beat. Pills: REAL SPEED -> "TOO FAST TO SEE" ->
  100x -> 64x -> 32x -> 16x -> 8x -> 4x -> ALL TOGETHER -> X-RAY -> REAL SPEED.
- Cons: significant rewrite of timeline.ts + EngineScene.tsx + Gauges.tsx (stages become chapters);
  the 50 s / 1500 f duration can stay (12 chapters x 4 s = 48 s + 2 s tail).
- **Clearance: HIGH** — but it is the biggest scope item; should be THE plan for the next run, replacing
  the current 13-stage continuous camera grammar with the chapter grammar (or hybrid: continuous camera
  within each 4 s chapter, hard flash cuts between chapters).

### Change E — Music: rebuild as 120 BPM beat-locked chapter piece
- Pros: reference formula is proven: constant 120 BPM, layers add per chapter, SFX tick rate doubles
  with the RPM ladder, climax at the x-ray/finale, no loops.
- Cons: replaces the current music bed; synth work in scripts/synth_music.py; must commit new stem.
- **Clearance: HIGH.** Already half-agreed (the Fix 2 in the context prompt); the reference analysis
  now specifies the exact structure (bar count, layer entry points, tick-to-RPM mapping).

### Change F — Keep everything as-is and only fix the sprites
- Pros: no rule changes.
- Cons: will NOT look like the reference (no bloom, coarser pixels, no chapter grammar); user has
  effectively already rejected this path ("objects feel like boxes", "music not in sync").
- **Clearance: it works, but it misses the goal.**

### Recommended package for the next run
A + B + C + D + E together, applied to Episode 2 only (Episode 1 untouched). B is decided FIRST
(before sprite re-authoring). This matches the reference theme at every measured level while keeping
the Remotion + GitHub Actions pipeline, the real-data discipline, and the JS camera (chapters can
still be camMap keys — hard cuts are just instantaneous camMap transitions + white flash frames).

## 13. Episode 2 mapping cheat-sheet (engine -> reference grammar)

| Reference device | Engine equivalent (real data from timeline.ts) |
|---|---|
| 15,360 rpm constant motor | 6,000 rpm peak (or make redline 6,144 rpm for perfect powers of two) |
| "256 TURNS A SECOND" banner | "100 REVOLUTIONS A SECOND" (6000/60) or "200 EXPLOSIONS A SECOND" (4-cyl strokes) |
| Speed ladder 2x/4x/.../128x | Slow-mo 100x/64x/32x/16x/8x/4x/2x -> idle 750 rpm scenes at 8x, idle at REAL SPEED |
| Commutator tick SFX doubling | Ignition thumps: 200/s at real speed; at 100x = 2 Hz = 120 BPM on-beat |
| Ch.1 magnet/coils | Ch.1 PISTON + CRANK (1-3-4-2) |
| Ch.2 planetary gears | Ch.2 VALVES + CAM (cam at 1/2 crank) |
| Ch.3 torque numbers | Ch.3 FUEL + INJECTION (250 bar DI, 9.5 mm lift) |
| Ch.4 what holds the bit | Ch.4 TURBO + EXHAUST (1.2 bar boost, 900 C EGT) |
| Ch.5 what powers it | Ch.5 COOLING + LUBRICATION (95 C) |
| ALL TOGETHER reassembly | Full engine x-ray, all systems glowing |
| End card screwed into place | Engine "bolts together" the Inside The Machine logo + FOLLOW FOR MORE CTA |

---

## 14. Verification gaps (what was NOT verified, for honesty)

- Exact font names/creators of the banner/LCD faces (identified by shape, not by name).
- Whether the source was rendered at 720p with 1px art or at 1440p with 2px blocks then downscaled
  (both fit the measurements; delivery-relevant answer is the same: 1px effective).
- The reference's exact music instrumentation (instrument identity inferred from band energy only).
- VLM hex readings are approximate (+-8 per channel); palette hexes from the Python sampler are exact
  for the frames sampled (yuv420p re-encoding shifts colors slightly from the original render).
