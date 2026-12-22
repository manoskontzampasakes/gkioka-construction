import Link from "next/link";
import {
  ArrowRight,
  Construction,
  Droplets,
  Hammer,
  Home,
  Layers,
  Paintbrush,
  SquareStack,
  Thermometer,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Service } from "@/data/services";

const iconBySlug: Record<string, LucideIcon> = {
  thermomonoseis: Thermometer,
  gypsosanides: Layers,
  "dapeda-ependiseis": SquareStack,
  chromatismoi: Paintbrush,
  skyrodemata: Hammer,
  ikriomata: Construction,
  "ydravlikes-egkatastaseis": Droplets,
  "eidikes-kataskeves": Home,
  "eidikes-ypiresies": Wrench,
};

/** All services as direct links: compact rows on phones, a 3×3 grid on larger screens. */
export function HomeServices({ services }: { services: Service[] }) {
  return (
    <section className="depth depth-b bg-white/[0.95] py-12 sm:py-16 lg:py-24" aria-labelledby="services-title">
      <div className="container-site">
        <div data-g="heading" className="grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <span className="kicker flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Υπηρεσίες
            </span>
            <h2 id="services-title" className="mt-3 text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
              Ολοκληρωμένες κατασκευαστικές υπηρεσίες.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-muted lg:col-span-5">
            Συντονίζουμε όλες τις εργασίες, ώστε κάθε στάδιο να ακολουθεί ομαλά το προηγούμενο.
          </p>
        </div>

        <ul
          data-g="stagger"
          className="mt-7 border-t border-charcoal/10 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-4 sm:border-0 lg:grid-cols-3 lg:gap-5"
        >
          {services.map((s) => {
            const Icon = iconBySlug[s.slug] ?? Home;
            return (
              <li key={s.slug} data-item className="border-b border-charcoal/10 sm:border-0">
                <Link
                  href={s.href}
                  className="group flex h-full items-center gap-4 py-4 transition active:bg-surface sm:items-start sm:rounded-card sm:border sm:border-charcoal/10 sm:bg-white sm:p-6 sm:duration-500 sm:hover:-translate-y-1 sm:hover:border-brand/40 sm:hover:shadow-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn bg-brand-soft text-brand transition duration-500 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold leading-snug text-charcoal sm:text-[1.05rem]">{s.shortTitle}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-muted sm:mt-2 sm:text-[14px]">
                      {s.summary}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-charcoal/35 transition group-hover:translate-x-1 group-hover:text-brand sm:mt-1" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
