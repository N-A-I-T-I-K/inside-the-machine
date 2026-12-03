# Handoff: using Claude (web, free plan) on this project

Claude on claude.ai cannot open your folder. So the folder has to come to it.

## Option 1: one link (no upload, no paste)

Everything Claude needs is in one public file:

```
https://raw.githubusercontent.com/N-A-I-T-I-K/inside-the-machine/main/PACK.md
```

Paste that URL in the chat with the prompt below. If Claude says it cannot open
the page, use option 2. The link only works for the **main** branch, so run
`push.cmd` before you send it.

## Option 2: attach the file

Double-click `pack.cmd`, then attach `PACK.md` to the chat. If the upload is
refused, open it in Notepad, Ctrl+A, Ctrl+C, paste.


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
