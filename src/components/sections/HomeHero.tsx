import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80";

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-charcoal sm:min-h-[88vh]">
      <Image
        src={HERO_IMAGE}
        alt="Σύγχρονη κατοικία, ενδεικτική εικόνα"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/70 to-charcoal/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/30" />

      <div className="relative z-10 mx-auto w-full max-w-site px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:px-8 lg:pb-24 lg:pt-32">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand sm:mb-4">
          ΓΚΙΟΚΑ Ε. Construction
        </p>
        <h1 className="max-w-3xl text-[clamp(2rem,7.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white text-balance">
          Αναβαθμίζουμε τον χώρο σας.
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
          Ολοκληρωμένες κατασκευαστικές λύσεις με έμφαση στην ποιότητα, τη
          λεπτομέρεια και την αξιοπιστία.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center">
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
            className="w-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
          >
            <Link href="/epikoinonia">Ζητήστε Προσφορά</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
