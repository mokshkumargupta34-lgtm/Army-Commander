"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { Chapter } from "@/lib/chapters";

export default function ChapterCard({
  p,
  ch,
}: {
  p: MotionValue<number>;
  ch: Chapter;
}) {
  const [a, b, c, d] = ch.window;
  const opacity = useTransform(p, [a, b, c, d], [0, 1, 1, 0]);
  const y = useTransform(p, [a, b, c, d], [70, 0, 0, -70]);
  const blurN = useTransform(p, [a, b, c, d], [14, 0, 0, 14]);
  const filter = useTransform(blurN, (v) => `blur(${v}px)`);

  const wrap =
    ch.align === "left"
      ? "justify-start items-end text-left"
      : ch.align === "right"
        ? "justify-end items-end text-right"
        : "justify-center items-end text-center";

  const metaRow =
    ch.align === "right"
      ? "flex-row-reverse"
      : ch.align === "center"
        ? "justify-center"
        : "";

  return (
    <motion.div
      style={{ opacity }}
      className={`pointer-events-none fixed inset-0 z-30 flex px-7 pb-[15vh] md:px-24 md:pb-[14vh] ${wrap}`}
    >
      <motion.div style={{ y, filter }} className="max-w-[34rem]">
        <div className={`mb-5 flex items-center gap-4 ${metaRow}`}>
          <span className="font-display text-4xl font-semibold leading-none text-crimson-bright md:text-5xl">
            {ch.numeral}
          </span>
          <span className="rule-line h-px w-14 md:w-20" />
          <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-fog md:text-xs">
            {ch.kicker}
          </span>
        </div>
        <h2 className="font-display text-[2rem] font-bold leading-[1.05] text-bone drop-shadow-[0_2px_24px_rgba(0,0,0,0.7)] md:text-6xl">
          {ch.title}
        </h2>
        <p
          className={`mt-5 font-serif text-lg leading-relaxed text-mist/90 drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)] md:text-2xl ${
            ch.align === "center" ? "mx-auto" : ""
          }`}
        >
          {ch.body}
        </p>
      </motion.div>
    </motion.div>
  );
}
