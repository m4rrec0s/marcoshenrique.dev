"use client";

import { useEffect, useState } from "react";

/**
 * Returns whether the media query matches. Always `false` during SSR and the
 * first client render, so layouts must be correct without it (use Tailwind
 * breakpoints for layout; use this only to switch motion on/off).
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export const DESKTOP_QUERY = "(min-width: 1024px)";
