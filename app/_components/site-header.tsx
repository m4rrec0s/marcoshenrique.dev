"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useLenis } from "lenis/react";
import LogoMark from "./logo";
import { EASE_OUT, navigationItems, site, socialLinks } from "../_lib/site";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best: string | null = null;
        let bestRatio = 0;
        visible.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        });
        setActive(best);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.5, 1] },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = navigationItems.map((item) => item.id);

export default function SiteHeader() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 24);
    if (menuOpen) return;
    setHidden(current > 320 && current > previous + 2);
    if (current < previous - 2) setHidden(false);
  });

  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, lenis]);

  const goTo = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    // Wait a frame so the menu's scroll lock is released first.
    requestAnimationFrame(() => {
      if (lenis) lenis.scrollTo(target, { duration: 1.4 });
      else target.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[100]"
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
      >
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled || menuOpen
              ? "border-b border-white/[0.07] bg-ink/75 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
            <Link
              href="/#home"
              onClick={goTo("home")}
              aria-label="Marcos Araújo, voltar ao início"
              className="group flex items-center gap-3"
            >
              <LogoMark className="h-9 w-9 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-6" />
              <span className="flex flex-col leading-none">
                <span className="text-[13px] font-semibold tracking-tight text-paper">
                  Marcos Araújo
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
                  Full Stack Dev
                </span>
              </span>
            </Link>

            <nav aria-label="Principal" className="hidden items-center lg:flex">
              <ul className="flex items-center gap-1">
                {navigationItems.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={goTo(item.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative inline-flex h-10 items-center px-3.5 text-[13px] font-medium transition-colors duration-300 ${
                          isActive ? "text-paper" : "text-paper/55 hover:text-paper"
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-dot"
                            className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-paper"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                onClick={goTo("contact")}
                className="group hidden h-10 items-center gap-1.5 rounded-full bg-paper pl-4 pr-3 text-[13px] font-semibold text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
              >
                Fale comigo
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                className="relative flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/15 transition-colors hover:ring-white/35 lg:hidden"
              >
                <span className="sr-only">Menu</span>
                <span
                  aria-hidden
                  className={`absolute h-px w-[18px] bg-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "rotate-45" : "-translate-y-[4px]"
                  }`}
                />
                <span
                  aria-hidden
                  className={`absolute h-px w-[18px] bg-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "-rotate-45" : "translate-y-[4px]"
                  }`}
                />
              </button>
            </div>
          </div>

          <motion.div
            aria-hidden
            className="absolute bottom-0 left-0 right-0 h-px origin-left bg-paper/70"
            style={{ scaleX: progress }}
          />
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="fixed inset-0 z-[90] flex flex-col bg-ink px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 sm:px-8 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Menu" className="flex-1">
              <ul className="flex flex-col">
                {navigationItems.map((item, index) => (
                  <li key={item.id} className="overflow-hidden border-b border-white/[0.08]">
                    <motion.a
                      href={`#${item.id}`}
                      onClick={goTo(item.id)}
                      className="flex items-baseline justify-between py-4"
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 + index * 0.05 }}
                    >
                      <span
                        className={`text-[clamp(2.2rem,10vw,3.5rem)] font-bold uppercase leading-none tracking-tight ${
                          active === item.id ? "text-paper" : "text-paper/80"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-paper/35">
                        0{index + 1}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="flex flex-col gap-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <a
                href={`mailto:${site.email}`}
                className="text-lg font-medium text-paper underline decoration-paper/30 underline-offset-8"
              >
                {site.email}
              </a>
              <ul className="flex gap-3">
                {socialLinks
                  .filter((link) => link.name !== "Email")
                  .map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-white/15 text-paper/75 transition-colors hover:text-paper hover:ring-white/40"
                      >
                        <link.icon className="h-5 w-5" strokeWidth={1.5} />
                      </a>
                    </li>
                  ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
