"use client";

import { useState } from "react";
import { motion, MotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { CHAPTERS } from "@/lib/chapters";

export default function ProgressRail({ p }: { p: MotionValue<number> }) {
  const [active, setActive] = useState(0);

  useMotionValueEvent(p, "change", (v) => {
    let idx = 0;
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (v >= CHAPTERS[i].center - 0.09) idx = i;
    }
    setActive(idx);
  });

  // Fade the rail away as the experience hands off to the outro.
  const railOpacity = useTransform(p, [0, 0.04, 0.985, 1], [0, 1, 1, 0]);
  const fill = useTransform(p, [0.02, 0.99], ["0%", "100%"]);

  return (
    <motion.div
      style={{ opacity: railOpacity }}
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 md:flex lg:right-10"
    >
      <div className="relative flex flex-col items-end gap-6">
        {/* vertical track */}
        <span className="absolute right-[3px] top-1 bottom-1 w-px bg-white/10" />
        <motion.span
          style={{ height: fill }}
          className="absolute right-[3px] top-1 w-px bg-gradient-to-b from-crimson-bright to-crimson"
        />
        {CHAPTERS.map((c, i) => (
          <div key={i} className="z-10 flex items-center gap-3">
            <span
              className={`font-sans text-[10px] uppercase tracking-[0.28em] transition-all duration-500 ${
                i === active ? "translate-x-0 text-bone opacity-100" : "translate-x-2 text-fog opacity-0"
              }`}
            >
              {c.rail}
            </span>
            <span
              className={`block rounded-full transition-all duration-500 ${
                i === active
                  ? "h-2.5 w-2.5 bg-crimson-bright shadow-[0_0_14px_3px_rgba(226,59,59,0.6)]"
                  : i < active
                    ? "h-1.5 w-1.5 bg-crimson/70"
                    : "h-1.5 w-1.5 bg-white/25"
              }`}
            />
          </div>
        ))}
      </div>
    </motion.div>
  );
}
