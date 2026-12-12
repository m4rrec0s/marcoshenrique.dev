"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  DockerIcon,
  GitHubIcon,
  GitIcon,
  NextJsIcon,
  NodeJsIcon,
  PrismaIcon,
  ReactIcon,
  TailwindIcon,
  TypeScriptIcon,
} from "../icons/technologies-icons";

const stackIcons = [
  { label: "React", Icon: ReactIcon },
  { label: "Next.js", Icon: NextJsIcon },
  { label: "TypeScript", Icon: TypeScriptIcon },
  { label: "Node.js", Icon: NodeJsIcon },
  { label: "Prisma", Icon: PrismaIcon },
  { label: "Tailwind", Icon: TailwindIcon },
  { label: "Docker", Icon: DockerIcon },
  { label: "Git", Icon: GitIcon },
  { label: "GitHub", Icon: GitHubIcon },
];

const traits = [
  "Foco em produto e clareza visual",
  "Arquiteturas simples e escaláveis",
  "UI limpa com atenção aos detalhes",
  "Entrega consistente e iterativa",
];

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const panelVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AboutPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const iconInView = useInView(iconRef, { amount: 0.5, once: false });
  const [activeIconIndex, setActiveIconIndex] = useState(0);
  const [nextIconIndex, setNextIconIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (!iconInView) return;

    const interval = window.setInterval(() => {
      const upcomingIndex = (activeIconIndex + 1) % stackIcons.length;
      setNextIconIndex(upcomingIndex);
      setIsTransitioning(true);

      window.setTimeout(() => {
        setActiveIconIndex(upcomingIndex);
        setIsTransitioning(false);
      }, 240);
    }, 2200);

    return () => window.clearInterval(interval);
  }, [activeIconIndex, iconInView]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <motion.section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0a0a0a] lg:h-screen"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-20 sm:gap-10 sm:px-8 sm:py-24 lg:h-full lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-16 lg:py-16">
        <motion.div variants={panelVariants} className="flex min-h-0 flex-col justify-center lg:justify-end">
          <span className="inline-block w-fit border border-white/20 px-3 py-1.5 text-[10px] font-light uppercase tracking-[0.35em] text-white/75">
            About
          </span>

          <h2 className="mt-7 max-w-2xl text-4xl font-bold uppercase leading-[0.92] tracking-tight text-white sm:text-5xl md:text-6xl">
            Construo experiências
            <br />
            com foco em clareza
            <br />
            e consistência.
          </h2>

          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-white/60 sm:text-base">
            Desenvolvedor full stack com atenção ao produto, à performance e à
            experiência de quem usa.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {traits.map((trait) => (
              <div
                key={trait}
                className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-xs font-light uppercase tracking-[0.22em] text-white/55 backdrop-blur-md"
              >
                {trait}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={panelVariants} className="relative flex items-center justify-center">
          <div className="absolute inset-0 overflow-hidden rounded-[32px] border border-white/10 bg-black/30">
            <motion.div
              className="absolute inset-0"
              style={{ y: imageY, scale: 1.12 }}
            >
              <Image
                src="/projects_edit.png"
                alt=""
                aria-hidden
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/50 via-35% to-black/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_38%)]" />
          </div>

          <div
            ref={iconRef}
            className="relative z-10 mt-auto flex w-full max-w-[26rem] flex-col rounded-[28px] border border-white/10 bg-black/35 p-4 backdrop-blur-xl sm:p-5 lg:absolute lg:bottom-8 lg:right-8 lg:p-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <p className="text-[10px] font-light uppercase tracking-[0.3em] text-white/45">
                Stack
              </p>
              <p className="text-[10px] font-light uppercase tracking-[0.3em] text-white/30">
                Rotating
              </p>
            </div>

            <div className="relative flex h-[180px] items-center justify-center sm:h-[220px] lg:h-[280px]">
              <motion.div
                key={`current-${stackIcons[activeIconIndex].label}`}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4"
                initial={false}
                animate={
                  isTransitioning
                    ? { opacity: 0, x: -10, scale: 0.98 }
                    : { opacity: 1, x: 0, scale: 1 }
                }
                transition={{ duration: 0.24, ease: "easeInOut" }}
              >
                {(() => {
                  const ActiveIcon = stackIcons[activeIconIndex].Icon;
                  return <ActiveIcon height={60} width={60} />;
                })()}
                <p className="text-[10px] font-light uppercase tracking-[0.32em] text-white/55">
                  {stackIcons[activeIconIndex].label}
                </p>
              </motion.div>

              <motion.div
                key={`next-${stackIcons[nextIconIndex].label}`}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4"
                initial={{ opacity: 0, x: 10, scale: 0.98 }}
                animate={
                  isTransitioning
                    ? { opacity: 1, x: 0, scale: 1 }
                    : { opacity: 0, x: 10, scale: 0.98 }
                }
                transition={{ duration: 0.24, ease: "easeInOut" }}
              >
                {(() => {
                  const NextIcon = stackIcons[nextIconIndex].Icon;
                  return <NextIcon height={60} width={60} />;
                })()}
                <p className="text-[10px] font-light uppercase tracking-[0.32em] text-white/55">
                  {stackIcons[nextIconIndex].label}
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
