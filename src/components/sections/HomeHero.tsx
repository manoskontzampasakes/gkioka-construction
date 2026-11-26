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
      <div className="relative min-h-[78svh] overflow-hidden sm:min-h-[85svh] lg:min-h-[720px] xl:min-h-[780px]">
        <Image
          src={HERO_IMAGE}
          alt="Σύγχρονη κατοικία με πισίνα, ενδεικτική εικόνα"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/60 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-charcoal/45" />

        <div className="absolute bottom-28 left-5 hidden flex-col items-center gap-3 lg:left-8 lg:flex xl:left-10">
          <span className="rotate-180 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/55 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-site flex-col justify-end px-4 pb-24 pt-24 sm:min-h-[85svh] sm:px-6 sm:pb-32 sm:pt-28 lg:min-h-[720px] lg:justify-center lg:px-8 lg:pb-44 lg:pt-24 xl:min-h-[780px]">
          <div className="max-w-2xl xl:max-w-3xl">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand sm:mb-4 sm:text-[11px] sm:tracking-[0.22em]">
              ΓΚΙΟΚΑ Ε. Construction
            </p>
            <h1 className="text-[clamp(1.85rem,8vw,3.85rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance">
              Αναβαθμίζουμε τον χώρο σας.
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
              Ολοκληρωμένες κατασκευαστικές λύσεις με έμφαση στην ποιότητα, τη
              λεπτομέρεια και την αξιοπιστία.
            </p>
            <div className="mt-7 flex w-full flex-col gap-2.5 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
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
                className="w-full border-white/35 bg-white/5 text-white backdrop-blur-sm hover:bg-white/12 hover:text-white sm:w-auto"
              >
                <Link href="/epikoinonia">Ζητήστε Προσφορά</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust bar: horizontal scroll on mobile, grid on sm+ */}
      <div className="relative z-20 -mb-8 -mt-12 sm:-mb-12 sm:-mt-16 lg:-mt-20">
        <div className="mx-auto max-w-site px-0 sm:px-6 lg:px-8">
          <div className="flex gap-0 overflow-x-auto scrollbar-none sm:grid sm:grid-cols-4 sm:overflow-visible sm:rounded-card sm:border sm:border-white/10 sm:bg-white/10 sm:shadow-card">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex min-w-[72%] shrink-0 items-center gap-3 border-y border-r border-white/10 bg-charcoal/95 px-5 py-4 last:border-r-0 sm:min-w-0 sm:border-0 sm:bg-charcoal/90 sm:px-5 sm:py-5 lg:gap-3.5 lg:px-6"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-brand/15 text-brand">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <p className="text-[13px] font-semibold leading-snug text-white">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
