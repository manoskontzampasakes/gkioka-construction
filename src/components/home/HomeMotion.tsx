"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { startPhoneMotion } from "./motion-phone";

/**
 * Scroll choreography, split by screen so phones never download the animation library:
 * large screens load GSAP on demand (motion-desktop.ts), phones use native animations (motion-phone.ts).
 * The hero entrance and the progress line are plain CSS (globals.css).
 *
 * Markup hooks: data-g="heading" | "clip" | "stagger" ([data-item]) | "panel" | "vsteps" ([data-step]) | "letters" ([data-letter])
 * Large screens only: data-speed, data-g="backdrop" | "bgzoom" | "hero" ([data-hero-content])
 */
export function HomeMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return startPhoneMotion();

    let stop: (() => void) | undefined;
    let left = false;
    import("./motion-desktop").then((m) => {
      if (!left) stop = m.start();
    });
    return () => {
      left = true;
      stop?.();
    };
  }, [pathname]);

  return <div aria-hidden="true" className="scroll-progress" />;
}
