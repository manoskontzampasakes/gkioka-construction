"use client";

import { processSteps } from "@/data/company";
import { Reveal } from "@/components/shared/Reveal";

export function ApproachSteps() {
  return (
    <section className="bg-charcoal text-white section-pad">
      <div className="container-site">
        <Reveal direction="up">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Διαδικασία
          </p>
          <h2 className="mt-3 max-w-2xl text-[clamp(1.65rem,5vw,2.75rem)] font-semibold tracking-[-0.02em]">
            Από την ιδέα στην ολοκλήρωση
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">
            Τέσσερα σαφή βήματα, από την πρώτη επικοινωνία έως την παράδοση του
            χώρου.
          </p>
        </Reveal>

        <ol className="relative mt-12 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-white/15 lg:block"
            aria-hidden
          />
          {processSteps.map((step, i) => (
            <li key={step.step} className="relative">
              <Reveal delay={i * 80} direction="up">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white shadow-soft">
                  {step.step}
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
