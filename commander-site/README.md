# The Army Commander — Scrollytelling Film

A high-end, scroll-linked cinematic experience. As you scroll, an HTML5 canvas
scrubs through a 331-frame image sequence extracted from the source film, and
the scroll deliberately **pauses on six story beats** so you can admire each
moment of the army commander's arc.

> Steel, fog, and a crimson plume — from the first horn to the last light.

## Stack

- **Next.js 14** (App Router) · **TypeScript**
- **Tailwind CSS** (custom cinematic theme)
- **Framer Motion** (`useScroll` / `useTransform` / `useSpring`)
- **HTML5 Canvas** (device-pixel-ratio aware, cover-fit frame painting)

## How it works

| Piece | File | Role |
| --- | --- | --- |
| Scrub map | [`lib/chapters.ts`](lib/chapters.ts) | Maps scroll progress → frame index. Flat segments are the deliberate **pauses**. Also holds the six chapters' copy + reveal windows. |
| Canvas | [`components/FilmCanvas.tsx`](components/FilmCanvas.tsx) | Preloads all frames, paints the scrubbed frame at DPR resolution, cover-fit. |
| Orchestrator | [`components/ScrollScene.tsx`](components/ScrollScene.tsx) | `useScroll` over the tall stage, spring-smoothed frame value, hero intro, Ken-Burns drift, top progress bar. |
| Chapter card | [`components/ChapterCard.tsx`](components/ChapterCard.tsx) | Fades/blurs each chapter's text in during its pause window. |
| Rail | [`components/ProgressRail.tsx`](components/ProgressRail.tsx) | Side chapter indicator with active state. |
| Loader | [`components/Loader.tsx`](components/Loader.tsx) | "Mustering the host" preloader with % progress. |
| Outro | [`components/Outro.tsx`](components/Outro.tsx) | Closing statement, trait grid, "Ride again". |

The chapters: **I The Muster · II The Commander · III The Advance · IV The
Charge · V The Clash · VI The Triumph.**

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
```

## Re-extracting frames

Frames live in `public/frames/frame_0001.jpg … frame_0331.jpg`. To regenerate
from a different cut (keep `TOTAL_FRAMES` in `lib/chapters.ts` in sync):

```bash
ffmpeg -i source.mp4 -vf "fps=8,scale=1440:-2" -q:v 6 public/frames/frame_%04d.jpg
```

**Tuning:** raise `fps` for smoother scrubbing (more frames, heavier);
adjust `SCENE_VH` in `lib/chapters.ts` to make the scroll slower/faster; edit
the flat segments in `SCRUB` to change where the film pauses.
