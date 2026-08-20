"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { her } from "@/lib/content";
import Reveal, { Eyebrow } from "@/components/Reveal";
import { makeRng, range } from "@/lib/random";

/**
 * Twinkles scattered over the sequinned parts of her dress and hijab.
 *
 * Skin is kept clear: a star sitting on her cheek or knuckles looks like a
 * blemish rather than a sequin, so positions landing on her face or her
 * clasped hands are rejected and re-drawn.
 */
const SKIN_ZONES = [
  { x0: 40, x1: 66, y0: 4, y1: 25 }, // face
  { x0: 32, x1: 58, y0: 65, y1: 85 }, // hands
];

const SPARKLES = (() => {
  const rng = makeRng(731);
  const out: {
    id: number;
    left: number;
    top: number;
    size: number;
    delay: number;
    duration: number;
  }[] = [];

  for (let guard = 0; out.length < 22 && guard < 500; guard += 1) {
    const left = range(rng, 12, 88);
    const top = range(rng, 16, 94);
    const onSkin = SKIN_ZONES.some(
      (z) => left >= z.x0 && left <= z.x1 && top >= z.y0 && top <= z.y1,
    );
    if (onSkin) continue;
    out.push({
      id: out.length,
      left,
      top,
      size: range(rng, 5, 13),
      delay: range(rng, 0, 5),
      duration: range(rng, 2.2, 4.4),
    });
  }
  return out;
})();

function Sparkle({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden
      className="drop-shadow-[0_0_6px_rgba(255,228,180,0.95)]"
    >
      <path
        d="M12 0c.6 6.3 5.1 10.9 12 12-6.9 1.1-11.4 5.7-12 12-.6-6.3-5.1-10.9-12-12C6.9 10.9 11.4 6.3 12 0Z"
        fill="rgba(255,251,238,0.98)"
      />
    </svg>
  );
}

export default function HerPortrait() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  /**
   * The reveal is driven by an observer on an UNCLIPPED wrapper.
   * A clipPath that fully collapses an element makes it invisible to
   * IntersectionObserver, so `whileInView` on the clipped node itself
   * would never fire.
   */
  const revealRef = useRef<HTMLDivElement | null>(null);
  const revealed = useInView(revealRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.06, 0.92]);

  // Pointer parallax - she leans a few pixels toward the cursor.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springCfg = { stiffness: 60, damping: 18, mass: 0.7 };
  const tiltX = useSpring(rawX, springCfg);
  const tiltY = useSpring(rawY, springCfg);

  const handlePointer = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px * 24);
    rawY.set(py * 14);
  };

  const resetPointer = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      className="relative overflow-hidden bg-gradient-to-b from-blush via-cream to-blush pt-40 pb-24 sm:pt-48 sm:pb-32"
    >
      {/* Bridge out of the dark hero without dragging the whole section down with it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night to-transparent"
      />
      {/* Warm floor light so the cut-out never looks pasted on. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 44% at 27% 58%, rgba(255,206,168,0.55) 0%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-20">
        {/* ---------------------------------------------------- portrait */}
        <motion.div style={{ y: reduce ? 0 : parallaxY }} className="relative">
          {/* The glow she stands in */}
          <motion.div
            aria-hidden
            style={{ scale: reduce ? 1 : glowScale }}
            className="pointer-events-none absolute inset-[-14%] rounded-full blur-3xl"
          >
            <motion.div
              className="h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 46%, rgba(255,222,190,0.85) 0%, rgba(231,163,178,0.55) 40%, rgba(209,116,140,0.2) 64%, transparent 78%)",
              }}
              animate={reduce ? undefined : { opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.div
            style={{ x: tiltX, y: tiltY }}
            className="relative mx-auto w-full max-w-[24rem]"
          >
            {/* Observed wrapper - never clipped, so the observer always fires. */}
            <div ref={revealRef} className="relative aspect-[518/985] w-full">
              {/* Reveal wipe: she rises into the light the first time you reach her.
                  Negative insets keep her halo from being cropped by the clip box. */}
              <motion.div
                className="absolute inset-0"
                initial={{ clipPath: "inset(100% -40% -40% -40%)", opacity: 0 }}
                animate={
                  revealed
                    ? { clipPath: "inset(-40% -40% -40% -40%)", opacity: 1 }
                    : undefined
                }
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Breathing - a slow rise and fall, as if she were simply standing there */}
                <motion.div
                  className="absolute inset-0"
                  animate={
                    reduce
                      ? undefined
                      : { y: [0, -9, 0], scale: [1, 1.008, 1], rotate: [0, 0.4, 0] }
                  }
                  transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Rim light: the same PNG behind itself, wearing a rose-gold halo */}
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 scale-[1.015]"
                    style={{
                      filter:
                        "drop-shadow(0 0 16px rgba(255,196,140,0.85)) drop-shadow(0 0 46px rgba(226,137,156,0.6))",
                    }}
                    animate={reduce ? undefined : { opacity: [0.5, 1, 0.5] }}
                    transition={{
                      duration: 5.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src="/her.png"
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 78vw, 24rem"
                      className="object-contain"
                    />
                  </motion.div>

                  {/* Her */}
                  <Image
                    src="/her.png"
                    alt="My wife, in the pink and gold she wore that evening"
                    fill
                    priority
                    sizes="(max-width: 1024px) 78vw, 24rem"
                    className="object-contain"
                  />

                  {/* Light travelling across the fabric, clipped to her
                      silhouette and kept off her face */}
                  <div
                    aria-hidden
                    className="portrait-mask-skin-safe shimmer-sweep pointer-events-none absolute inset-0"
                  />

                  {/* Lamp warmth breathing over her, also clipped to her silhouette */}
                  <div
                    aria-hidden
                    className="portrait-mask warmth-wash pointer-events-none absolute inset-0"
                  />

                  {/* Sequins catching the light */}
                  <div aria-hidden className="pointer-events-none absolute inset-0">
                    {SPARKLES.map((s) => (
                      <span
                        key={s.id}
                        className="absolute"
                        style={{
                          left: `${s.left}%`,
                          top: `${s.top}%`,
                          animation: reduce
                            ? undefined
                            : `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
                          opacity: reduce ? 0.4 : 0,
                        }}
                      >
                        <Sparkle size={s.size} />
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* The pool of light she's standing in */}
            <div
              aria-hidden
              className="mx-auto -mt-4 h-8 w-2/3 rounded-[50%] bg-rose/20 blur-2xl"
            />
          </motion.div>

          <Reveal delay={0.5} className="mt-5 text-center">
            <span className="font-hand text-xl text-wine/70">{her.caption}</span>
          </Reveal>
        </motion.div>

        {/* -------------------------------------------------------- copy */}
        <div className="relative flex flex-col items-start gap-6">
          <Eyebrow>{her.eyebrow}</Eyebrow>

          <Reveal as="h2" delay={0.1}>
            <span className="font-display block text-[clamp(2.1rem,5.4vw,3.6rem)] leading-[1.08] font-light text-ink">
              {her.heading}
            </span>
          </Reveal>

          {her.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={0.2 + i * 0.12}>
              <span className="block max-w-md text-[15.5px] leading-[1.75] font-light text-ink/70">
                {p}
              </span>
            </Reveal>
          ))}

          <Reveal delay={0.5}>
            <span className="block h-px w-24 bg-gradient-to-r from-rose to-transparent" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
