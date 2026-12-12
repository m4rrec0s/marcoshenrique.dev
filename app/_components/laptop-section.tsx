"use client";

import { useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { DESKTOP_QUERY, useMediaQuery } from "../_lib/use-media-query";
import LogoMark from "./logo";
import { SectionLabel } from "./motion";
import Terminal from "./terminal";

/**
 * A laptop built from CSS 3D planes. Scroll opens the lid, the screen powers on
 * and a terminal streams an introduction. On small screens the camera then
 * "dives" through the display into a full-size terminal card.
 */
export default function LaptopSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const reduceMotion = useReducedMotion();
  const live = !reduceMotion;
  const [started, setStarted] = useState(false);

  const { scrollYProgress: p } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Lid: -90° lies closed on the deck, small positive values lean it back.
  const lid = useTransform(p, [0.04, 0.34], [-90, isDesktop ? 6 : 4]);
  // Camera: starts above the machine and comes down to face the screen.
  const tilt = useTransform(p, [0, 0.34, 0.52], [-38, -18, isDesktop ? -6 : -12]);
  const scale = useTransform(p, [0, 0.14, 0.42, 0.62], isDesktop ? [0.74, 0.9, 0.9, 1] : [0.86, 1, 1, 1]);
  const lift = useTransform(
    p,
    [0, 0.12, 0.36, 0.52],
    isDesktop ? ["-6vh", "-17vh", "-9vh", "-6vh"] : ["-4vh", "-12vh", "-8vh", "-6vh"],
  );
  const screenOn = useTransform(p, [0.3, 0.38], [0, 1]);
  const screenOff = useTransform(screenOn, (value) => 1 - value);
  const flash = useTransform(p, [0.3, 0.335, 0.4], [0, 0.45, 0]);
  const glow = useTransform(screenOn, [0, 1], [0, 1]);
  const shadowScale = useTransform(lid, [-90, 6], [0.8, 1]);
  const headingOpacity = useTransform(p, [0, 0.16, 0.28], [1, 1, 0]);
  const headingY = useTransform(p, [0, 0.28], [0, -48]);

  // Mobile only: dive through the screen into a full-size terminal.
  const diveScale = useTransform(p, [0.42, 0.6], [1, 3]);
  const diveOpacity = useTransform(p, [0.46, 0.58], [1, 0]);
  const cardOpacity = useTransform(p, [0.5, 0.6], [0, 1]);
  const cardScale = useTransform(p, [0.5, 0.64], [0.86, 1]);
  const cardEvents = useTransform(cardOpacity, (value) => (value > 0.5 ? "auto" : "none"));

  const startAt = isDesktop ? 0.38 : 0.55;
  useMotionValueEvent(p, "change", (value) => {
    if (!started && value >= startAt) setStarted(true);
  });

  const reduced = !live;
  const terminalStarted = started || reduced;

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-labelledby="stack-title"
      className={`relative bg-ink ${reduced ? "" : "h-[340vh] lg:h-[360vh]"}`}
    >
      <div
        className={`${reduced ? "relative py-24" : "sticky top-0 h-[100svh]"} flex w-full flex-col items-center justify-center overflow-hidden`}
      >
        {/* Ambient light from the screen */}
        <motion.div
          aria-hidden
          style={{ opacity: reduced ? 1 : glow }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[120vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.10),rgba(242,236,228,0.05)_35%,transparent_65%)]"
        />

        {/* Heading */}
        <motion.div
          style={reduced ? undefined : { opacity: headingOpacity, y: headingY }}
          className="absolute inset-x-0 top-[max(5.5rem,11vh)] z-10 mx-auto flex max-w-7xl flex-col items-center px-5 text-center"
        >
          <SectionLabel index="02">Stack</SectionLabel>
          <h2
            id="stack-title"
            className="mt-5 text-balance text-[clamp(2.1rem,6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em] text-paper"
          >
            Tecnologias
          </h2>
          <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-paper/50">
            Role para abrir o notebook.
          </p>
        </motion.div>

        {/* Laptop */}
        <motion.div
          className="relative z-0"
          style={reduced || isDesktop ? undefined : { scale: diveScale, opacity: diveOpacity }}
        >
          <div
            className="relative"
            style={{
              perspective: "2400px",
              perspectiveOrigin: "50% 15%",
              ["--w" as string]: "min(88vw, 900px, calc((100svh - 13rem) * 1.42))",
            } as CSSProperties}
          >
            <motion.div
              style={{
                rotateX: reduced ? -6 : tilt,
                scale: reduced ? 1 : scale,
                y: reduced ? 0 : lift,
                transformStyle: "preserve-3d",
              }}
              className="relative"
            >
              <div
                className="relative"
                style={{
                  width: "var(--w)",
                  height: "calc(var(--w) * 0.63)",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Lid */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    rotateX: reduced ? 6 : lid,
                    transformOrigin: "50% 100%",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Display side */}
                  <div
                    className="absolute inset-0 rounded-t-[calc(var(--w)*0.028)] rounded-b-[calc(var(--w)*0.006)] bg-[#050505] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] [backface-visibility:hidden]"
                    style={{ padding: "calc(var(--w) * 0.017) calc(var(--w) * 0.017) calc(var(--w) * 0.028)" }}
                  >
                    <span
                      aria-hidden
                      className="absolute left-1/2 top-[calc(var(--w)*0.006)] h-[calc(var(--w)*0.006)] w-[calc(var(--w)*0.006)] -translate-x-1/2 rounded-full bg-white/10"
                    />
                    <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--w)*0.006)] bg-black">
                      {isDesktop || reduced ? (
                        <div className="h-full w-full" style={{ fontSize: "calc(var(--w) * 0.0148)" }}>
                          <Terminal start={terminalStarted} />
                        </div>
                      ) : (
                        <BootScreen />
                      )}

                      {/* Power off / flash / glass */}
                      <motion.div aria-hidden className="absolute inset-0 bg-black" style={{ opacity: reduced ? 0 : screenOff }} />
                      <motion.div aria-hidden className="absolute inset-0 bg-paper" style={{ opacity: reduced ? 0 : flash }} />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0.02)_28%,transparent_45%)]"
                      />
                    </div>
                  </div>

                  {/* Back of the lid */}
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-t-[calc(var(--w)*0.028)] rounded-b-[calc(var(--w)*0.006)] bg-[linear-gradient(160deg,#3a3a3e_0%,#232326_45%,#1a1a1c_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] [backface-visibility:hidden]"
                    style={{ transform: "rotateX(180deg) translateZ(calc(var(--w) * 0.005))" }}
                  >
                    <LogoMark variant="line" className="h-[calc(var(--w)*0.07)] w-[calc(var(--w)*0.07)] text-white/25" />
                  </div>
                </motion.div>

                {/* Deck */}
                <div
                  className="absolute left-0 top-full"
                  style={{
                    width: "var(--w)",
                    height: "calc(var(--w) * 0.66)",
                    transformOrigin: "50% 0%",
                    transform: "translateY(calc(var(--w) * 0.004)) rotateX(90deg)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className="absolute inset-0 rounded-b-[calc(var(--w)*0.03)] rounded-t-[calc(var(--w)*0.008)] bg-[linear-gradient(180deg,#2c2c2f_0%,#222225_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                    {/* Speaker grills + keyboard */}
                    <div className="absolute inset-x-[4%] top-[7%] flex h-[50%] gap-[1.4%]">
                      <span className="w-[7%] rounded-sm bg-[radial-gradient(rgba(0,0,0,0.6)_30%,transparent_31%)] bg-[length:calc(var(--w)*0.008)_calc(var(--w)*0.008)]" />
                      <Keyboard />
                      <span className="w-[7%] rounded-sm bg-[radial-gradient(rgba(0,0,0,0.6)_30%,transparent_31%)] bg-[length:calc(var(--w)*0.008)_calc(var(--w)*0.008)]" />
                    </div>
                    {/* Trackpad */}
                    <div className="absolute bottom-[6%] left-1/2 h-[30%] w-[38%] -translate-x-1/2 rounded-[calc(var(--w)*0.01)] bg-[#262629] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
                  </div>
                  {/* Front lip */}
                  <div
                    className="absolute left-[0.5%] right-[0.5%] top-full rounded-b-[calc(var(--w)*0.02)] bg-[linear-gradient(180deg,#2a2a2d,#141416)]"
                    style={{ height: "calc(var(--w) * 0.016)", transformOrigin: "50% 0%", transform: "rotateX(-90deg)" }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Floor shadow */}
            <motion.div
              aria-hidden
              style={{ scaleX: reduced ? 1 : shadowScale }}
              className="pointer-events-none absolute left-[6%] right-[6%] top-[100%] h-[14%] rounded-[50%] bg-black/70 blur-2xl"
            />
          </div>
        </motion.div>

        {/* Mobile: full-size terminal after the dive */}
        {!isDesktop && !reduced && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 pb-10 pt-20">
            <motion.div
              style={{ opacity: cardOpacity, scale: cardScale, pointerEvents: cardEvents }}
              className="h-[min(74svh,640px)] w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 text-[12px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_0_60px_-10px_rgba(52,211,153,0.15)] sm:text-[13px]"
            >
              <Terminal start={terminalStarted} />
            </motion.div>
          </div>
        )}

        {/* Continue hint */}
        <motion.a
          href="#projects"
          initial={false}
          animate={{ opacity: started ? 1 : 0, y: started ? 0 : 10 }}
          transition={{ duration: 0.6, delay: started ? 3 : 0 }}
          className={`absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45 transition-colors hover:text-paper ${
            reduced ? "hidden" : ""
          }`}
        >
          Continue rolando
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}

const KEY_ROWS = [14, 14, 14, 13, 12, 9];

function Keyboard() {
  return (
    <div className="flex flex-1 flex-col gap-[3%] rounded-[calc(var(--w)*0.006)] bg-[#111113] p-[1.2%]">
      {KEY_ROWS.map((count, row) => (
        <div key={row} className="flex flex-1 gap-[0.9%]">
          {Array.from({ length: count }, (_, key) => (
            <span
              key={key}
              className={`rounded-[calc(var(--w)*0.003)] bg-[linear-gradient(180deg,#1f1f22,#18181a)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] ${
                row === 5 && key === 4 ? "flex-[5]" : row >= 3 && (key === 0 || key === count - 1) ? "flex-[1.8]" : "flex-1"
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function BootScreen() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[12%] bg-[#0c0c0d]">
      <LogoMark variant="line" className="h-[22%] w-[22%] text-paper/80" />
      <div className="h-[2px] w-[34%] overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 animate-[shimmer_1.4s_linear_infinite] bg-[linear-gradient(90deg,transparent,#f2ece4,transparent)] bg-[length:200%_100%]" />
      </div>
    </div>
  );
}
