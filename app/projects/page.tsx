import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjects, type Project } from "../_actions/projects";
import ProjectTechnologies from "../_components/technologies";
import FooterSection from "../_components/footer-section";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos de Marcos Araújo, desenvolvedor full stack: e-commerce, aplicações web e sites institucionais.",
};

export default async function ProjectsPage() {
  const response = await getProjects();
  const projects: Project[] = response.success && response.data ? response.data : [];

  return (
    <>
      <main id="main" className="min-h-screen bg-ink text-paper">
        <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14 lg:px-12">
          <Link
            href="/#projects"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 pl-3 pr-4 text-[13px] font-medium text-paper/75 transition-colors hover:border-white/40 hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>

          <header className="mt-14 max-w-3xl reveal-up">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/50">
              Arquivo · {String(projects.length).padStart(2, "0")} projetos
            </p>
            <h1 className="mt-5 text-[clamp(2.75rem,8vw,6rem)] font-bold leading-[0.95] tracking-[-0.035em]">
              Projetos
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-paper/55 sm:text-lg">
              Todos os sites e sistemas que já publiquei.
            </p>
          </header>

          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                className="reveal-up"
                style={{ ["--delay" as string]: `${120 + index * 70}ms` }}
              >
                <article className="group">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                  >
                    {project.images[0] && (
                      <Image
                        src={project.images[0]}
                        alt={`Tela do projeto ${project.name}`}
                        fill
                        priority={index < 2}
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    )}
                    <span className="absolute left-4 top-4 font-mono text-[11px] text-paper/90 mix-blend-difference">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/40">
                        {project.category}
                      </p>
                      <h2 className="mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">
                        <Link href={`/projects/${project.slug}`} className="hover:underline hover:decoration-paper/30 hover:underline-offset-4">
                          {project.name}
                        </Link>
                      </h2>
                    </div>
                    {project.project && (
                      <a
                        href={project.project}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir ${project.name} em produção`}
                        className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-4 text-[13px] font-semibold transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-paper/55">{project.description}</p>
                  <div className="mt-4">
                    <ProjectTechnologies technologies={project.technologies} max={5} />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
