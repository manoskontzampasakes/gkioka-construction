"use client";

import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

export function FeatureIconRow({
  items,
  className,
}: {
  items: {
    title: string;
    description?: string;
    icon: LucideIcon;
  }[];
  className?: string;
}) {
  return (
    <section className={cn("border-y border-charcoal/8 bg-white", className)}>
      <div className="mx-auto grid max-w-site gap-0 px-4 sm:px-6 lg:px-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={index * 90} direction="up">
              <div
                className={cn(
                  "flex gap-4 px-1 py-8 lg:py-10",
                  index < items.length - 1 &&
                    "lg:border-r lg:border-charcoal/10 lg:pr-8",
                  index > 0 && "lg:pl-8",
                )}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn border border-brand/30 bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-sm font-bold tracking-wide text-charcoal">
                    {item.title}
                  </h3>
                  {item.description ? (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
