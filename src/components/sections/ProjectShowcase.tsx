"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/shared/Reveal";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const items = projects.slice(0, 6);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(360, el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <section className="bg-white section-pad">
      <div className="container-site">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <Reveal direction="up">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                Έργα
              </p>
              <h2 className="mt-3 text-[clamp(1.65rem,5vw,2.75rem)] font-semibold tracking-[-0.02em] text-charcoal">
                Ενδεικτικά έργα μας
              </h2>
              <p className="mt-3 max-w-lg text-[15px] text-muted sm:text-base">
                Οι παρακάτω εικόνες είναι ενδεικτικές (demo) και δεν αποτελούν
                επαληθευμένο χαρτοφυλάκιο ολοκληρωμένων έργων της εταιρείας.
              </p>
            </div>
          </Reveal>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-charcoal/15 text-charcoal transition hover:border-brand hover:text-brand"
              aria-label="Προηγούμενα έργα"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-charcoal/15 text-charcoal transition hover:border-brand hover:text-brand"
              aria-label="Επόμενα έργα"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/erga"
              className="ml-2 hidden text-sm font-semibold text-charcoal transition hover:text-brand sm:inline-flex sm:items-center sm:gap-1"
            >
              Όλα τα έργα
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:gap-5 sm:px-0"
        >
          {items.map((project) => (
            <Link
              key={project.slug}
              href={`/erga/${project.slug}`}
              className="group relative w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-card bg-surface sm:w-[300px] lg:w-[320px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={project.coverImage}
                  alt={project.coverAlt}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                {project.isDemo && (
                  <span className="absolute left-3 top-3 rounded-btn bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                    Demo
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
                    {project.categoryLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-[-0.01em] text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/erga"
            className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal"
          >
            Όλα τα έργα
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
