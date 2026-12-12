"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { DESKTOP_QUERY, useMediaQuery } from "../_lib/use-media-query";
import { site } from "../_lib/site";
import { Reveal, SectionLabel, SplitReveal } from "./motion";

const principles = [
  {
    title: "Entendo o negócio primeiro",
    text: "Antes de programar, procuro entender como a empresa funciona.",
  },
  {
    title: "Cuido de tudo",
    text: "Do visual do site ao sistema por trás dele e à publicação.",
  },
  {
    title: "IA que ajuda de verdade",
    text: "Assistentes virtuais que atendem clientes e chamam uma pessoa quando precisa.",
  },
  {
    title: "Comunicação clara",
    text: "Trabalho remoto, com tudo registrado e fácil de acompanhar.",
  },
];

const { props: desktopPortrait } = getImageProps({
  src: "/hero-portrait.webp",
  alt: "",
  width: 2560,
  height: 1440,
  sizes: "100vw",
});
const { props: mobilePortrait } = getImageProps({
  src: "/hero-portrait-mobile.webp",
  alt: "",
  width: 1080,
  height: 1389,
  sizes: "100vw",
  priority: true,
});

const coreStack = ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "n8n"];

export default function HomeAbout() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;

  // 0 when the hero fills the screen, 1 when "about" fully covers it.
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.45], [0, -90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const imageBlur = useTransform(scrollYProgress, [0.15, 0.7], ["blur(0px)", "blur(10px)"]);
  const dim = useTransform(scrollYProgress, [0.05, 0.6], [0, isDesktop ? 0.55 : 0.78]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);

  // Pointer parallax on the portrait (desktop only).
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
    const onMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * -18);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * -12);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isDesktop, reduceMotion, pointerX, pointerY]);

  return (
    <div ref={wrapperRef} className="relative">
      {/* ── Hero: pinned while "about" slides over it ───────────────── */}
      <section
        id="home"
        aria-label="Apresentação"
        className="sticky top-0 z-0 h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink"
      >
        {/* Portrait */}
        <motion.div
          aria-hidden
          className="absolute inset-0 will-change-transform"
          style={animate ? { scale: imageScale, y: imageY, filter: isDesktop ? imageBlur : undefined } : undefined}
        >
          <motion.div className="absolute inset-0" style={animate && isDesktop ? { x: springX, y: springY } : undefined}>
            <div className="reveal-fade absolute inset-[-2%]" style={{ ["--delay" as string]: "100ms" }}>
              <picture>
                <source media="(min-width: 1024px)" srcSet={desktopPortrait.srcSet} sizes="100vw" />
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                <img
                  {...mobilePortrait}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-[60%_18%] lg:object-[72%_center]"
                />
              </picture>
            </div>
          </motion.div>
        </motion.div>

        {/* Readability gradients */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 via-40% to-ink/10 lg:bg-gradient-to-r lg:from-ink lg:via-ink/60 lg:via-35% lg:to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <motion.div aria-hidden className="absolute inset-0 bg-ink" style={{ opacity: animate ? dim : 0 }} />
        <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

        {/* Drifting backdrop word */}
        <motion.div
          aria-hidden
          style={animate ? { y: wordY } : undefined}
          className="pointer-events-none absolute -left-[2vw] top-[12%] select-none whitespace-nowrap text-[30vw] font-black uppercase leading-none tracking-tighter text-paper/[0.035] lg:top-[4%] lg:text-[17vw]"
        >
          Full Stack
        </motion.div>

        {/* Copy */}
        <motion.div
          style={animate ? { opacity: contentOpacity, y: contentY } : undefined}
          className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-24 sm:px-8 lg:justify-center lg:px-12 lg:pb-0"
        >
          <div className="max-w-2xl">
            <p
              className="reveal-up inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-3 pr-4 text-[12px] font-medium text-paper/80 backdrop-blur-md"
              style={{ ["--delay" as string]: "150ms" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Disponível para início imediato
            </p>

            <h1 className="mt-6 text-[clamp(3.2rem,15vw,9.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.04em] text-paper lg:mt-8 lg:text-[clamp(4.5rem,9.5vw,9.5rem)]">
              <span className="line-mask">
                <span className="reveal-line" style={{ ["--delay" as string]: "250ms" }}>
                  Marcos
                </span>
              </span>
              <span className="line-mask">
                <span className="reveal-line" style={{ ["--delay" as string]: "350ms" }}>
                  Araújo
                </span>
              </span>
            </h1>

            <p
              className="reveal-up mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-paper/65 sm:text-base lg:mt-8 lg:text-lg"
              style={{ ["--delay" as string]: "550ms" }}
            >
              <strong className="font-semibold text-paper">{site.role}.</strong> Crio
              sites, sistemas e assistentes virtuais que ajudam empresas a vender e
              atender melhor.
            </p>

            <div
              className="reveal-up mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:mt-10"
              style={{ ["--delay" as string]: "700ms" }}
            >
              <a
                href="#projects"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-paper px-6 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:h-[52px] sm:px-7"
              >
                Ver projetos
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-paper backdrop-blur-md transition-colors duration-300 hover:border-white/50 hover:bg-white/[0.06] sm:h-[52px] sm:px-7"
              >
                <FileText className="h-4 w-4" strokeWidth={1.75} />
                Currículo
                <ArrowUpRight className="hidden h-4 w-4 opacity-60 transition-transform duration-300 group-hover:rotate-45 sm:block" />
              </a>
            </div>
          </div>

          {/* Facts strip */}
          <dl
            className="reveal-up mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-5 lg:absolute lg:bottom-10 lg:left-12 lg:right-12 lg:mt-0 lg:max-w-xl"
            style={{ ["--delay" as string]: "900ms" }}
          >
            {[
              { label: "Foco", value: "Sites e IA" },
              { label: "Experiência", value: "2+ anos" },
              { label: "Local", value: "Remoto · PB" },
            ].map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">{fact.label}</dt>
                <dd className="mt-1.5 truncate text-[13px] font-semibold text-paper/90 sm:text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Scroll cue */}
        <div
          aria-hidden
          className="reveal-fade absolute bottom-10 right-12 z-10 hidden items-center gap-4 lg:flex"
          style={{ ["--delay" as string]: "1200ms" }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45">Role para explorar</span>
          <span className="relative h-12 w-px overflow-hidden bg-paper/15">
            <span className="absolute inset-0 animate-scroll-cue bg-paper/80" />
          </span>
        </div>
      </section>

      {/* ── About: slides over the pinned hero ─────────────────────── */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="relative z-10 flex min-h-[100svh] items-center bg-gradient-to-b from-transparent via-ink/40 to-ink"
      >
        <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
          <div className="max-w-3xl lg:max-w-[52%]">
            <SectionLabel index="01">Sobre</SectionLabel>

            <SplitReveal
              text="Sobre mim"
              className="mt-6 text-balance text-[clamp(2rem,6.5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] text-paper"
            />

            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-paper/65 sm:text-lg">
                Sou desenvolvedor há mais de dois anos e moro em Campina Grande (PB).
                Hoje cuido da loja online da Cesto d&apos;Amore, do site até a assistente
                virtual que atende os clientes pelo WhatsApp.
              </p>
            </Reveal>

            <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {principles.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={0.08 * index}
                  y={16}
                  className="bg-ink/85 p-5 backdrop-blur-md transition-colors duration-500 hover:bg-ink/60 sm:p-6"
                >
                  <span className="font-mono text-[11px] text-paper/40">0{index + 1}</span>
                  <h3 className="mt-3 text-[15px] font-semibold text-paper">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-paper/55">{item.text}</p>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1} className="mt-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/40">Ferramentas que mais uso</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {coreStack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-paper/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
