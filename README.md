# Army Commander

A high-end **scrollytelling** website where scrolling scrubs a cinematic film
frame-by-frame on an HTML5 canvas, **pausing on six story beats** so you can
admire each moment of the army commander's arc — from the gathering host to the
sword raised in victory.

> Steel, fog, and a crimson plume — from the first horn to the last light.

## Repository layout

| Path | What it is |
| --- | --- |
| [`commander-site/`](commander-site) | The Next.js 14 app (the website). See its [README](commander-site/README.md). |
| `0615 (2)_1_chf3 (1).mp4` | Source film the image sequence was extracted from. |
| `commander-site/public/frames/` | 331-frame image sequence used for scroll scrubbing. |

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · HTML5 Canvas

## Run

```bash
cd commander-site
npm install
npm run dev      # http://localhost:3000
```

See [`commander-site/README.md`](commander-site/README.md) for architecture,
tuning, and how to re-extract frames.
