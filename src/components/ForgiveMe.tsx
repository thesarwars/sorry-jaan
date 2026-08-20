"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { forgive } from "@/lib/content";
import Reveal from "@/components/Reveal";

type Burst = { id: number; x: number; y: number; scale: number; rotate: number; delay: number };

const MAX_DODGES = forgive.notYetReplies.length;

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 29" className={className} aria-hidden>
      <path
        d="M16 28.5S1.5 19.6 1.5 10.2C1.5 5 5.4 1.5 9.9 1.5c3 0 5 1.6 6.1 3.4 1.1-1.8 3.1-3.4 6.1-3.4 4.5 0 8.4 3.5 8.4 8.7 0 9.4-14.5 18.3-14.5 18.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ForgiveMe() {
  const reduce = useReducedMotion();
  const [forgiven, setForgiven] = useState(false);
  const [dodges, setDodges] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [bursts, setBursts] = useState<Burst[]>([]);

  const settled = dodges >= MAX_DODGES;

  const dodge = useCallback(() => {
    if (settled || reduce) return;
    setDodges((d) => d + 1);
    setOffset((prev) => {
      // Bounce to a fresh spot, but never so far that she loses track of it.
      let x = 0;
      let y = 0;
      for (let i = 0; i < 6; i += 1) {
        x = (Math.random() - 0.5) * 220;
        y = (Math.random() - 0.5) * 96;
        if (Math.hypot(x - prev.x, y - prev.y) > 70) break;
      }
      return { x, y };
    });
  }, [settled, reduce]);

  const accept = useCallback(() => {
    if (forgiven) return;
    setForgiven(true);
    setBursts(
      Array.from({ length: 30 }, (_, i) => {
        const angle = (i / 30) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 130 + Math.random() * 230;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 60,
          scale: 0.5 + Math.random() * 1.2,
          rotate: (Math.random() - 0.5) * 160,
          delay: Math.random() * 0.28,
        };
      }),
    );
  }, [forgiven]);

  return (
    <section className="relative overflow-hidden bg-night py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 50%, rgba(209,116,140,0.22) 0%, transparent 68%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[26rem] max-w-2xl flex-col items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          {!forgiven ? (
            <motion.div
              key="asking"
              exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <Reveal as="h2">
                <span className="font-display gilded block text-[clamp(2.2rem,6vw,4rem)] leading-[1.1] font-light italic">
                  {forgive.heading}
                </span>
              </Reveal>

              <Reveal as="p" delay={0.15}>
                <span className="mt-5 block max-w-md text-[15px] leading-relaxed font-light text-cream/60">
                  {forgive.sub}
                </span>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
                  <motion.button
                    type="button"
                    onClick={accept}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-rose via-petal to-gold px-9 py-4 text-[13px] font-semibold tracking-[0.13em] text-night uppercase shadow-[0_18px_44px_-16px_rgba(209,116,140,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <HeartIcon className="heartbeat h-3.5 w-3.5" />
                    {forgive.yes}
                    <span
                      aria-hidden
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                  </motion.button>

                  <motion.button
                    type="button"
                    onPointerEnter={dodge}
                    onFocus={dodge}
                    onClick={dodge}
                    animate={{
                      x: offset.x,
                      y: offset.y,
                      scale: settled ? 1 : 1 - dodges * 0.06,
                      opacity: settled ? 0.9 : 1 - dodges * 0.06,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="rounded-full border border-cream/25 px-7 py-4 text-[13px] font-medium tracking-[0.13em] text-cream/60 uppercase transition-colors hover:border-cream/40 hover:text-cream/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream/50"
                  >
                    {forgive.no}
                  </motion.button>
                </div>
              </Reveal>

              <div className="mt-8 h-6">
                <AnimatePresence mode="wait">
                  {dodges > 0 && (
                    <motion.p
                      key={dodges}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35 }}
                      className="font-hand text-xl text-petal/80"
                    >
                      {forgive.notYetReplies[dodges - 1]}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="forgiven"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-28 w-28 overflow-hidden rounded-full ring-2 ring-gold/70 ring-offset-4 ring-offset-night"
              >
                <Image
                  src="/me.jpg"
                  alt="Me — the one who's sorry"
                  fill
                  sizes="7rem"
                  className="origin-top scale-[2.1] object-cover"
                />
              </motion.div>

              <h2 className="font-display gilded mt-8 text-[clamp(2rem,5.5vw,3.4rem)] leading-[1.1] font-light italic">
                {forgive.thanksHeading}
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.8] font-light text-cream/65">
                {forgive.thanksBody}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hearts, released the moment she says yes */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {bursts.map((b) => (
            <motion.span
              key={b.id}
              className="absolute text-petal drop-shadow-[0_0_10px_rgba(231,163,178,0.7)]"
              initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0, b.scale, b.scale * 0.9, b.scale * 0.7],
                x: b.x,
                y: b.y,
                rotate: b.rotate,
              }}
              transition={{
                duration: 2.4,
                delay: b.delay,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.18, 0.6, 1],
              }}
            >
              <HeartIcon className="h-5 w-5" />
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
