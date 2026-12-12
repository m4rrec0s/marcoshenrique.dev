"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/m4rrec0s",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/marcos-henrique-araujo",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/marcos_henrique_eu",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:riquecrft@gmail.com",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 },
  },
};

export default function HomeEntry() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex h-[100svh] w-full overflow-hidden"
    >
      {/* Social icons - Left edge */}
      <motion.div
        className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-6 lg:flex"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        {socialLinks.map((link) => (
          <motion.a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            className="group flex h-11 w-11 items-center justify-center border border-white/15 text-white/60 transition-all hover:border-white/40 hover:text-white"
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <link.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </motion.a>
        ))}
      </motion.div>

      {/* Background - Full black with gradient overlay */}
      <div className="absolute inset-0 z-0 bg-[#0a0a0a]" />

      {/* Portrait image - Right side */}
      <motion.div
        className="absolute inset-y-0 right-0 z-0 w-full md:w-[60%] lg:w-[55%]"
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        style={{ y: imageY }}
      >
        <div className="relative h-full w-full">
          <Image
            src="/banner.svg"
            alt=""
            aria-hidden
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            quality={100}
            className="object-cover object-right grayscale"
            style={{ filter: "grayscale(100%) contrast(1.1)" }}
          />
          {/* Gradient overlay from left to blend with black background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 via-30% to-transparent md:via-transparent" />
        </div>
      </motion.div>

      {/* Content - Left side */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-6 sm:px-8 lg:px-16"
      >
        <motion.div
          className="flex max-w-2xl flex-col items-start"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Small label */}
          <motion.span
            variants={itemVariants}
            className="inline-block border border-white/20 px-3 py-1.5 text-[10px] font-light uppercase tracking-[0.35em] text-white/70"
          >
            Full Stack Developer
          </motion.span>

          {/* Main title */}
          <motion.h1
            variants={itemVariants}
            className="mt-8 text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Marcos
            <br />
            Araújo
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-8 max-w-md text-sm font-light leading-relaxed text-white/60 sm:text-base"
          >
            Desenvolvedor full stack com experiência em Next.js, React,
            TypeScript, Node e várias outras stacks. Apaixonado por tecnologia,
            inovação e a satisfação do usuário.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="https://docs.google.com/document/d/1jgOX7m6fNqQdnEX_oa3ZQ2Roki2sdK_9/edit?usp=drive_link&ouid=101988238188647654288&rtpof=true&sd=true"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[52px] items-center border border-white/30 px-8 text-[11px] font-light uppercase tracking-[0.25em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
            >
              Ver Currículo
            </Link>
            <Link
              href="#contact"
              className="group inline-flex min-h-[52px] items-center border border-white/30 px-8 text-[11px] font-light uppercase tracking-[0.25em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
            >
              Vamos Conversar
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
