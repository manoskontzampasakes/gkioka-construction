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
    <section className="bg-white py-12 sm:py-20 lg:py-28">
      <div className="container-site">
        {/* Intro */}
        <Reveal direction="up" className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Υπηρεσίες
          </p>
          <h2 className="mt-2 text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-charcoal sm:mt-3 sm:text-[clamp(1.7rem,3.4vw,2.65rem)]">
            Ολοκληρωμένες κατασκευαστικές λύσεις.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted sm:mt-4 sm:text-base">
            Από θερμομονώσεις και γυψοσανίδες έως χρωματισμούς, δάπεδα και
            υδραυλικά: καλύπτουμε ό,τι χρειάζεται μια ανακαίνιση.
          </p>
          <Link
            href="/ypiresies"
            className="mt-6 hidden items-center gap-2 rounded-btn border border-brand px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white lg:inline-flex"
          >
            Όλες οι Υπηρεσίες
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        {/* Mobile: stacked image + vertical list */}
        <div className="mt-8 lg:hidden">
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-surface">
            <Image
              key={current.slug}
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <ul className="mt-5 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {services.map((service, i) => {
              const Icon = iconBySlug[service.slug] ?? Home;
              const selected = i === active;
              return (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => startTransition(() => setActive(i))}
                    className={cn(
                      "flex w-full items-center gap-3 py-3.5 text-left transition",
                      selected ? "text-charcoal" : "text-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-btn",
                        selected
                          ? "bg-brand text-white"
                          : "bg-surface text-brand",
                      )}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1 text-[14px] font-semibold">
                      {service.shortTitle}
                    </span>
                    {selected ? (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 rounded-card bg-surface p-4">
            <h3 className="text-base font-semibold text-charcoal">
              {current.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              {current.summary}
            </p>
            <Link
              href={current.href}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              Μάθετε περισσότερα
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Link
            href="/ypiresies"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-btn border border-brand px-5 py-3 text-sm font-semibold text-brand"
          >
            Όλες οι Υπηρεσίες
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Desktop / laptop layout */}
        <div className="mt-10 hidden lg:block">
          <div className="relative aspect-[21/10] overflow-hidden rounded-card bg-surface shadow-soft">
            <div className="absolute inset-0 [clip-path:polygon(6%_0,100%_0,100%_100%,0_100%)]">
              <Image
                key={current.slug}
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="1200px"
                className="object-cover"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-[6%]"
              aria-hidden
            >
              <div className="absolute inset-y-[-8%] left-[calc(6%-3px)] w-[3px] origin-center -skew-x-[12deg] bg-brand" />
            </div>
          </div>

          <div
            className="mt-10 grid grid-cols-7 border border-charcoal/10"
            role="tablist"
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
                  onMouseEnter={() => startTransition(() => setActive(i))}
                  className={cn(
                    "flex flex-col items-center gap-2.5 border-r border-charcoal/10 px-3 py-6 text-center transition last:border-r-0",
                    selected
                      ? "bg-brand-soft text-charcoal shadow-[inset_0_-3px_0_0_#C92332]"
                      : "bg-white text-muted hover:bg-surface hover:text-charcoal",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-6 w-6",
                      selected ? "text-brand" : "text-charcoal/55",
                    )}
                    strokeWidth={1.6}
                  />
                  <span className="text-xs font-semibold leading-snug">
                    {service.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-b border-charcoal/8 pb-14">
            <p className="max-w-2xl text-sm leading-relaxed text-muted">
              <span className="font-semibold text-charcoal">{current.title}.</span>{" "}
              {current.summary}
            </p>
            <Link
              href={current.href}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3"
            >
              Μάθετε περισσότερα
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
