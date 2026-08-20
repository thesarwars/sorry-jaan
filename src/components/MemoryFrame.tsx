"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { memory } from "@/lib/content";
import Reveal, { Eyebrow } from "@/components/Reveal";
import { makeRng, range } from "@/lib/random";

/** Dust catching the lamplight inside the frame. */
const MOTES = (() => {
  const rng = makeRng(4242);
  return Array.from({ length: 26 }, (_, i) => ({
    id: i,
    left: range(rng, 2, 98),
    top: range(rng, 8, 96),
    size: range(rng, 1.5, 3.6),
    rise: range(rng, 40, 130),
    drift: range(rng, -22, 22),
    duration: range(rng, 9, 19),
    delay: range(rng, 0, 12),
    peak: range(rng, 0.25, 0.75),
  }));
})();

export default function MemoryFrame() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  /**
   * Observed on an unclipped wrapper: an element collapsed by clipPath
   * reports no intersection, so `whileInView` on it would never fire.
   */
  const revealRef = useRef<HTMLDivElement | null>(null);
  const revealed = useInView(revealRef, { once: true, amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section
      ref={ref}
      className="grain relative overflow-hidden bg-gradient-to-b from-blush via-[#43242e] to-night py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 40% at 50% 46%, rgba(255,196,140,0.24) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-10 px-6">
        <Eyebrow>{memory.eyebrow}</Eyebrow>

        <Reveal as="h2" delay={0.08}>
          <span className="font-display block max-w-2xl text-center text-[clamp(2.1rem,5.6vw,3.8rem)] leading-[1.08] font-light text-cream">
            {memory.heading}
          </span>
        </Reveal>

        <motion.div style={{ y: reduce ? 0 : y }} className="relative w-full max-w-sm">
          {/* Frame */}
          <motion.div
            initial={{ opacity: 0, rotate: -3.5, scale: 0.92, y: 40 }}
            whileInView={{ opacity: 1, rotate: -1.2, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative rounded-[10px] bg-gradient-to-br from-goldlight via-gold to-[#8a6222] p-[10px] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.9)]"
          >
            <div className="relative overflow-hidden rounded-[4px] bg-night ring-1 ring-black/40">
              {/* The illustration itself, revealed with a slow downward wipe */}
              <div ref={revealRef} className="relative aspect-[841/1600] w-full">
              <motion.div
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={revealed ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
                transition={{ duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <div className="kenburns absolute inset-0">
                  <Image
                    src="/couple.jpg"
                    alt="An illustration of me kneeling in front of my wife, holding her hands and apologising"
                    fill
                    sizes="(max-width: 640px) 90vw, 24rem"
                    className="object-cover"
                  />
                </div>

                {/* The table lamp, breathing */}
                <div
                  aria-hidden
                  className="flicker pointer-events-none absolute inset-0 mix-blend-screen"
                  style={{
                    background:
                      "radial-gradient(20% 12% at 53% 22%, rgba(255,214,150,0.75) 0%, rgba(255,190,120,0.22) 42%, transparent 72%)",
                  }}
                />

                {/* Dust in the light */}
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  {MOTES.map((m) => (
                    <motion.span
                      key={m.id}
                      className="absolute rounded-full bg-goldlight"
                      style={{
                        left: `${m.left}%`,
                        top: `${m.top}%`,
                        width: m.size,
                        height: m.size,
                      }}
                      animate={
                        reduce
                          ? { opacity: 0.3 }
                          : {
                              y: [0, -m.rise],
                              x: [0, m.drift],
                              opacity: [0, m.peak, 0],
                            }
                      }
                      transition={
                        reduce
                          ? undefined
                          : {
                              duration: m.duration,
                              delay: m.delay,
                              repeat: Infinity,
                              ease: "linear",
                            }
                      }
                    />
                  ))}
                </div>

                {/* Glass */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(100% 80% at 50% 50%, transparent 45%, rgba(20,10,16,0.55) 100%)",
                  }}
                />
              </motion.div>
              </div>
            </div>

            {/* Inner bevel */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-[10px] rounded-[4px] ring-1 ring-inset ring-black/30"
            />
          </motion.div>

          {/* Handwritten note tucked into the frame */}
          <motion.span
            initial={{ opacity: 0, y: 14, rotate: -8 }}
            whileInView={{ opacity: 1, y: 0, rotate: -6 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="font-hand absolute -right-2 -bottom-7 text-2xl text-goldlight/90 sm:-right-10"
          >
            {memory.handwritten}
          </motion.span>
        </motion.div>

        <Reveal as="p" delay={0.3} className="pt-6">
          <span className="block max-w-md text-center text-[15px] leading-[1.8] font-light text-cream/65">
            {memory.caption}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
