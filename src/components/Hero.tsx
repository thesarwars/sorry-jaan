"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { hero } from "@/lib/content";

const lift = {
  hidden: { opacity: 0, y: "0.6em", rotate: 2 },
  shown: (i: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      delay: 0.55 + i * 0.11,
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.06em]">
          <motion.span
            className="inline-block"
            custom={i + offset}
            variants={lift}
            initial="hidden"
            animate="shown"
          >
            {word}
            {i < text.split(" ").length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* The illustration, held far back: blurred, dim, and slowly drifting. */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <div className="kenburns absolute inset-0">
          <Image
            src="/couple.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover object-[50%_38%] opacity-[0.42] blur-[3px]"
          />
        </div>
      </motion.div>

      {/* Layered warmth: a lamp glow, a floor glow, and a heavy vignette. */}
      <div
        aria-hidden
        className="flicker pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(46% 32% at 52% 24%, rgba(255,198,132,0.5) 0%, rgba(255,170,110,0.16) 45%, transparent 74%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(120% 78% at 50% 108%, rgba(209,116,140,0.34) 0%, transparent 62%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-night/85 via-night/35 to-night"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(78% 64% at 50% 44%, transparent 18%, rgba(20,10,16,0.5) 64%, rgba(20,10,16,0.94) 100%)",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(44% 38% at 50% 42%, rgba(20,10,16,0.55) 0%, rgba(20,10,16,0.26) 58%, transparent 78%)",
        }}
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center [text-shadow:0_2px_28px_rgba(20,10,16,0.85)]"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.34em" }}
          transition={{ delay: 0.15, duration: 1.4, ease: "easeOut" }}
          className="mb-7 text-[10.5px] font-medium tracking-[0.34em] text-gold/80 uppercase"
        >
          {hero.eyebrow}
        </motion.p>

        <h1 className="font-display text-[clamp(3.2rem,13vw,8.5rem)] leading-[0.94] font-light">
          <span className="block">
            <Words text={hero.line1} />
          </span>
          <span className="gilded mt-1 block italic">
            <Words text={hero.line2} offset={2} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1.1, ease: "easeOut" }}
          className="mt-8 max-w-lg text-[15px] leading-relaxed font-light text-cream/70"
        >
          {hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-14 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] text-cream/45 uppercase">
            {hero.cue}
          </span>
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="block h-12 w-px bg-gradient-to-b from-gold/80 to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
