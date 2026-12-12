import { Github, Instagram, Linkedin, Mail, type LucideIcon } from "lucide-react";

export const site = {
  name: "Marcos Araújo",
  fullName: "Marcos Henrique Araújo",
  role: "Desenvolvedor Full Stack",
  url: "https://marcoshenrique-dev.vercel.app",
  email: "riquecrft@gmail.com",
  resumeUrl:
    "https://docs.google.com/document/d/1jgOX7m6fNqQdnEX_oa3ZQ2Roki2sdK_9/edit?usp=drive_link&ouid=101988238188647654288&rtpof=true&sd=true",
  description:
    "Desenvolvedor full stack em Campina Grande (PB). Crio sites, sistemas e assistentes virtuais que ajudam empresas a vender e atender melhor.",
};

export type SocialLink = {
  name: string;
  handle: string;
  icon: LucideIcon;
  url: string;
};

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    handle: "marcos-henrique-araujo",
    icon: Linkedin,
    url: "https://linkedin.com/in/marcos-henrique-araujo",
  },
  {
    name: "GitHub",
    handle: "m4rrec0s",
    icon: Github,
    url: "https://github.com/m4rrec0s",
  },
  {
    name: "Instagram",
    handle: "marcos_henrique_eu",
    icon: Instagram,
    url: "https://instagram.com/marcos_henrique_eu",
  },
  {
    name: "Email",
    handle: site.email,
    icon: Mail,
    url: `mailto:${site.email}`,
  },
];

export const navigationItems = [
  { label: "Sobre", id: "about" },
  { label: "Stack", id: "stack" },
  { label: "Projetos", id: "projects" },
  { label: "Experiência", id: "experience" },
  { label: "Contato", id: "contact" },
] as const;

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
