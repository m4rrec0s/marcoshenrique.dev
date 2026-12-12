import {
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithubactions,
  siGo,
  siJavascript,
  siLinux,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siSpringboot,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siWhatsapp,
  type SimpleIcon,
} from "simple-icons";

export type Tech = {
  name: string;
  /** Brands without an icon in simple-icons (AWS, OpenAI) render as an initials badge. */
  icon?: SimpleIcon;
  initials?: string;
};

export type TechGroup = {
  title: string;
  items: Tech[];
};

// Mirrors the "Competências técnicas" section of the 2026 résumé.
export const techGroups: TechGroup[] = [
  {
    title: "Front-end",
    items: [
      { name: "Next.js", icon: siNextdotjs },
      { name: "React", icon: siReact },
      { name: "TypeScript", icon: siTypescript },
      { name: "JavaScript", icon: siJavascript },
      { name: "React Native", icon: siReact },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    title: "Back-end",
    items: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "Python", icon: siPython },
      { name: "FastAPI", icon: siFastapi },
      { name: "Java", icon: siOpenjdk },
      { name: "Spring Boot", icon: siSpringboot },
      { name: "Go", icon: siGo },
    ],
  },
  {
    title: "IA e automação",
    items: [
      { name: "MCP", icon: siModelcontextprotocol },
      { name: "OpenAI", initials: "AI" },
      { name: "RAG", initials: "RG" },
      { name: "n8n", icon: siN8n },
      { name: "WhatsApp", icon: siWhatsapp },
    ],
  },
  {
    title: "Dados",
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Prisma", icon: siPrisma },
      { name: "MongoDB", icon: siMongodb },
      { name: "MySQL", icon: siMysql },
      { name: "SQLite", icon: siSqlite },
    ],
  },
  {
    title: "Cloud e DevOps",
    items: [
      { name: "AWS", initials: "AWS" },
      { name: "Docker", icon: siDocker },
      { name: "GitHub Actions", icon: siGithubactions },
      { name: "Linux", icon: siLinux },
      { name: "Git", icon: siGit },
    ],
  },
];

export const techCount = techGroups.reduce((total, group) => total + group.items.length, 0);

/** Brand colour, or the site's paper tone when the brand colour is too dark for a dark UI. */
export function brandColor(hex: string) {
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.28 ? "#f2ece4" : `#${hex}`;
}
