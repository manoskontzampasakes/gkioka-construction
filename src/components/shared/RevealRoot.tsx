"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One IntersectionObserver for the page: every element with `data-reveal`
 * gets `.is-in` when it enters the viewport. Re-scans on route change.
 */
export function RevealRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // The footer credit changes colour all the time, so it only runs while someone can see it.
  useEffect(() => {
    const credit = document.querySelector(".made-by");
    if (!credit || !("IntersectionObserver" in window)) {
      credit?.classList.add("is-live");
      return;
    }
    const io = new IntersectionObserver(([e]) => credit.classList.toggle("is-live", e.isIntersecting), { rootMargin: "80px" });
    io.observe(credit);
    return () => io.disconnect();
  }, []);

  return null;
}
