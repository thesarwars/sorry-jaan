"use client";

import { motion } from "motion/react";
import { closing, HER_NAME } from "@/lib/content";
import Reveal from "@/components/Reveal";

export default function Closing() {
  return (
    <footer className="grain relative overflow-hidden bg-night pt-10 pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-8 px-6 text-center">
        <Reveal as="p">
          <span className="font-display block max-w-xl text-[clamp(1.4rem,3.6vw,2.1rem)] leading-[1.45] font-light text-cream/85 italic">
            {closing.line}
          </span>
        </Reveal>

        <Reveal delay={0.15}>
          <motion.span
            animate={{ scale: [1, 1.16, 1, 1.1, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="block text-2xl text-rose"
          >
            ♥
          </motion.span>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] tracking-[0.32em] text-cream/40 uppercase">
              {closing.signOff}
            </span>
            <span className="font-hand text-4xl text-goldlight/90">
              — for {HER_NAME}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.35}>
          <span className="mt-4 block text-[11px] tracking-[0.14em] text-cream/30">
            {closing.footer}
          </span>
        </Reveal>
      </div>
    </footer>
  );
}
