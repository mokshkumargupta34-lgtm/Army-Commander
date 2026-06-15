"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CHAPTERS, SCENE_VH, SCRUB } from "@/lib/chapters";
import FilmCanvas from "./FilmCanvas";
import ChapterCard from "./ChapterCard";
import ProgressRail from "./ProgressRail";
import Loader from "./Loader";

export default function ScrollScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  // Scroll → frame index, with flat "pause" segments, smoothed by a spring.
  const frameRaw = useTransform(scrollYProgress, SCRUB.scroll, SCRUB.frame);
  const frame = useSpring(frameRaw, {
    stiffness: 150,
    damping: 30,
    mass: 0.35,
  });

  // Slow cinematic drift on the whole frame (Ken-Burns feel).
  const camScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);

  // Hero intro fades out as the journey begins.
  const heroOpacity = useTransform(scrollYProgress, [0, 0.045], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.045], [0, -50]);
  const heroBlurN = useTransform(scrollYProgress, [0, 0.045], [0, 10]);
  const heroFilter = useTransform(heroBlurN, (v) => `blur(${v}px)`);

  // Top progress bar.
  const barScale = scrollYProgress;

  return (
    <>
      {/* Pinned cinematic canvas */}
      <motion.div
        style={{ scale: camScale }}
        className="fixed inset-0 z-0 origin-center bg-ink"
      >
        <FilmCanvas
          frame={frame}
          onProgress={(l, t) => setProgress(l / t)}
          onReady={() => setReady(true)}
        />
      </motion.div>

      {/* Atmosphere overlays */}
      <div className="vignette" />

      {/* Top chrome */}
      <div className="fixed inset-x-0 top-0 z-30">
        <div className="h-[2px] w-full bg-white/5">
          <motion.div
            style={{ scaleX: barScale }}
            className="h-full origin-left bg-gradient-to-r from-crimson to-crimson-bright"
          />
        </div>
        <div className="flex items-center justify-between px-6 py-5 md:px-10">
          <span className="font-display text-sm font-bold tracking-[0.32em] text-bone">
            A · C
          </span>
          <span className="hidden font-sans text-[10px] uppercase tracking-[0.4em] text-fog sm:block">
            The Army Commander
          </span>
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-fog">
            Scroll ↓
          </span>
        </div>
      </div>

      {/* Hero intro */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY, filter: heroFilter }}
        className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ delay: 0.3, duration: 1.4 }}
          className="mb-6 font-sans text-[10px] uppercase tracking-[0.5em] text-crimson-bright md:text-xs"
        >
          A Scrollytelling Film
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="font-display text-[14vw] font-black leading-[0.92] tracking-[0.04em] text-bone drop-shadow-[0_4px_40px_rgba(0,0,0,0.8)] md:text-[9vw]"
        >
          THE ARMY
          <br />
          <span className="text-crimson-bright">COMMANDER</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1.2 }}
          className="mt-7 max-w-md font-serif text-lg italic text-mist/80 md:text-xl"
        >
          Steel, fog, and a crimson plume. Scroll to ride with him — from the
          first horn to the last light.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-3"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-fog">
            Begin the march
          </span>
          <motion.span
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block h-9 w-px bg-gradient-to-b from-crimson-bright to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Chapter cards */}
      {CHAPTERS.map((ch) => (
        <ChapterCard key={ch.numeral} p={scrollYProgress} ch={ch} />
      ))}

      {/* Side rail */}
      <ProgressRail p={scrollYProgress} />

      {/* The tall scroll driver */}
      <section
        ref={sceneRef}
        style={{ height: `${SCENE_VH}vh` }}
        className="relative z-0 w-full"
      />

      <Loader progress={progress} done={ready} />
    </>
  );
}
