"use client";

import { motion } from "framer-motion";

const TRAITS = [
  { k: "Leads from", v: "The Front" },
  { k: "Marked by", v: "The Crimson Plume" },
  { k: "Answered by", v: "Ten Thousand" },
];

export default function Outro() {
  return (
    <section className="relative z-50 overflow-hidden bg-gradient-to-b from-ink via-steel to-ink">
      {/* faint top seam so it rises out of the film */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-transparent to-ink" />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-32 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9 }}
          className="mb-8 font-sans text-[10px] uppercase tracking-[0.5em] text-crimson-bright"
        >
          The Field Is Won
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1 }}
          className="font-display text-4xl font-bold leading-tight text-bone md:text-6xl"
        >
          Not a king by birth.
          <br />
          <span className="text-crimson-bright">A commander by deed.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-8 max-w-xl font-serif text-xl italic text-mist/80"
        >
          He rode to the front so the men could see him. He held the line so the
          line would hold. And when the smoke cleared, the host raised their
          blades — for the one who had raised his first.
        </motion.p>

        <div className="mt-16 grid w-full max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/5 sm:grid-cols-3">
          {TRAITS.map((t, i) => (
            <motion.div
              key={t.k}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              className="bg-ink/60 px-6 py-8"
            >
              <div className="font-sans text-[10px] uppercase tracking-[0.3em] text-fog">
                {t.k}
              </div>
              <div className="mt-2 font-display text-lg font-semibold text-bone">
                {t.v}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="group mt-16 inline-flex items-center gap-3 rounded-full border border-crimson/50 px-8 py-4 font-sans text-[11px] uppercase tracking-[0.3em] text-mist transition-colors duration-300 hover:border-crimson-bright hover:bg-crimson/10 hover:text-bone"
        >
          <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
            ↑
          </span>
          Ride again
        </motion.button>

        <div className="mt-24 font-sans text-[10px] uppercase tracking-[0.3em] text-fog/60">
          Scroll-linked image sequence · Next.js · Framer Motion · Canvas
        </div>
      </div>
    </section>
  );
}
