"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { ArrowUpRight, Check, Copy, Loader2, Send } from "lucide-react";
import { site, socialLinks } from "../_lib/site";
import { Reveal, SectionLabel, SplitReveal } from "./motion";

// three.js is only downloaded when the contact section gets close to the viewport.
const GlobeCanvas = dynamic(() => import("./globe-canvas"), { ssr: false });

const fieldClass =
  "peer w-full rounded-none border-0 border-b border-white/15 bg-transparent px-0 pb-3 pt-6 text-base text-paper outline-none transition-colors placeholder:text-transparent focus:border-paper disabled:opacity-50";
const labelClass =
  "pointer-events-none absolute left-0 top-6 origin-left text-base text-paper/45 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-paper/70 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const nearViewport = useInView(sectionRef, { once: true, margin: "600px 0px" });
  const inViewport = useInView(sectionRef, { margin: "0px" });

  const sendEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      await emailjs.send(
        "service_9imxb9n",
        "template_xzh95cr",
        { from_name: name, email, message },
        "SwASm4lOIMWCS8BU-",
      );
      toast.success("Mensagem enviada. Respondo no e-mail que você informou.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Falha ao enviar mensagem", error);
      toast.error(`Não foi possível enviar. Escreva direto para ${site.email}.`);
    } finally {
      setIsLoading(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success("E-mail copiado");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section ref={sectionRef} id="contact" aria-labelledby="contact-title" className="relative z-10 -mt-10 overflow-hidden rounded-t-[2.5rem] bg-ink shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.35)] sm:-mt-14 sm:rounded-t-[3.5rem]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(242,236,228,0.07),transparent_70%)]"
      />

      {/* WebGL globe */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-4 h-[360px] w-[360px] opacity-60 sm:-right-20 sm:h-[480px] sm:w-[480px] lg:-right-[8%] lg:top-[8%] lg:h-[min(820px,62vw)] lg:w-[min(820px,62vw)] lg:opacity-90"
      >
        {nearViewport && <GlobeCanvas active={inViewport} />}
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24 lg:px-12 lg:py-40">
        <div>
          <SectionLabel index="05">Contato</SectionLabel>
          <SplitReveal
            text="Vamos conversar"
            className="mt-5 text-balance text-[clamp(2.5rem,7.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-paper"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-paper/60 sm:text-lg">
              Estou disponível para novas oportunidades. Mande uma mensagem ou
              escreva para o meu e-mail.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/40">E-mail</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="break-all text-xl font-semibold text-paper underline decoration-paper/25 decoration-1 underline-offset-[6px] transition-colors hover:decoration-paper sm:text-2xl"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copiar e-mail"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-white/40 hover:text-paper"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/40">Redes</p>
            <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
              {socialLinks
                .filter((link) => link.name !== "Email")
                .map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-4 text-paper/80 transition-colors hover:text-paper"
                    >
                      <span className="flex items-center gap-3">
                        <link.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                        <span className="text-[15px] font-semibold">{link.name}</span>
                        <span className="hidden text-sm text-paper/35 sm:inline">@{link.handle}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-paper/40 transition-all duration-300 group-hover:rotate-45 group-hover:text-paper" />
                    </a>
                  </li>
                ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:pt-24">
          <form
            onSubmit={sendEmail}
            className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-sm sm:p-10"
          >
            <p className="text-lg font-semibold text-paper">Mande uma mensagem</p>
            <p className="mt-1 text-sm text-paper/45">Todos os campos são obrigatórios.</p>

            <div className="mt-8 space-y-7">
              <div className="relative">
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={isLoading}
                  className={fieldClass}
                />
                <label htmlFor="contact-name" className={labelClass}>
                  Seu nome
                </label>
              </div>

              <div className="relative">
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className={fieldClass}
                  suppressHydrationWarning
                />
                <label htmlFor="contact-email" className={labelClass}>
                  Seu e-mail
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Mensagem"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  disabled={isLoading}
                  rows={4}
                  className={`${fieldClass} resize-none leading-relaxed`}
                />
                <label htmlFor="contact-message" className={labelClass}>
                  Conte sobre a vaga ou o projeto
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group mt-10 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-paper text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.015] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Enviando…
                </>
              ) : (
                <>
                  Enviar mensagem
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
