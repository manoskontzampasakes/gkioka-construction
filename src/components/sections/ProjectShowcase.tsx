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
      left: dir * Math.min(340, el.clientWidth * 0.85),
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-charcoal text-white section-pad">
      <div className="container-site">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <Reveal className="lg:col-span-4" direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Έργα
            </p>
            <h2 className="mt-3 text-[clamp(1.55rem,6.5vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em]">
              Ενδεικτικά έργα μας.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-white/65 sm:mt-4 sm:text-base">
              Ενδεικτικές παρουσιάσεις κατηγοριών εργασιών. Οι εικόνες είναι
              demo και δεν αποτελούν επαληθευμένο χαρτοφυλάκιο.
            </p>
            <div className="mt-6 flex items-center gap-3 sm:mt-8">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand sm:h-12 sm:w-12"
                aria-label="Προηγούμενα έργα"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-brand hover:bg-brand sm:h-12 sm:w-12"
                aria-label="Επόμενα έργα"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/erga"
                className="ml-1 text-sm font-semibold text-white/80 transition hover:text-brand"
              >
                Όλα τα έργα
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div
              ref={scrollerRef}
              className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:gap-5 sm:px-0 lg:gap-6"
            >
              {items.map((project) => (
                <Link
                  key={project.slug}
                  href={`/erga/${project.slug}`}
                  className="group relative w-[78vw] max-w-[300px] shrink-0 snap-center sm:w-[250px] sm:snap-start lg:w-[230px] xl:w-[250px]"
                >
                  {/* Mobile: rounded card. Laptop+: parallelogram */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-graphite shadow-card sm:aspect-[3/4] lg:[clip-path:polygon(12%_0,100%_0,88%_100%,0_100%)] lg:rounded-none">
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes="300px"
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                    {project.isDemo && (
                      <span className="absolute left-3 top-3 rounded-btn bg-white/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal lg:left-[16%]">
                        Demo
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-4 lg:px-[14%] lg:pb-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80">
                        {project.categoryLabel}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-white sm:text-sm">
                        {project.title}
                      </h3>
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
