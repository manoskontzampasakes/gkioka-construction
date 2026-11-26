"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const items = projects.slice(0, 4);

  return (
    <section className="bg-white section-pad">
      <div className="container-site">
        <div className="mb-8 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <Reveal direction="up">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                Έργα
              </p>
              <h2 className="mt-3 text-[clamp(1.65rem,6vw,2.85rem)] font-semibold tracking-[-0.02em] text-charcoal">
                Ενδεικτικές εφαρμογές.
              </h2>
              <p className="mt-3 max-w-lg text-[15px] text-muted sm:text-base">
                Οι παρακάτω εικόνες είναι ενδεικτικές (demo) και δεν αποτελούν
                επαληθευμένο χαρτοφυλάκιο ολοκληρωμένων έργων της εταιρείας.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80} direction="up">
            <Link
              href="/erga"
              className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal transition hover:text-brand"
            >
              Όλα τα έργα
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          {items.map((project, i) => {
            const large = i === 0 || i === 3;
            return (
              <Reveal
                key={project.slug}
                delay={i * 60}
                direction="up"
                className={cn(
                  large ? "md:col-span-7" : "md:col-span-5",
                  i === 1 && "md:mt-12",
                  i === 2 && "md:-mt-8",
                )}
              >
                <Link
                  href={`/erga/${project.slug}`}
                  className="group relative block overflow-hidden bg-surface"
                >
                  <div
                    className={cn(
                      "relative overflow-hidden",
                      large ? "aspect-[16/11]" : "aspect-[4/5]",
                    )}
                  >
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[1.1s] ease-premium group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                    {project.isDemo && (
                      <span className="absolute left-4 top-4 bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                        Demo
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
                        {project.categoryLabel}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold tracking-[-0.01em] text-white sm:text-2xl">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
