"use client";

import {
  CheckCircle2,
  ClipboardList,
  HardHat,
  MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { processSteps } from "@/data/company";
import { Reveal } from "@/components/shared/Reveal";

const icons: LucideIcon[] = [
  MessageCircle,
  ClipboardList,
  HardHat,
  CheckCircle2,
];

export function ApproachSteps() {
  return (
    <section className="bg-white section-pad">
      <div className="container-site">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          <Reveal className="lg:col-span-5" direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Διαδικασία
            </p>
            <h2 className="mt-3 text-[clamp(1.7rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal">
              Από την ιδέα στην παράδοση.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
              Σαφή βήματα, σταθερή ενημέρωση και οργανωμένη εκτέλεση, ώστε να
              γνωρίζετε τι ακολουθεί σε κάθε φάση της ανακαίνισης.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="space-y-0 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {processSteps.map((step, i) => {
                const Icon = icons[i] ?? CheckCircle2;
                return (
                  <li key={step.step} className="py-5 sm:py-6">
                    <Reveal delay={i * 70} direction="up">
                      <div className="flex gap-4 sm:gap-5">
                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="text-sm font-bold tracking-[0.18em] text-brand">
                              {step.step}
                            </span>
                            <h3 className="text-lg font-semibold tracking-[-0.01em] text-charcoal">
                              {step.title}
                            </h3>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
