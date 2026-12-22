import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { landings } from "@/data/landing";

/** The most common needs, each with its own page. Text only, so no photo repeats. */
export function RenovationLinks() {
  return (
    <section className="depth depth-c bg-[#f4f3f0]/[0.96] py-12 sm:py-16 lg:py-20" aria-labelledby="renovations-title">
      <div className="container-site grid gap-7 lg:grid-cols-12 lg:gap-16">
        <div data-g="heading" className="lg:col-span-4">
          <h2 id="renovations-title" className="text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
            Τι θέλετε να ανακαινίσετε;
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Δείτε τι περιλαμβάνει κάθε ανακαίνιση, με ποια σειρά γίνονται οι εργασίες και από τι εξαρτάται το κόστος.
          </p>
        </div>
        <ul data-g="stagger" data-move="side" className="divide-y divide-charcoal/15 border-y border-charcoal/15 lg:col-span-8">
          {landings.map((l) => (
            <li key={l.slug} data-item>
              <Link href={`/${l.slug}`} className="group flex items-center gap-4 py-4 sm:py-5">
                <span className="min-w-0 flex-1 sm:grid sm:grid-cols-[15rem_1fr] sm:items-baseline sm:gap-6">
                  <span className="block text-[1.05rem] font-semibold text-charcoal transition group-hover:text-brand sm:text-lg">{l.label}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-muted sm:mt-0">{l.intro}</span>
                </span>
                <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-charcoal/40 transition group-hover:translate-x-1 group-hover:text-brand" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
