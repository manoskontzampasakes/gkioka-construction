"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

const arrow =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand active:scale-95";

/** Selected projects in one swipeable row: snaps on touch, arrows on large screens. */
export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const scrollerRef = useRef<HTMLUListElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector("li")?.clientWidth ?? 260;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card + 20), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <section className="overflow-clip bg-charcoal/[0.84] py-12 text-white sm:py-16 lg:py-24" aria-labelledby="showcase-title">
      <div className="container-site lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
        <div data-g="heading" className="lg:col-span-4">
          <span className="kicker flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            Έργα
          </span>
          <h2 id="showcase-title" className="mt-3 text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
            Επιλεγμένα έργα.
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/70 lg:mt-4">
            Κατοικίες και επαγγελματικοί χώροι που διαμορφώσαμε.
          </p>
          <div className="mt-5 flex items-center gap-3 lg:mt-8">
            <div className="hidden gap-3 lg:flex">
              <button type="button" onClick={() => scrollBy(-1)} className={arrow} aria-label="Προηγούμενα">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => scrollBy(1)} className={arrow} aria-label="Επόμενα">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <Link href="/erga" className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white lg:ml-2">
              Όλα τα έργα <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <ul
          ref={scrollerRef}
          data-g="row"
          className="-mx-4 mt-7 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-1 scrollbar-none sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:col-span-8 lg:mx-0 lg:mt-0 lg:min-w-0 lg:scroll-px-0 lg:gap-5 lg:px-0"
        >
          {projects.map((project) => (
            <li key={project.slug} data-item className="w-[74vw] max-w-[300px] shrink-0 snap-start lg:w-[260px]">
              <Link
                href={`/erga/${project.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-card bg-graphite transition-transform duration-300 active:scale-[0.98]"
              >
                <Image
                  src={project.coverImage}
                  alt={project.coverAlt}
                  fill
                  sizes="(min-width: 1024px) 260px, 300px"
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">{project.categoryLabel}</span>
                  <span className="mt-1.5 block text-[1.05rem] font-semibold leading-snug text-white">{project.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
