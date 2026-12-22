import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Entrance for hero copy. Plain CSS, so the text never waits for scripts. */
export function HeroReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("hero-in", className)} style={{ "--i": delay / 80 } as CSSProperties}>
      {children}
    </div>
  );
}
