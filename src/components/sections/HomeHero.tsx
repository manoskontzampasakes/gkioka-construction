"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Handshake,
  HardHat,
  Layers,
  Play,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2200&q=80";

const trustItems = [
  { title: "Ποιότητα σε κάθε έργο", icon: HardHat },
  { title: "Οργανωμένο Συνεργείο", icon: Layers },
  { title: "Συνέπεια & Ενημέρωση", icon: CalendarDays },
  { title: "Ολοκληρωμένες Παρεμβάσεις", icon: Handshake },
] as const;

export function HomeHero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (videoOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [videoOpen]);

  return (
    <section className="relative isolate bg-charcoal text-white">
      <div className="relative min-h-[calc(100svh-4.5rem)] overflow-hidden lg:min-h-[720px] xl:min-h-[780px]">
        <Image
          src={HERO_IMAGE}
          alt="Σύγχρονη κατοικία με πισίνα, ενδεικτική εικόνα"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-charcoal/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/40" />

        {/* Vertical scroll cue — laptop+ */}
        <div className="absolute bottom-36 left-5 hidden flex-col items-center gap-3 lg:left-8 lg:flex xl:left-10">
          <span className="rotate-180 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/55 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-site flex-col justify-end px-4 pb-36 pt-28 sm:px-6 sm:pb-40 lg:min-h-[720px] lg:justify-center lg:px-8 lg:pb-44 lg:pt-24 xl:min-h-[780px]">
          <div className="max-w-2xl xl:max-w-3xl">
            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <p className="rounded-btn bg-charcoal/45 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm">
                ΓΚΙΟΚΑ Ε. Construction
              </p>
              <span className="hidden h-px w-10 bg-brand sm:block" aria-hidden />
            </div>
            <h1 className="text-[clamp(2.1rem,5.2vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-balance">
              Αναβαθμίζουμε τον χώρο σας.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
              Ολοκληρωμένες κατασκευαστικές λύσεις με έμφαση στην ποιότητα, τη
              λεπτομέρεια και την αξιοπιστία.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center">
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
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-white/80 transition hover:text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/10">
                <Play className="h-4 w-4 fill-current" />
              </span>
              Δείτε το βίντεο (00:47)
            </button>
          </div>
        </div>
      </div>

      {/* Trust bar straddling hero and next section */}
      <div className="relative z-20 mx-auto -mb-10 -mt-16 max-w-site px-4 sm:-mb-12 sm:-mt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-white/10 bg-white/10 shadow-card backdrop-blur-md sm:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3 bg-charcoal/90 px-4 py-4 sm:px-5 sm:py-5 lg:gap-3.5 lg:px-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-btn bg-brand/15 text-brand">
                  <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <p className="text-[12px] font-semibold leading-snug text-white sm:text-[13px]">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={cn(
          "fixed inset-0 z-[80] m-auto w-[min(960px,92vw)] rounded-card border-0 bg-charcoal p-0 text-white shadow-2xl open:flex open:flex-col",
          "backdrop:bg-charcoal/80 backdrop:backdrop-blur-sm",
        )}
        onClose={() => setVideoOpen(false)}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <p className="text-sm font-semibold">ΓΚΙΟΚΑ Ε. Construction</p>
          <button
            type="button"
            className="rounded-btn p-2 hover:bg-white/10"
            aria-label="Κλείσιμο"
            onClick={() => setVideoOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <video
          className="aspect-video w-full bg-black"
          controls
          playsInline
          autoPlay={videoOpen}
          poster="/images/posters/hero.jpg"
          src="/videos/hero.mp4"
        />
      </dialog>
    </section>
  );
}
