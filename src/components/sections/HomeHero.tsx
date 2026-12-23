import { Fragment, type CSSProperties } from "react";
import Link from "@/components/shared/SiteLink";
import {
  ArrowRight,
  CalendarDays,
  Handshake,
  HardHat,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const trustItems = [
  { title: "Προσεγμένη εκτέλεση", icon: HardHat },
  { title: "Οργανωμένο συνεργείο", icon: Layers },
  { title: "Τακτική ενημέρωση", icon: CalendarDays },
  { title: "Ολοκληρωμένες παρεμβάσεις", icon: Handshake },
] as const;

export function HomeHero() {
  return (
    <section data-g="hero" className="relative isolate text-white">
      <div className="relative overflow-hidden lg:min-h-[calc(100svh-5.5rem)]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/45 via-charcoal/10 to-charcoal/90 lg:from-charcoal/50 lg:via-transparent lg:to-charcoal/80" />
          <div className="absolute inset-0 hidden bg-gradient-to-r sm:block from-charcoal/75 via-charcoal/25 to-transparent" />
        </div>

        <div className="absolute bottom-28 left-6 hidden flex-col items-center gap-3 xl:left-10 xl:flex">
          <span className="rotate-180 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </div>

        <div data-hero-content className="relative z-10 mx-auto flex min-h-[calc(100svh-9.5rem)] max-w-site flex-col justify-end px-5 pb-8 pt-[5.75rem] sm:px-6 sm:pb-10 sm:pt-28 lg:min-h-[calc(100svh-5.5rem)] lg:justify-center lg:px-8 lg:pb-24 lg:pt-24">
          <div className="max-w-xl lg:max-w-2xl xl:max-w-3xl">
            <div data-hero-item className="mb-3 flex items-center gap-3 sm:mb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 sm:text-[11px] sm:tracking-[0.22em]">
                Gjoka Construction
              </p>
              <span className="hidden h-px w-12 bg-brand lg:block" aria-hidden />
            </div>
            <h1 className="text-[1.8rem] font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-4xl lg:text-[3.25rem] lg:leading-[1.14] xl:text-[3.6rem]">
              {"Ανακαινίσεις σπιτιών και επαγγελματικών χώρων στην Αθήνα.".split(" ").map((w, i) => (
                <Fragment key={i}>
                  {/* A real space, so search engines and screen readers get separate words. */}
                  {i ? " " : null}
                  <span className="inline-block overflow-hidden pb-[0.2em] -mb-[0.08em] align-top">
                    <span data-word className="inline-block" style={{ "--i": i } as CSSProperties}>
                      {w}
                    </span>
                  </span>
                </Fragment>
              ))}
            </h1>
            <p data-hero-item className="mt-3 max-w-md text-[14px] leading-relaxed text-white/90 sm:mt-5 sm:max-w-lg sm:text-base lg:text-lg">
              Μία ομάδα για όλο το έργο: θερμομόνωση, γυψοσανίδες, δάπεδα, υδραυλικά, χρωματισμοί και τελειώματα, με σαφή σειρά εργασιών και τακτική ενημέρωση.
            </p>
            <div data-hero-item className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3 lg:mt-10">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/ypiresies">
                  Δείτε τις Υπηρεσίες μας
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/35 bg-white/5 text-white hover:bg-white/12 hover:text-white sm:w-auto"
              >
                <Link href="/epikoinonia">Ζητήστε Προσφορά</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 border-t border-white/10 bg-charcoal/90 sm:bg-charcoal/80 sm:backdrop-blur-md">
        <div data-hero-trust className="mx-auto grid max-w-site grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-3 px-4 py-4 sm:items-center sm:px-5 sm:py-5 lg:gap-3.5 lg:px-6 lg:py-6 ${
                  i % 2 === 0 ? "border-r border-white/10" : ""
                } ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""} ${
                  i < 3 ? "lg:border-r lg:border-white/10" : ""
                }`}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-brand/20 text-brand-light sm:mt-0 sm:h-9 sm:w-9">
                  <Icon
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.85}
                  />
                </span>
                <p className="text-[12.5px] font-semibold leading-snug text-white sm:text-[13px] lg:text-sm">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
