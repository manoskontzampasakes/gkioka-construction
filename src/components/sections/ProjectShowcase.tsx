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
    el.scrollBy({
      left: dir * Math.min(340, el.clientWidth * 0.8),
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-charcoal text-white section-pad">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <Reveal className="lg:col-span-4" direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Έργα
            </p>
            <h2 className="mt-3 text-[clamp(1.7rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em]">
              Ενδεικτικά έργα μας.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base">
              Ενδεικτικές παρουσιάσεις κατηγοριών εργασιών. Οι εικόνες είναι
              demo και δεν αποτελούν επαληθευμένο χαρτοφυλάκιο.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand"
                aria-label="Προηγούμενα έργα"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand"
                aria-label="Επόμενα έργα"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/erga"
                className="ml-2 text-sm font-semibold text-white/80 transition hover:text-brand"
              >
                Όλα τα έργα
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div
              ref={scrollerRef}
              className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:gap-5 sm:px-0 lg:gap-6"
            >
              {items.map((project, i) => (
                <Link
                  key={project.slug}
                  href={`/erga/${project.slug}`}
                  className="group relative w-[72vw] max-w-[280px] shrink-0 snap-start sm:w-[260px] lg:w-[240px] xl:w-[260px]"
                  style={{
                    transform:
                      i % 2 === 0
                        ? "skewX(-7deg)"
                        : "skewX(-7deg) translateY(18px)",
                  }}
                >
                  <div className="overflow-hidden rounded-card bg-graphite shadow-card">
                    <div
                      className="relative aspect-[3/4] overflow-hidden"
                      style={{ transform: "skewX(7deg) scale(1.1)" }}
                    >
                      <Image
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
                      {project.isDemo && (
                        <span className="absolute left-3 top-3 rounded-btn bg-white/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                          Demo
                        </span>
                      )}
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80">
                          {project.categoryLabel}
                        </p>
                        <h3 className="mt-1 text-sm font-semibold leading-snug text-white">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
