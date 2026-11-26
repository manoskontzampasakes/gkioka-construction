"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Hammer,
  Home,
  Layers,
  Paintbrush,
  SquareStack,
  Thermometer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Service } from "@/data/services";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const iconBySlug: Record<string, LucideIcon> = {
  thermomonoseis: Thermometer,
  gypsosanides: Layers,
  "dapeda-ependiseis": SquareStack,
  chromatismoi: Paintbrush,
  skyrodemata: Hammer,
  ikriomata: Hammer,
  "ydravlikes-egkatastaseis": Droplets,
  "eidikes-kataskeves": Home,
  "eidikes-ypiresies": Home,
};

export function HomeServices({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const [, startTransition] = useTransition();
  const current = services[active] ?? services[0];
  if (!current) return null;

  return (
    <section className="bg-white pt-16 sm:pt-20 lg:pt-28">
      <div className="container-site">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-5" direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Υπηρεσίες
            </p>
            <h2 className="mt-3 text-[clamp(1.55rem,6.5vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal">
              Ολοκληρωμένες κατασκευαστικές λύσεις.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted sm:mt-4 sm:text-base">
              Από θερμομονώσεις και γυψοσανίδες έως χρωματισμούς, δάπεδα και
              υδραυλικά: καλύπτουμε ό,τι χρειάζεται μια ανακαίνιση, με καθαρή
              οργάνωση και προσεγμένη εκτέλεση.
            </p>
            <Link
              href="/ypiresies"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-btn border border-brand px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white sm:mt-7 sm:w-auto"
            >
              Όλες οι Υπηρεσίες
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal
            className="order-1 lg:order-2 lg:col-span-7"
            delay={80}
            direction="up"
          >
            <div className="relative aspect-[16/11] overflow-hidden rounded-card bg-surface shadow-soft sm:aspect-[16/10]">
              <div className="absolute inset-0 lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]">
                <Image
                  key={current.slug}
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10%] lg:block"
                aria-hidden
              >
                <div className="absolute inset-y-[-8%] left-[calc(10%-3px)] w-[3px] origin-center -skew-x-[12deg] bg-brand" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Mobile: horizontal chip scroll / Desktop: full grid */}
        <div
          className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-0 sm:overflow-visible sm:border sm:border-charcoal/10 sm:px-0 sm:pb-0 lg:mt-14 lg:grid-cols-7"
          role="tablist"
          aria-label="Κατηγορίες υπηρεσιών"
        >
          {services.map((service, i) => {
            const Icon = iconBySlug[service.slug] ?? Home;
            const selected = i === active;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => startTransition(() => setActive(i))}
                onMouseEnter={() => {
                  if (window.matchMedia("(min-width: 1024px)").matches) {
                    startTransition(() => setActive(i));
                  }
                }}
                className={cn(
                  "flex shrink-0 flex-col items-center gap-2 rounded-card px-3.5 py-3 text-center transition sm:rounded-none sm:border-charcoal/10 sm:px-3 sm:py-5 lg:border-r lg:last:border-r-0",
                  "sm:border-b sm:border-r lg:border-b-0",
                  selected
                    ? "bg-brand text-white shadow-soft sm:bg-brand-soft sm:text-charcoal sm:shadow-[inset_0_-3px_0_0_#C92332]"
                    : "bg-surface text-charcoal sm:bg-white sm:text-muted sm:hover:bg-surface sm:hover:text-charcoal",
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 sm:h-6 sm:w-6",
                    selected
                      ? "text-white sm:text-brand"
                      : "text-brand sm:text-charcoal/55",
                  )}
                  strokeWidth={1.6}
                />
                <span className="max-w-[7.5rem] text-[11px] font-semibold leading-snug sm:max-w-none sm:text-xs">
                  {service.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col gap-3 border-b border-charcoal/8 pb-10 sm:mt-6 sm:flex-row sm:items-center sm:justify-between lg:pb-14">
          <p className="text-[14px] leading-relaxed text-muted sm:max-w-2xl sm:text-sm">
            <span className="font-semibold text-charcoal">{current.title}.</span>{" "}
            {current.summary}
          </p>
          <Link
            href={current.href}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand"
          >
            Μάθετε περισσότερα
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
