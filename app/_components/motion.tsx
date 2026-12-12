"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT } from "../_lib/site";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "p" | "span";
};

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    >
      {children}
    </Component>
  );
}

const wordsContainer: Variants = {
  hidden: {},
  visible: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};

const word: Variants = {
  hidden: { y: "105%", rotateX: -80, opacity: 0 },
  visible: {
    y: "0%",
    rotateX: 0,
    opacity: 1,
    transition: { duration: 1, ease: EASE_OUT },
  },
};

type SplitRevealProps = {
  text: string;
  className?: string;
  as?: "h2" | "h3" | "p";
  stagger?: number;
};

/** Reveals a heading word by word, each word sliding up out of a mask. */
export function SplitReveal({ text, className, as = "h2", stagger = 0.04 }: SplitRevealProps) {
  const Component = motion[as];
  const words = text.split(" ");
  return (
    <Component
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={wordsContainer}
      custom={stagger}
    >
      {words.map((item, index) => (
        <span key={`${item}-${index}`}>
          <span
            aria-hidden
            className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top"
          >
            <motion.span
              className="inline-block"
              style={{ transformOrigin: "50% 100%", transformPerspective: 700 }}
              variants={word}
            >
              {item}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Component>
  );
}

type SectionLabelProps = {
  index: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export function SectionLabel({ index, children, tone = "dark", className = "" }: SectionLabelProps) {
  const color = tone === "dark" ? "text-paper/55" : "text-ink/55";
  const line = tone === "dark" ? "bg-paper/25" : "bg-ink/25";
  return (
    <Reveal className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] ${color} ${className}`}>
      <span>{index}</span>
      <span aria-hidden className={`h-px w-8 ${line}`} />
      <span>{children}</span>
    </Reveal>
  );
}
