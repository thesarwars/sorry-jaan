"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Fades and lifts its children into view the first time they're scrolled to. */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "p" | "h2" | "span";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3, margin: "0px 0px -80px 0px" }}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

/** Small uppercase kicker used above every section heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <Reveal className="flex items-center gap-3">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/70" />
      <span className="text-[10.5px] font-medium tracking-[0.34em] text-gold/85 uppercase">
        {children}
      </span>
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/70" />
    </Reveal>
  );
}
