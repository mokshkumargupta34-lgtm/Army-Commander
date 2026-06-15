"use client";

import { useEffect, useRef } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";
import { TOTAL_FRAMES, framePath } from "@/lib/chapters";

interface Props {
  frame: MotionValue<number>;
  onProgress: (loaded: number, total: number) => void;
  onReady: () => void;
}

/**
 * Draws a scroll-scrubbed image sequence onto a full-bleed canvas.
 * Frames are preloaded up front; the `frame` motion value selects which one
 * is painted, cover-fit to the viewport at device-pixel resolution.
 */
export default function FilmCanvas({ frame, onProgress, onReady }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const readyRef = useRef(false);
  const idxRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const draw = (i: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imagesRef.current[i];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;
    let dw: number, dh: number, dx: number, dy: number;
    if (cr > ir) {
      dw = cw;
      dh = cw / ir;
      dx = 0;
      dy = (ch - dh) / 2;
    } else {
      dh = ch;
      dw = ch * ir;
      dy = 0;
      dx = (cw - dw) / 2;
    }
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  const resize = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(idxRef.current);
  };

  // Preload the full sequence.
  useEffect(() => {
    let loaded = 0;
    let cancelled = false;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      const handle = () => {
        if (cancelled) return;
        loaded += 1;
        onProgress(loaded, TOTAL_FRAMES);
        if (loaded === TOTAL_FRAMES) {
          readyRef.current = true;
          resize();
          draw(Math.round(frame.get()));
          onReady();
        }
      };
      img.onload = handle;
      img.onerror = handle;
      img.src = framePath(i);
      imgs[i] = img;
    }
    imagesRef.current = imgs;
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Repaint when the scrubbed frame index changes.
  useMotionValueEvent(frame, "change", (v) => {
    const i = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(v)));
    if (i === idxRef.current) return;
    idxRef.current = i;
    if (rafRef.current == null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (readyRef.current) draw(idxRef.current);
      });
    }
  });

  useEffect(() => {
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={canvasRef} className="block h-full w-full" />;
}
