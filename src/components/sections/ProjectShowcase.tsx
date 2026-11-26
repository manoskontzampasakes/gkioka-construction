"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/shared/Reveal";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const items = projects.slice(0, 4);

  return (
    <section className="bg-charcoal text-white py-12 sm:py-20 lg:py-28">
      <div className="container-site">
        <Reveal direction="up">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                Έργα
              </p>
              <h2 className="mt-2 text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] sm:mt-3 sm:text-[clamp(1.7rem,3.4vw,2.65rem)]">
                Ενδεικτικά έργα μας.
              </h2>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/65 sm:text-base">
                Ενδεικτικές παρουσιάσεις (demo), όχι επαληθευμένο χαρτοφυλάκιο.
              </p>
            </div>
            <Link
              href="/erga"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-brand"
            >
              Όλα τα έργα
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* Mobile: simple 1-col stack. sm+: 2-col. lg: slanted row feel via clip */}
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {items.map((project, i) => (
            <Reveal key={project.slug} delay={i * 60} direction="up">
              <Link
                href={`/erga/${project.slug}`}
                className="group relative block overflow-hidden rounded-card bg-graphite"
              >
                <div
                  className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/5] lg:aspect-[3/4] lg:[clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)]"
                >
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                  {project.isDemo && (
                    <span className="absolute left-3 top-3 rounded-btn bg-white/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal lg:left-[14%]">
                      Demo
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4 lg:px-[12%] lg:pb-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
                      {project.categoryLabel}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
