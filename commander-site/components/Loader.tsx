"use client";

import { AnimatePresence, motion } from "framer-motion";

export default function Loader({
  progress,
  done,
}: {
  progress: number;
  done: boolean;
}) {
  const pct = Math.round(progress * 100);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <span className="mb-4 font-sans text-[10px] uppercase tracking-[0.5em] text-crimson-bright">
              A Scrollytelling Film
            </span>
            <h1 className="text-center font-display text-3xl font-bold tracking-[0.18em] text-bone md:text-5xl">
              THE ARMY COMMANDER
            </h1>

            <div className="mt-10 h-px w-64 overflow-hidden bg-white/10 md:w-80">
              <motion.div
                className="h-full bg-gradient-to-r from-crimson to-crimson-bright"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-4 flex w-64 items-center justify-between font-sans text-[10px] uppercase tracking-[0.3em] text-fog md:w-80">
              <span>Mustering the host</span>
              <span className="tabular-nums text-mist">{pct}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
