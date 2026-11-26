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

const FEATURE_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80";

export function HomeServices({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const [, startTransition] = useTransition();
  const current = services[active] ?? services[0];

  return (
    <section className="bg-white pt-16 sm:pt-20 lg:pt-24">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <Reveal className="lg:col-span-5" direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Υπηρεσίες
            </p>
            <h2 className="mt-3 text-[clamp(1.7rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal">
              Ολοκληρωμένες κατασκευαστικές λύσεις.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
              Από θερμομονώσεις και γυψοσανίδες έως χρωματισμούς, δάπεδα και
              υδραυλικά: καλύπτουμε ό,τι χρειάζεται μια ανακαίνιση, με καθαρή
              οργάνωση και προσεγμένη εκτέλεση.
            </p>
            <Link
              href="/ypiresies"
              className="mt-7 inline-flex items-center gap-2 rounded-btn border border-brand px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              Όλες οι Υπηρεσίες
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80} direction="up">
            <div className="relative">
              <div className="relative aspect-[16/11] overflow-hidden rounded-card bg-surface shadow-soft lg:rounded-card">
                <div className="absolute inset-0 lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]">
                  <Image
                    src={FEATURE_IMAGE}
                    alt="Εσωτερικός χώρος με ψευδοροφή, ενδεικτική εικόνα"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                {/* Red diagonal accent — laptop */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 hidden w-[10%] lg:block"
                  aria-hidden
                >
                  <div className="absolute inset-y-[-8%] left-[calc(10%-3px)] w-[3px] origin-center -skew-x-[12deg] bg-brand" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Icon strip */}
        <div
          className="mt-12 grid grid-cols-2 border border-charcoal/10 sm:grid-cols-3 lg:mt-14 lg:grid-cols-7"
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
                  "flex flex-col items-center gap-2.5 border-charcoal/10 px-3 py-5 text-center transition sm:py-6",
                  "border-b sm:border-b lg:border-b-0",
                  i % 2 === 0 ? "border-r sm:border-r" : "sm:border-r",
                  "lg:border-r lg:last:border-r-0",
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
                <span className="text-[11px] font-semibold leading-snug sm:text-xs">
                  {service.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {current ? (
          <div className="mt-6 flex flex-col items-start justify-between gap-3 border-b border-charcoal/8 pb-10 sm:flex-row sm:items-center lg:pb-14">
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
        ) : null}
      </div>
    </section>
  );
}
