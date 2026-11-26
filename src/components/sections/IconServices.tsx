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
import { Button } from "@/components/ui/button";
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

export function IconServices({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const [, startTransition] = useTransition();
  const current = services[active] ?? services[0];
  if (!current) return null;

  return (
    <section className="bg-surface section-pad">
      <div className="container-site">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Υπηρεσίες
          </p>
          <h2 className="mt-3 text-[clamp(1.65rem,5vw,2.75rem)] font-semibold tracking-[-0.02em] text-charcoal">
            Οι κατασκευαστικές μας λύσεις
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">
            Επιλέξτε κατηγορία για να δείτε συνοπτικά το εύρος εργασιών.
          </p>
        </div>

        <div
          className="-mx-4 mb-8 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mb-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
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
                className={cn(
                  "flex shrink-0 flex-col items-center gap-2 rounded-card border px-4 py-3 transition sm:min-w-[112px]",
                  selected
                    ? "border-brand bg-brand text-white shadow-soft"
                    : "border-charcoal/10 bg-white text-charcoal hover:border-brand/40",
                )}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full",
                    selected ? "bg-white/15" : "bg-surface",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      selected ? "text-white" : "text-brand",
                    )}
                    strokeWidth={1.75}
                  />
                </span>
                <span className="max-w-[7.5rem] text-center text-xs font-semibold leading-snug">
                  {service.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-card bg-white shadow-card">
          <div className="grid lg:grid-cols-2">
            <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[420px]">
              <Image
                key={current.slug}
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-charcoal sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {current.summary}
              </p>
              <ul className="mt-5 space-y-2">
                {current.applications.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal/80"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="w-full sm:w-auto">
                  <Link href={current.href}>
                    Δείτε την υπηρεσία
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outlineDark"
                  className="w-full sm:w-auto"
                >
                  <Link href="/ypiresies">Όλες οι υπηρεσίες</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
