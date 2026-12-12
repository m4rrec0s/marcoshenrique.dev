"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Smooth wheel scrolling on desktop. Touch devices keep native scrolling
 * (Lenis leaves touch alone by default), and users who prefer reduced motion
 * get plain native scroll.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        wheelMultiplier: 1,
        anchors: { offset: 0 },
      }}
    >
      {children}
    </ReactLenis>
  );
}
