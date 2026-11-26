"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function InteractiveServices({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const [, startTransition] = useTransition();
  const current = services[active] ?? services[0];

  if (!current) return null;

  return (
    <section className="bg-white section-pad">
      <div className="container-site">
        <div className="mb-8 max-w-2xl sm:mb-12 lg:mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Υπηρεσίες
          </p>
          <h2 className="mt-3 text-[clamp(1.65rem,6vw,3rem)] font-semibold tracking-[-0.02em] text-charcoal">
            Ό,τι χρειάζεται μια ανακαίνιση.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted sm:mt-4 sm:text-base">
            Επιλέξτε κατηγορία για να δείτε συνοπτικά το εύρος εργασιών, χωρίς
            επαναλαμβανόμενες κάρτες.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:gap-16">
          <ul
            className="order-2 space-y-0 border-t border-charcoal/10 lg:order-1"
            role="tablist"
          >
            {services.map((service, i) => {
              const selected = i === active;
              return (
                <li key={service.slug} className="border-b border-charcoal/10">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={cn(
                      "group flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors sm:gap-4 sm:py-5",
                      selected
                        ? "text-charcoal"
                        : "text-muted hover:text-charcoal",
                    )}
                    onClick={() => startTransition(() => setActive(i))}
                    onMouseEnter={() => {
                      if (window.matchMedia("(min-width: 1024px)").matches) {
                        startTransition(() => setActive(i));
                      }
                    }}
                  >
                    <span className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                      <span className="shrink-0 text-[11px] font-semibold tracking-[0.16em] text-brand/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "text-base font-semibold tracking-[-0.01em] transition-transform duration-500 sm:text-xl",
                          selected && "sm:translate-x-1",
                        )}
                      >
                        {service.shortTitle}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "hidden h-px w-8 origin-right bg-brand transition-all duration-500 sm:block",
                        selected
                          ? "scale-x-100 opacity-100"
                          : "scale-x-0 opacity-0",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative order-1 aspect-[16/11] overflow-hidden bg-surface sm:aspect-auto sm:min-h-[400px] lg:order-2 lg:min-h-[520px]">
            <Image
              key={current.slug}
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-[1.2s] ease-premium hover:scale-[1.03]"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:mt-3 sm:text-[15px]">
                {current.summary}
              </p>
              <Link
                href={current.href}
                className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:gap-3 sm:mt-6 sm:text-[12px] sm:tracking-[0.18em]"
              >
                Δείτε την υπηρεσία
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center sm:mt-10 lg:mt-12">
          <Link
            href="/ypiresies"
            className="inline-flex items-center gap-2 border-b border-charcoal/25 pb-1 text-sm font-semibold text-charcoal transition hover:border-brand hover:text-brand"
          >
            Όλες οι υπηρεσίες
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
