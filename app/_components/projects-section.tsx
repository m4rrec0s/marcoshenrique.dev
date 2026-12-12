"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "../_actions/projects";
import { Reveal, SectionLabel, SplitReveal } from "./motion";
import LivePreview from "./live-preview";
import ProjectTechnologies from "./technologies";

/** Projects shown on the home page, in this order. The rest live on /projects. */
const FEATURED = ["cesto-damore", "rise-worship", "lna-doceria", "mh-food", "track-equip"];

/** Sites that refuse to be framed (X-Frame-Options / frame-ancestors) and can't be shown live. */
const NO_EMBED = new Set<string>([]);

/** Accent sampled by eye from each project's cover art. */
const ACCENT: Record<string, string> = {
  "cesto-damore": "#f29d7a",
  "rise-worship": "#ff6a13",
  "lna-doceria": "#e7a3a8",
  "mh-food": "#ef4444",
  "track-equip": "#22c55e",
  tasklist: "#ff2e7e",
  "aadn-fitness": "#f97316",
};

function hostname(url: string | null) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

type ProjectsSectionProps = {
  projects: Project[];
};

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();

  let featured = FEATURED.map((slug) => projects.find((project) => project.slug === slug)).filter(
    (project): project is Project => Boolean(project),
  );
  if (featured.length < 3) featured = projects.slice(0, 5);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-ink pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pt-40">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <SectionLabel index="03">Projetos</SectionLabel>
          <SplitReveal
            text="Principais projetos"
            className="mt-5 text-[clamp(2.4rem,7vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-paper"
          />
        </div>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-pretty text-base leading-relaxed text-paper/55 lg:text-right">
            Sites e sistemas que criei para empresas e para estudo.
          </p>
        </Reveal>
      </div>

      <ol ref={listRef} className="relative mx-auto mt-6 w-full max-w-7xl px-3 sm:px-8 lg:px-12">
        {featured.map((project, index) => (
          <StackedCard
            key={project.slug}
            project={project}
            index={index}
            total={featured.length}
            progress={scrollYProgress}
            animate={!reduceMotion}
          />
        ))}
      </ol>

      <Reveal className="mt-14 flex justify-center px-5">
        <Link
          href="/projects"
          className="group inline-flex h-14 items-center gap-3 rounded-full border border-white/15 pl-7 pr-2 text-[15px] font-semibold text-paper transition-colors duration-300 hover:border-white/40"
        >
          Ver todos os projetos
          <span className="font-mono text-xs text-paper/40">{String(projects.length).padStart(2, "0")}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:-rotate-45">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}

type StackedCardProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  animate: boolean;
};

function StackedCard({ project, index, total, progress, animate }: StackedCardProps) {
  const accent = ACCENT[project.slug] ?? "#f2ece4";
  const isLast = index === total - 1;
  const behind = total - 1 - index;
  // Card i pins at progress i/(n-1); the next one covers it at (i+1)/(n-1).
  const step = 1 / Math.max(1, total - 1);
  const start = Math.min(1, index * step);
  const next = Math.min(1, start + step);

  // As later cards slide over this one, it shrinks, tilts back and dims.
  const scale = useTransform(progress, [start, 1], [1, 1 - behind * 0.05]);
  const rotateX = useTransform(progress, [start, 1], [0, behind * 2.2]);
  const dim = useTransform(progress, [start, next], [0, isLast ? 0 : 0.55]);

  const cover = project.images[0];
  const host = hostname(project.project);
  const number = String(index + 1).padStart(2, "0");

  return (
    <li
      className="sticky top-0 flex h-[100svh] items-start lg:items-center"
      style={{ paddingTop: `calc(4.5rem + ${index * 14}px)`, paddingBottom: "1.5rem" }}
    >
      <motion.article
        style={animate ? { scale, rotateX, transformPerspective: 1600, transformOrigin: "50% 0%" } : undefined}
        className="group relative flex max-h-full w-full flex-col lg:h-full lg:max-h-[760px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0f0f10] shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.8)] lg:grid lg:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Accent glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background: `radial-gradient(80% 70% at 85% 30%, ${accent}2e, transparent 65%), radial-gradient(60% 50% at 0% 100%, ${accent}14, transparent 70%)`,
          }}
        />

        {/* Text */}
        <div className="relative z-10 order-2 flex min-h-0 flex-1 flex-col gap-4 p-6 sm:p-8 lg:order-1 lg:justify-between lg:gap-5 lg:p-12">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
              {project.category}
            </span>
            <span className="hidden lg:inline">
              {number} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="min-h-0">
            <span
              aria-hidden
              className="hidden font-black leading-none tracking-tighter text-transparent lg:block lg:text-[7rem] [-webkit-text-stroke:1px_rgba(242,236,228,0.18)]"
            >
              {number}
            </span>
            <h3 className="text-[clamp(1.9rem,5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.03em] text-paper lg:mt-2">
              {project.name}
            </h3>
            <p className="mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-paper/60 sm:text-base lg:mt-5">
              {project.description}
            </p>
            <div className="mt-4 lg:mt-5">
              <ProjectTechnologies technologies={project.technologies} max={3} />
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-2.5 lg:mt-0">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              Ver detalhes
              <ArrowRight className="h-4 w-4" />
            </Link>
            {project.project && (
              <a
                href={project.project}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-paper transition-colors hover:border-white/50 hover:bg-white/[0.06]"
              >
                Abrir site
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Código de ${project.name} no GitHub`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-paper transition-colors hover:border-white/50 hover:bg-white/[0.06]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
              </a>
            )}
          </div>
        </div>

        {/* Browser mockup */}
        <div className="relative z-10 order-1 flex shrink-0 items-end px-4 pt-4 sm:px-8 sm:pt-8 lg:order-2 lg:items-center lg:py-12 lg:pl-0 lg:pr-12">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Ver detalhes de ${project.name}`}
            className="block w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0c] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 lg:rounded-2xl"
          >
            <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-3 py-2 lg:px-4 lg:py-3">
              <span className="h-2 w-2 rounded-full bg-white/15 lg:h-2.5 lg:w-2.5" />
              <span className="h-2 w-2 rounded-full bg-white/15 lg:h-2.5 lg:w-2.5" />
              <span className="h-2 w-2 rounded-full bg-white/15 lg:h-2.5 lg:w-2.5" />
              <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.05] px-3 py-0.5 font-mono text-[10px] text-paper/45 lg:text-[11px]">
                {host ?? `${project.slug}.app`}
              </span>
            </div>
            <LivePreview
              url={project.project}
              cover={cover}
              name={project.name}
              embeddable={!NO_EMBED.has(project.slug)}
              sizes="(max-width: 1024px) 92vw, 640px"
            />
          </Link>
        </div>

        {/* Dims when the next card covers it */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 bg-black"
          style={{ opacity: animate ? dim : 0 }}
        />
      </motion.article>
    </li>
  );
}
