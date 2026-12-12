"use client";

import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { navigationItems, site, socialLinks } from "../_lib/site";

export default function FooterSection() {
  const lenis = useLenis();

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="mx-auto w-full max-w-7xl px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div>
            <p className="text-lg font-bold tracking-tight text-paper">{site.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/45">
              {site.role}. Sites, sistemas e assistentes virtuais.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/35">Navegação</p>
            <ul className="mt-4 space-y-2.5">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a href={`/#${item.id}`} className="text-sm text-paper/65 transition-colors hover:text-paper">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/35">Redes</p>
            <ul className="mt-4 space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target={link.name === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="text-sm text-paper/65 transition-colors hover:text-paper"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="button"
              onClick={toTop}
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/15 pl-4 pr-3 text-[13px] font-medium text-paper/75 transition-colors hover:border-white/40 hover:text-paper"
            >
              Voltar ao topo
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-16 select-none whitespace-nowrap text-center text-[clamp(2.25rem,9.5vw,10rem)] font-black uppercase leading-[0.8] tracking-[-0.05em] text-paper/[0.06]"
        >
          Marcos Araújo
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.fullName}. Todos os direitos reservados.</p>
          <p>Feito com Next.js, Tailwind e Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
