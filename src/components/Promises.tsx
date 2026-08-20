"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { promises } from "@/lib/content";
import Reveal, { Eyebrow } from "@/components/Reveal";

export default function Promises() {
  const listRef = useRef<HTMLOListElement | null>(null);

  // The thread down the left edge draws itself as you read.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 78%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const dotY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush via-cream to-blush py-24 sm:py-32">
      <div className="relative mx-auto max-w-3xl px-6">
        <div className="flex flex-col items-center gap-5 text-center">
          <Eyebrow>{promises.eyebrow}</Eyebrow>
          <Reveal as="h2" delay={0.1}>
            <span className="font-display block text-[clamp(2.1rem,5.4vw,3.6rem)] leading-[1.1] font-light text-ink">
              {promises.heading}
            </span>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative mt-16 pl-12 sm:pl-16">
          {/* Track */}
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[15px] w-px bg-rose/15 sm:left-[23px]"
          />
          {/* Drawn thread */}
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-gradient-to-b from-gold via-rose to-wine sm:left-[23px]"
          />
          {/* Travelling bead */}
          <motion.span
            aria-hidden
            style={{ top: dotY }}
            className="absolute left-[11px] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_14px_4px_rgba(217,162,76,0.5)] sm:left-[19px]"
          />

          {promises.items.map((item) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-12 last:pb-0"
            >
              <span
                aria-hidden
                className="absolute top-[0.6rem] -left-[41px] h-3 w-3 rounded-full border-2 border-rose bg-cream sm:-left-[57px]"
              />
              <h3 className="font-display text-[1.5rem] leading-snug font-medium text-wine">
                {item.title}
              </h3>
              <p className="mt-2.5 max-w-[46ch] text-[15px] leading-[1.75] font-light text-ink/70">
                {item.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
