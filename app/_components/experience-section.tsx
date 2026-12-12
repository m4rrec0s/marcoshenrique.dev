"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Reveal, SectionLabel, SplitReveal } from "./motion";

const experiences = [
  {
    role: "Desenvolvedor Full Stack",
    company: "Cesto d'Amore",
    period: "Emprego atual",
    current: true,
    description:
      "Cuido da loja online da empresa: o site, a área administrativa, os pagamentos e a assistente virtual que atende pelo WhatsApp.",
    tags: ["Next.js", "Node.js", "Python", "n8n"],
  },
  {
    role: "Projetos próprios",
    company: "GitHub",
    period: "Em andamento",
    current: false,
    description:
      "Sistemas de atendimento com inteligência artificial e um programa que imprime pedidos automaticamente.",
    tags: ["Python", "Go", "React"],
  },
  {
    role: "Análise e Desenvolvimento de Sistemas",
    company: "Descomplica Faculdade Digital",
    period: "Concluído",
    current: false,
    description: "Graduação em tecnologia, com foco em programação e bancos de dados.",
    tags: ["Graduação"],
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();

  // Dark → light: the paper panel opens from an inset card to full bleed.
  const { scrollYProgress: enter } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });
  const inset = useTransform(enter, [0, 0.75], [6, 0]);
  const radius = useTransform(enter, [0, 0.75], [36, 0]);
  const clipPath = useTransform(
    [inset, radius] as const,
    ([i, r]: number[]) => `inset(0% ${i}% 0% ${i}% round ${r}px ${r}px 0px 0px)`,
  );
  const panelY = useTransform(enter, [0, 1], [80, 0]);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-title"
      className="relative bg-paper text-ink"
      style={reduceMotion ? undefined : { clipPath }}
    >
      <motion.div
        style={reduceMotion ? undefined : { y: panelY }}
        className="mx-auto grid w-full max-w-7xl gap-12 px-5 pb-32 pt-24 sm:px-8 sm:pb-40 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12 lg:pb-48 lg:pt-40"
      >
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel index="04" tone="light">Experiência</SectionLabel>
          <SplitReveal
            text="Experiência"
            className="mt-5 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1] tracking-[-0.03em]"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-sm text-pretty text-base leading-relaxed text-ink/60">
              Onde trabalhei e estudei.
            </p>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative">
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-ink/10" />
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-ink"
            style={reduceMotion ? undefined : { scaleY: line }}
          />

          {experiences.map((item, index) => (
            <Reveal
              as="li"
              key={item.role}
              delay={0.05 * index}
              className="relative pb-14 pl-10 last:pb-0 sm:pl-14"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 ${
                  item.current ? "border-emerald-600 bg-emerald-500" : "border-ink bg-paper"
                }`}
              />
              <p className="flex items-center gap-3 font-mono text-[12px] tracking-wide text-ink/50">
                {item.period}
                {item.current && (
                  <span className="rounded-full bg-emerald-600/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-emerald-700">
                    Remoto
                  </span>
                )}
              </p>
              <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">{item.role}</h3>
              <p className="mt-1 text-sm font-medium text-ink/60">{item.company}</p>
              <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-ink/65">{item.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink/15 px-2.5 py-1 text-[12px] text-ink/70 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </motion.div>
    </motion.section>
  );
}
