import { ReactNode } from "react";
import {
  JavaScriptIcon,
  NextJsIcon,
  PostgreesIcon,
  PrismaIcon,
  ReactIcon,
  TailwindIcon,
  TypeScriptIcon,
  DockerIcon,
  NodeJsIcon,
  ExpressIcon,
  AxiosIcon,
} from "../icons/technologies-icons";

interface ProjectTechnologiesProps {
  technologies: string[];
  size?: "sm" | "md";
  max?: number;
}

const iconFor: Record<string, (size: number) => ReactNode> = {
  React: (s) => <ReactIcon height={s} width={s} />,
  JavaScript: (s) => <JavaScriptIcon height={s} width={s} />,
  TypeScript: (s) => <TypeScriptIcon height={s} width={s} />,
  "Next.js": (s) => <NextJsIcon height={s} width={s} />,
  Tailwind: (s) => <TailwindIcon height={s} width={s} />,
  Prisma: (s) => <PrismaIcon height={s} width={s} />,
  PostgreeSQL: (s) => <PostgreesIcon height={s} width={s} />,
  PostgreSQL: (s) => <PostgreesIcon height={s} width={s} />,
  Docker: (s) => <DockerIcon height={s + 3} width={s + 3} />,
  NodeJs: (s) => <NodeJsIcon height={s} width={s} />,
  "Node.js": (s) => <NodeJsIcon height={s} width={s} />,
  Express: (s) => <ExpressIcon height={s} width={s} />,
  Axios: (s) => <AxiosIcon height={s} width={s} />,
};

const labelFor: Record<string, string> = {
  PostgreeSQL: "PostgreSQL",
  NodeJs: "Node.js",
};

export function techLabel(tech: string) {
  return labelFor[tech] ?? tech;
}

const ProjectTechnologies = ({ technologies, size = "sm", max }: ProjectTechnologiesProps) => {
  const shown = max ? technologies.slice(0, max) : technologies;
  const rest = max ? technologies.length - shown.length : 0;
  const iconSize = size === "sm" ? 14 : 18;
  const chip =
    size === "sm"
      ? "gap-1.5 px-2.5 py-1 text-[12px]"
      : "gap-2 px-3.5 py-2 text-sm";

  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((tech) => (
        <li
          key={tech}
          className={`inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] font-medium text-paper/75 ${chip}`}
        >
          {iconFor[tech] && <span className="flex shrink-0 items-center">{iconFor[tech](iconSize)}</span>}
          {techLabel(tech)}
        </li>
      ))}
      {rest > 0 && (
        <li className={`inline-flex items-center rounded-full border border-white/10 font-mono text-paper/45 ${chip}`}>
          +{rest}
        </li>
      )}
    </ul>
  );
};

export default ProjectTechnologies;
