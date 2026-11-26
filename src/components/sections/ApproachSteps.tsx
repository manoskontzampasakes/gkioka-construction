"use client";

import { processSteps } from "@/data/company";
import { Reveal } from "@/components/shared/Reveal";

export function ApproachSteps() {
  return (
    <section className="bg-charcoal text-white section-pad">
      <div className="container-site">
        <Reveal direction="up">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Η προσέγγισή μας
          </p>
          <h2 className="mt-3 max-w-xl text-[clamp(1.65rem,6vw,2.85rem)] font-semibold tracking-[-0.02em]">
            Τέσσερα σαφή βήματα έως την παράδοση.
          </h2>
        </Reveal>

        <ol className="mt-10 grid gap-0 border-t border-white/10 sm:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li
              key={step.step}
              className="border-b border-white/10 py-6 sm:py-8 md:border-b-0 md:px-5 md:py-10 lg:border-r lg:border-white/10 lg:last:border-r-0 lg:first:pl-0"
            >
              <Reveal delay={i * 80} direction="up">
                <span className="text-[13px] font-semibold tracking-[0.2em] text-brand">
                  {step.step}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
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
