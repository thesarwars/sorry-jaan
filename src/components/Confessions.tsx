"use client";

import { motion } from "motion/react";
import { confessions } from "@/lib/content";
import Reveal, { Eyebrow } from "@/components/Reveal";

export default function Confessions() {
  return (
    <section className="relative overflow-hidden bg-blush py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 50% at 50% 0%, rgba(255,255,255,0.75) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center gap-5 text-center">
          <Eyebrow>{confessions.eyebrow}</Eyebrow>
          <Reveal as="h2" delay={0.1}>
            <span className="font-display block text-[clamp(2.1rem,5.4vw,3.6rem)] leading-[1.1] font-light text-ink">
              {confessions.heading}
            </span>
          </Reveal>
          <Reveal as="p" delay={0.2}>
            <span className="block max-w-md text-[15px] leading-relaxed font-light text-ink/60">
              {confessions.sub}
            </span>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {confessions.items.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 34, rotate: i % 2 === 0 ? -1.4 : 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.85,
                delay: i * 0.11,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.7 : 0.7 }}
              className="group relative rounded-2xl border border-white/70 bg-white/60 p-7 shadow-[0_18px_40px_-24px_rgba(141,61,85,0.45)] backdrop-blur-sm transition-shadow hover:shadow-[0_26px_60px_-26px_rgba(141,61,85,0.55)]"
            >
              <span className="font-display absolute top-5 right-6 text-5xl leading-none font-light text-rose/20 select-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display relative text-[1.45rem] leading-snug font-medium text-wine">
                {item.title}
              </h3>
              <p className="relative mt-3 max-w-[34ch] text-[14.5px] leading-[1.7] font-light text-ink/70">
                {item.body}
              </p>
              <span className="mt-5 block h-px w-10 bg-rose/40 transition-all duration-500 group-hover:w-20" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
