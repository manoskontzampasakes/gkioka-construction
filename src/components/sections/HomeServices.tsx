import { DepthArt } from "@/components/shared/DepthArt";
import Link from "@/components/shared/SiteLink";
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
import { ServiceRow } from "./ServiceRow";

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

/** Every service in one low row. All of them are in the page; a few are on screen at a time. */
export function HomeServices({ services }: { services: Service[] }) {
  return (
    <section className="depth bg-white/[0.95] py-12 sm:py-14 lg:py-16" aria-labelledby="services-title">
      <DepthArt kind="a" strong />
      <ServiceRow
        heading={
          <div data-g="heading" className="max-w-xl">
            <h2 id="services-title" className="text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
              Ολοκληρωμένες κατασκευαστικές υπηρεσίες.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Συντονίζουμε όλες τις εργασίες, ώστε κάθε στάδιο να ακολουθεί ομαλά το προηγούμενο.
            </p>
          </div>
        }
      >
        {services.map((s) => {
          const Icon = iconBySlug[s.slug] ?? Home;
          return (
            <li key={s.slug} data-item className="w-[72vw] max-w-[290px] shrink-0 snap-center sm:w-[290px]">
              <Link
                href={s.href}
                draggable={false}
                className="service-card group flex h-full min-h-[212px] flex-col rounded-card border border-charcoal/10 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-brand/50 hover:shadow-card"
              >
                <span className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-btn bg-brand-soft text-brand transition duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <ArrowRight className="h-4 w-4 text-charcoal/40 transition group-hover:translate-x-1 group-hover:text-brand" />
                </span>
                <span className="mt-4 block text-[1.05rem] font-semibold leading-snug text-charcoal">{s.shortTitle}</span>
                <span className="mt-1.5 block text-[14px] leading-relaxed text-muted">{s.summary}</span>
              </Link>
            </li>
          );
        })}
      </ServiceRow>
    </section>
  );
}
