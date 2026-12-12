"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { techCount, techGroups } from "../_lib/tech";
import { EASE_OUT } from "../_lib/site";
import TechLogo from "./tech-logo";

/* ── Script ──────────────────────────────────────────────────────────── */

type Step =
  | { kind: "prompt"; text: string }
  | { kind: "think"; ms: number }
  | { kind: "answer"; text: string }
  | { kind: "tool"; name: string; arg: string; result: string }
  | { kind: "logos" }
  | { kind: "pause"; ms: number };

const script: Step[] = [
  { kind: "pause", ms: 450 },
  { kind: "prompt", text: "quem é você?" },
  { kind: "think", ms: 800 },
  {
    kind: "answer",
    text: "Sou o Marcos, desenvolvedor full stack de Campina Grande (PB). Trabalho remoto, criando sites e sistemas para empresas.",
  },
  { kind: "pause", ms: 500 },
  { kind: "prompt", text: "e com inteligência artificial?" },
  { kind: "think", ms: 900 },
  {
    kind: "answer",
    text: "Criei a Ana, uma assistente virtual que atende os clientes da Cesto d'Amore pelo WhatsApp. Ela tira dúvidas, mostra produtos e chama alguém da equipe quando precisa.",
  },
  { kind: "pause", ms: 350 },
  { kind: "prompt", text: "com quais tecnologias você trabalha?" },
  {
    kind: "tool",
    name: "Read",
    arg: "tecnologias.json",
    result: `${techCount} tecnologias`,
  },
  { kind: "logos" },
  { kind: "pause", ms: 500 },
  { kind: "answer", text: "Meus projetos estão logo abaixo." },
];

type Line =
  | { id: number; kind: "prompt"; text: string; done: boolean }
  | { id: number; kind: "think" }
  | { id: number; kind: "answer"; text: string; done: boolean }
  | { id: number; kind: "tool"; name: string; arg: string; result: string; done: boolean }
  | { id: number; kind: "logos" };

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const jitter = (min: number, max: number) => min + Math.random() * (max - min);

/** Splits text the way an LLM streams it: word-ish tokens with their trailing space. */
function tokenize(text: string) {
  return text.match(/\S{1,6}|\s+/g) ?? [text];
}

function useTerminalScript(start: boolean, instant: boolean) {
  const [lines, setLines] = useState<Line[]>([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!start) return;
    let cancelled = false;
    let nextId = 0;

    if (instant) {
      const all: Line[] = [];
      for (const step of script) {
        if (step.kind === "prompt") all.push({ id: nextId++, kind: "prompt", text: step.text, done: true });
        if (step.kind === "answer") all.push({ id: nextId++, kind: "answer", text: step.text, done: true });
        if (step.kind === "tool") all.push({ id: nextId++, kind: "tool", name: step.name, arg: step.arg, result: step.result, done: true });
        if (step.kind === "logos") all.push({ id: nextId++, kind: "logos" });
      }
      setLines(all);
      setFinished(true);
      return;
    }

    const update = (id: number, patch: Partial<Line>) =>
      setLines((current) => current.map((line) => (line.id === id ? ({ ...line, ...patch } as Line) : line)));

    (async () => {
      setLines([]);
      setFinished(false);

      for (const step of script) {
        if (cancelled) return;

        if (step.kind === "pause") {
          await sleep(step.ms);
        } else if (step.kind === "prompt") {
          const id = nextId++;
          setLines((current) => [...current, { id, kind: "prompt", text: "", done: false }]);
          for (let i = 1; i <= step.text.length; i++) {
            if (cancelled) return;
            update(id, { text: step.text.slice(0, i) });
            await sleep(jitter(45, 95));
          }
          await sleep(260);
          update(id, { done: true });
        } else if (step.kind === "think") {
          const id = nextId++;
          setLines((current) => [...current, { id, kind: "think" }]);
          await sleep(step.ms);
          setLines((current) => current.filter((line) => line.id !== id));
        } else if (step.kind === "answer") {
          const id = nextId++;
          setLines((current) => [...current, { id, kind: "answer", text: "", done: false }]);
          let shown = "";
          for (const token of tokenize(step.text)) {
            if (cancelled) return;
            shown += token;
            update(id, { text: shown });
            await sleep(/[.,:!?]$/.test(token) ? jitter(90, 160) : jitter(18, 42));
          }
          update(id, { done: true });
        } else if (step.kind === "tool") {
          const id = nextId++;
          setLines((current) => [...current, { id, kind: "tool", name: step.name, arg: step.arg, result: step.result, done: false }]);
          await sleep(750);
          update(id, { done: true });
        } else if (step.kind === "logos") {
          setLines((current) => [...current, { id: nextId++, kind: "logos" }]);
          await sleep(techCount * 45 + 600);
        }
      }
      if (!cancelled) setFinished(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [start, instant]);

  return { lines, finished };
}

/* ── View ────────────────────────────────────────────────────────────── */

const Caret = () => (
  <span aria-hidden className="ml-[0.1em] inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] animate-pulse bg-paper/85" />
);

const Bullet = ({ tone = "text-paper" }: { tone?: string }) => (
  <span aria-hidden className={`mr-[0.7em] inline-block select-none ${tone}`}>●</span>
);

type TerminalProps = {
  start: boolean;
  className?: string;
};

export default function Terminal({ start, className = "" }: TerminalProps) {
  const reduceMotion = useReducedMotion();
  const { lines, finished } = useTerminalScript(start, !!reduceMotion);
  const bodyRef = useRef<HTMLDivElement>(null);
  const logosShown = lines.some((line) => line.kind === "logos");

  // Keep the newest line in view, like a real terminal.
  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  return (
    <div className={`flex h-full flex-col bg-[#0c0c0d] font-mono text-paper ${className}`}>
      {/* Title bar */}
      <div className="flex shrink-0 items-center gap-[0.5em] border-b border-white/[0.06] px-[1em] py-[0.65em]">
        <span className="h-[0.7em] w-[0.7em] rounded-full bg-white/15" />
        <span className="h-[0.7em] w-[0.7em] rounded-full bg-white/15" />
        <span className="h-[0.7em] w-[0.7em] rounded-full bg-white/15" />
        <span className="ml-[0.8em] text-[0.8em] text-paper/40">marcos@portfolio: ~/sobre</span>
      </div>

      <div ref={bodyRef} className="hide-scrollbar flex-1 overflow-hidden px-[1.25em] pb-[1em] pt-[1em] leading-[1.6]">
        {/* Welcome box */}
        <div className="rounded-[0.5em] border border-[#34d399]/50 px-[1em] py-[0.7em]">
          <p>
            <span className="text-[#34d399]">✦</span> Bem-vindo ao <span className="font-medium">marcos.dev</span>
          </p>
          <p className="text-paper/40">
            &nbsp;&nbsp;um pouco sobre mim · <span className="text-paper/60">v2026.12</span>
          </p>
        </div>

        <div className="mt-[1em] space-y-[0.9em]" aria-live="polite">
          {lines.map((line) => {
            switch (line.kind) {
              case "prompt":
                return (
                  <p key={line.id} className="rounded-[0.35em] bg-white/[0.04] px-[0.6em] py-[0.15em] text-paper/90">
                    <span className="mr-[0.6em] text-paper/45">&gt;</span>
                    {line.text}
                    {!line.done && <Caret />}
                  </p>
                );
              case "think":
                return (
                  <p key={line.id} className="text-[#34d399]">
                    <span className="inline-block animate-spin [animation-duration:2.4s]">✦</span>{" "}
                    <span className="bg-gradient-to-r from-[#34d399] via-paper to-[#34d399] bg-[length:200%_100%] bg-clip-text text-transparent [animation:shimmer_1.6s_linear_infinite]">
                      Pensando…
                    </span>
                  </p>
                );
              case "answer":
                return (
                  <p key={line.id} className="flex text-paper/85">
                    <Bullet />
                    <span>
                      {line.text}
                      {!line.done && <Caret />}
                    </span>
                  </p>
                );
              case "tool":
                return (
                  <div key={line.id}>
                    <p>
                      <Bullet tone={line.done ? "text-emerald-400" : "animate-pulse text-paper/50"} />
                      <span className="font-medium">{line.name}</span>
                      <span className="text-paper/50">({line.arg})</span>
                    </p>
                    {line.done && (
                      <p className="pl-[1.2em] text-paper/45">
                        <span className="mr-[0.5em]">⎿</span>
                        {line.result}
                      </p>
                    )}
                  </div>
                );
              case "logos":
                return <LogoGrid key={line.id} instant={!!reduceMotion} />;
            }
          })}

          {finished && (
            <p className="text-paper/80">
              <span className="mr-[0.6em] text-paper/45">&gt;</span>
              <Caret />
            </p>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex shrink-0 items-center justify-between border-t border-white/[0.06] px-[1em] py-[0.45em] text-[0.75em] text-paper/35">
        <span>{finished ? "pronto" : start ? "gerando…" : "aguardando"}</span>
        <span>{logosShown ? `${techCount} tecnologias` : "zsh"}</span>
      </div>
    </div>
  );
}

function LogoGrid({ instant }: { instant: boolean }) {
  let index = 0;
  return (
    <div className="grid grid-cols-2 gap-x-[1.5em] gap-y-[0.9em] pl-[1.2em] md:grid-cols-5">
      {techGroups.map((group) => (
        <div key={group.title}>
          <p className="mb-[0.35em] text-[0.78em] uppercase tracking-[0.12em] text-paper/35">{group.title}</p>
          <ul className="space-y-[0.28em]">
            {group.items.map((tech) => {
              const delay = instant ? 0 : index++ * 0.045;
              return (
                <motion.li
                  key={`${group.title}-${tech.name}`}
                  className="flex items-center gap-[0.55em]"
                  initial={instant ? false : { opacity: 0, x: -6, filter: "blur(4px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.45, ease: EASE_OUT, delay }}
                >
                  {tech.icon ? (
                    <TechLogo icon={tech.icon} className="h-[1.05em] w-[1.05em] shrink-0" />
                  ) : (
                    <span
                      aria-hidden
                      className="flex h-[1.05em] min-w-[1.05em] shrink-0 items-center justify-center rounded-[0.2em] bg-paper/90 px-[0.15em] text-[0.5em] font-bold leading-none text-ink"
                    >
                      {tech.initials}
                    </span>
                  )}
                  <span className="truncate text-[0.92em] text-paper/80">{tech.name}</span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
