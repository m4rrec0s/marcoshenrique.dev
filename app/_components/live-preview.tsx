"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DESKTOP_QUERY, useMediaQuery } from "../_lib/use-media-query";

/** Width the site is rendered at before being scaled down into the frame. */
const RENDER_WIDTH = 1280;
const RENDER_HEIGHT = RENDER_WIDTH / 1.6; // matches the 16:10 frame
/** Extra width so the site's own scrollbar falls outside the clipped frame. */
const SCROLLBAR = 20;
/** Give client-rendered sites a moment to paint after the load event. */
const PAINT_DELAY = 900;
/** Past this, keep showing the cover image. */
const LOAD_TIMEOUT = 15000;

type LivePreviewProps = {
  url: string | null;
  cover?: string;
  name: string;
  /** False for sites that refuse to be framed (X-Frame-Options / frame-ancestors). */
  embeddable: boolean;
  sizes: string;
};

/**
 * On desktop, shows the real site in a scaled-down iframe once the frame is near the
 * viewport, with the project's cover image underneath until it has painted.
 * The iframe is dropped again when it scrolls far away to keep the page light.
 */
export default function LivePreview({ url, cover, name, embeddable, sizes }: LivePreviewProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [live, setLive] = useState(false);
  const [scale, setScale] = useState(0.4);

  // Live sites are heavy, so phones and tablets keep the cover image.
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const canEmbed = embeddable && Boolean(url) && isDesktop;

  // Mount when close to the viewport, unmount when far away.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !canEmbed) {
      setMounted(false);
      setLive(false);
      return;
    }
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setMounted(entry.isIntersecting);
        if (!entry.isIntersecting) setLive(false);
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [canEmbed]);

  // Keep the 1280px render scaled to the frame width.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const update = () => setScale(box.clientWidth / RENDER_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Give up quietly if the site never finishes loading.
  useEffect(() => {
    if (!mounted || live) return;
    const timer = window.setTimeout(() => setMounted(false), LOAD_TIMEOUT);
    return () => window.clearTimeout(timer);
  }, [mounted, live]);

  return (
    <div ref={boxRef} className="relative aspect-[16/10] overflow-hidden bg-[#0b0b0c]">
      {cover ? (
        <Image
          src={cover}
          alt={`Tela do projeto ${name}`}
          fill
          sizes={sizes}
          className={`object-cover object-top transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.04] ${
            live ? "opacity-0" : "opacity-100"
          }`}
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-3xl font-black uppercase text-paper/10">
          {name}
        </span>
      )}

      {mounted && url && (
        <iframe
          src={url}
          title={`Prévia ao vivo de ${name}`}
          aria-hidden
          tabIndex={-1}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms"
          onLoad={() => window.setTimeout(() => setLive(true), PAINT_DELAY)}
          className={`pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-white transition-opacity duration-700 ${
            live ? "opacity-100" : "opacity-0"
          }`}
          style={{ width: RENDER_WIDTH + SCROLLBAR, height: RENDER_HEIGHT, transform: `scale(${scale})` }}
        />
      )}

      {canEmbed && (
        <span
          className={`pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/80 backdrop-blur-md transition-opacity duration-500 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-400" : "animate-pulse bg-paper/50"}`} />
          {live ? "Ao vivo" : "Carregando"}
        </span>
      )}
    </div>
  );
}
