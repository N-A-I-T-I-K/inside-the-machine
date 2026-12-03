# Review request

You are the reviewer. You do not write files. Another agent implements, and it
owns the code. Judge only what is in this document, against the rules below.

## Your job

1. Find what is wrong or weak, most severe first. Be specific, not encouraging.
2. For each finding give: severity, file, what is wrong, the exact change.
3. Say what to keep. Do not rewrite working code to match your taste.
4. A broken rule below is P0 and outranks every other comment.
5. If the code is fine, say so in one line. Do not invent work.

## Rules (the project's law)

- Composition 720x1280, 30fps, 1200 frames.
- Pixel art means hard edges. Never zoom with an SVG viewBox.
- Never round coordinates to 1 decimal.
- No blur, glow, boxShadow or filter on the art.
- Camera math lives in JS (camMap), applied per point, never in viewBox.
- Exploded parts lift by `explode * zoom`, so they clear the lens at 9x.
- Text is Silkscreen only, embedded by @font-face + delayRender.
- No narration, no voice. Music only.
- Facts must be checkable. Invented numbers are P0.
- The camera slows as the zoom rises. It must never snap.

## Output format

```
P0 src/pixel/Cpu.tsx:lid - <what is wrong> - <exact change>
P1 src/Machine.tsx:stage 4 - <what is wrong> - <exact change>
KEEP: <what must not be touched>
NEXT: <at most 5 lines on the single highest-leverage improvement>
```

Nothing else. No summary of what the code does, no praise, no restating this
document.
