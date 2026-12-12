import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { getProjectBySlug, getProjects } from "../../_actions/projects";
import ProjectTechnologies from "../../_components/technologies";
import FooterSection from "../../_components/footer-section";

type ProjectDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const response = await getProjects();
  return (response.data ?? []).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const response = await getProjectBySlug(slug);
  if (!response.success || !response.data) return { title: "Projeto não encontrado" };
  const project = response.data;
  return {
    title: project.name,
    description: project.description,
    openGraph: project.images[0] ? { images: [{ url: project.images[0] }] } : undefined,
  };
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { slug } = await params;
  const response = await getProjectBySlug(slug);

  if (!response.success || !response.data) {
    notFound();
  }

  const project = response.data;
  const [cover, ...gallery] = project.images;
  const inProgress = project.status === "In Progress";

  return (
    <>
      <main id="main" className="min-h-screen bg-ink text-paper">
        <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14 lg:px-12">
          <Link
            href="/#projects"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 pl-3 pr-4 text-[13px] font-medium text-paper/75 transition-colors hover:border-white/40 hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar aos projetos
          </Link>

          <header className="reveal-up mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/50">{project.category}</p>
              <h1 className="mt-5 text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">
                {project.name}
              </h1>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {project.project && (
                <a
                  href={project.project}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
                >
                  Ver em produção
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold transition-colors hover:border-white/50 hover:bg-white/[0.06]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.75} />
                  Código
                </a>
              )}
            </div>
          </header>

          {cover && (
            <div
              className="reveal-up relative mt-12 aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
              style={{ ["--delay" as string]: "150ms" }}
            >
              <Image
                src={cover}
                alt={`Tela principal do projeto ${project.name}`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-top"
              />
            </div>
          )}

          <section className="mt-16 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[0.8fr_1.2fr]">
            <dl className="grid grid-cols-2 gap-8 self-start lg:grid-cols-1">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/40">Status</dt>
                <dd className={`mt-2 text-sm font-semibold ${inProgress ? "text-amber-300" : "text-emerald-300"}`}>
                  {inProgress ? "Em andamento" : "Concluído"}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/40">Categoria</dt>
                <dd className="mt-2 text-sm font-semibold">{project.category}</dd>
              </div>
            </dl>
            <div>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/40">Sobre o projeto</h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-paper/75 sm:text-xl">{project.description}</p>
              <h2 className="mt-10 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/40">Tecnologias</h2>
              <div className="mt-4">
                <ProjectTechnologies technologies={project.technologies} size="md" />
              </div>
            </div>
          </section>

          {gallery.length > 0 && (
            <section aria-label="Galeria" className="mt-20 grid gap-4 sm:grid-cols-2">
              {gallery.map((image, index) => (
                <div
                  key={`${project.slug}-${index}`}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] first:sm:col-span-2"
                >
                  <Image
                    src={image}
                    alt={`${project.name}, tela ${index + 2}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </section>
          )}
        </div>
      </main>
      <FooterSection />
    </>
  );
}
