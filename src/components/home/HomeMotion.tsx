"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll choreography. Everything appears little by little as the page moves: the browser itself ties each
 * movement to the scroll position (scroll-motion.css), so there is no animation library to download.
 * Browsers without that feature get one-time reveals instead (motion-fallback.ts).
 *
 * Markup hooks: data-g="heading" | "clip" | "stagger" ([data-item], optional data-move="tilt" | "side") | "row" ([data-item])
 * | "panel" | "vsteps" ([data-step], [data-line]) | "letters" ([data-letter]) | "backdrop" | "bgzoom" | "hero", and data-speed.
 */
export function HomeMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (CSS.supports("animation-timeline: view()")) return;
    let stop: (() => void) | undefined;
    let left = false;
    import("./motion-fallback").then((m) => {
      if (!left) stop = m.startFallbackMotion();
    });
    return () => {
      left = true;
      stop?.();
    };
  }, [pathname]);

  return <div aria-hidden="true" className="scroll-progress" />;
}
