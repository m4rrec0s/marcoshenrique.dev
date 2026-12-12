import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Montserrat } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Toaster } from "./_components/ui/sonner";
import SmoothScroll from "./_components/smooth-scroll";
import { site } from "./_lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    "Desenvolvedor Full Stack",
    "Agentes de IA",
    "MCP",
    "RAG",
    "n8n",
    "Campina Grande",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Portfólio",
    "Marcos Araújo",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [
    "https://github.com/m4rrec0s",
    "https://linkedin.com/in/marcos-henrique-araujo",
    "https://instagram.com/marcos_henrique_eu",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${montserrat.variable} ${mono.variable} bg-ink font-sans text-paper`}
      >
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 bg-paper px-4 py-2 text-xs font-medium uppercase tracking-widest text-ink transition-transform focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
