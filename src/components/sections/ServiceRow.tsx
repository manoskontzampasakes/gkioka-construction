"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const arrow =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/20 bg-white text-charcoal transition hover:border-brand hover:bg-brand hover:text-white active:scale-95";

/**
 * One low row that shows a few cards at a time. With a mouse, moving across the row brings the rest;
 * on touch it is a normal swipe, and the arrows work for everyone.
 */
export function ServiceRow({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let target = 0;
    const step = () => {
      const gap = target - el.scrollLeft;
      if (Math.abs(gap) < 1.5) {
        frame = 0;
        return;
      }
      el.scrollLeft += Math.abs(gap * 0.07) < 1 ? Math.sign(gap) : gap * 0.07;
      frame = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || calm) return;
      const r = el.getBoundingClientRect();
      // The outer 12% on each side already means "first" and "last", so both ends are easy to reach.
      const x = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width - 0.12) / 0.76));
      target = Math.round(x * (el.scrollWidth - el.clientWidth));
      frame ||= requestAnimationFrame(step);
    };
    const onScroll = () => {
      const shown = el.clientWidth / el.scrollWidth;
      const at = el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth);
      if (bar.current) bar.current.style.transform = `translateX(${(at * (1 - shown) * 100).toFixed(2)}%) scaleX(${shown.toFixed(3)})`;
    };
    onScroll();
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", stop);
    el.addEventListener("focusin", stop);
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      stop();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", stop);
      el.removeEventListener("focusin", stop);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const move = (dir: -1 | 1) => {
    const el = row.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * ((el.querySelector("li")?.clientWidth ?? 280) + 16), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className="container-site">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        {heading}
        <div className="hidden gap-3 sm:flex">
          <button type="button" onClick={() => move(-1)} className={arrow} aria-label="Προηγούμενες υπηρεσίες">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => move(1)} className={arrow} aria-label="Επόμενες υπηρεσίες">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <ul
        ref={row}
        data-g="row"
        className="service-row -mx-4 mt-6 flex gap-4 overflow-x-auto px-4 py-3 scrollbar-none sm:-mx-6 sm:mt-8 sm:px-6 lg:mx-0 lg:px-0"
      >
        {children}
      </ul>
      <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-charcoal/10" aria-hidden="true">
        <span ref={bar} className="block h-full w-full origin-left rounded-full bg-brand" style={{ transform: "scaleX(0.33)" }} />
      </div>
    </div>
  );
}
