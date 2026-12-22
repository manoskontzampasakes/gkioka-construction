import type { CSSProperties, ReactNode } from "react";

/** Fades its content up when it reaches the screen. RevealRoot adds `.is-in`; no script per element. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "fade" | "scale";
}) {
  return (
    <div data-reveal="" className={className} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
