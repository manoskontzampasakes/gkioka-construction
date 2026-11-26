import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Handshake,
  HardHat,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2200&q=80";

const trustItems = [
  { title: "Ποιότητα σε κάθε έργο", icon: HardHat },
  { title: "Οργανωμένο Συνεργείο", icon: Layers },
  { title: "Συνέπεια & Ενημέρωση", icon: CalendarDays },
  { title: "Ολοκληρωμένες Παρεμβάσεις", icon: Handshake },
] as const;

export function HomeHero() {
  return (
    <section className="relative isolate bg-charcoal text-white">
      {/* Hero media + copy */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Σύγχρονη κατοικία με πισίνα, ενδεικτική εικόνα"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/45 to-charcoal" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-site px-4 pb-8 pt-[5.5rem] sm:px-6 sm:pb-12 sm:pt-28 lg:flex lg:min-h-[720px] lg:flex-col lg:justify-center lg:px-8 lg:pb-28 lg:pt-28 xl:min-h-[780px]">
          <div className="max-w-2xl xl:max-w-3xl">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand sm:mb-4 sm:text-[11px]">
              ΓΚΙΟΚΑ Ε. Construction
            </p>
            <h1 className="text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[clamp(2.4rem,5vw,3.85rem)]">
              Αναβαθμίζουμε τον χώρο σας.
            </h1>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/80 sm:mt-5 sm:max-w-xl sm:text-lg">
              Ολοκληρωμένες κατασκευαστικές λύσεις με έμφαση στην ποιότητα, τη
              λεπτομέρεια και την αξιοπιστία.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:gap-3">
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

      {/* Trust: solid 2x2 on mobile, 4-col on desktop — no horizontal scroll */}
      <div className="border-t border-white/10 bg-charcoal">
        <div className="mx-auto grid max-w-site grid-cols-2 sm:grid-cols-4">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-3 px-4 py-4 sm:items-center sm:px-5 sm:py-5 lg:px-6 ${
                  i % 2 === 0 ? "border-r border-white/10" : ""
                } ${i < 2 ? "border-b border-white/10 sm:border-b-0" : ""} ${
                  i < 3 ? "sm:border-r sm:border-white/10" : ""
                }`}
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-btn bg-brand/15 text-brand sm:mt-0 sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} />
                </span>
                <p className="text-[12px] font-semibold leading-snug text-white sm:text-[13px]">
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
