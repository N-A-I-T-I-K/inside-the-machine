# Handoff: using Claude (web, free plan) on this project

Claude on claude.ai cannot open your folder. So the folder has to come to it.

## Every session

1. Double-click `pack.cmd` in this folder. It rewrites `PACK.md`.
2. Open a **new** chat at claude.ai (old chats have stale files).
3. Attach `PACK.md`. If the upload is refused, open it in Notepad, Ctrl+A, Ctrl+C, paste.
4. Attach 1–2 stills from `out\` so it can see the pixels. Code alone does not show the look.
5. Paste the prompt below.

## The prompt

```
You are taking over a Remotion project: pixel-art "Inside The Machine" shorts.
PACK.md contains the real current files. Read CLAUDE.md first, then STATUS.md,
then the source. The pack is authoritative. Ignore anything you recall about a
project called "my-shorts-studio" or .bat files; that is a different project.

Hard rules:
- 720x1280, 30fps, 1200 frames. Pixel art: hard pixel edges only.
- Never use SVG viewBox for zoom (fractional scale causes antialiasing).
- Never round coordinates to 1 decimal. Never add blur, glow or boxShadow.
- No narration, no voice. Music only.
- Do not tell me to run npm install, remotion render, or the dev server. I run those.

My task: <one or two sentences>

Reply with the complete replacement file(s), not a diff. Say which path each one
goes to. Do not rewrite files I did not ask about.
```

## Then

Save the reply's files over the old ones, double-click `pack.cmd` again, and
repeat in a fresh chat if needed.

## Why not the chat export

The exported transcript is mostly the other project and my own wrong turns. It
makes Claude argue with itself. `PACK.md` is only what is true right now.
