"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  headline?: string;
  support?: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
};

export function CinematicHero({
  headline = "Αναβαθμίζουμε τον χώρο σας.",
  support = "Ολοκληρωμένες κατασκευαστικές λύσεις με έμφαση στην ποιότητα, τη λεπτομέρεια και την αξιοπιστία.",
  primaryCta = { href: "/ypiresies", label: "Ανακαλύψτε τις υπηρεσίες μας" },
  secondaryCta = { href: "/epikoinonia", label: "Ζητήστε προσφορά" },
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduceMotion) return;
    const play = async () => {
      try {
        await v.play();
      } catch {
        /* autoplay may be blocked — poster remains */
      }
    };
    if (v.readyState >= 2) play();
    else v.addEventListener("loadeddata", play, { once: true });
  }, [reduceMotion]);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-charcoal text-white">
      {!failed && !reduceMotion ? (
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
          poster="/images/posters/hero.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setReady(true)}
          onError={() => setFailed(true)}
        >
          <source src="/videos/hero.webm" type="video/webm" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/posters/hero.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="video-scrim absolute inset-0" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 20%, rgba(201,35,50,0.35), transparent 50%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-cinematic flex-col justify-end px-4 pb-16 pt-32 sm:px-6 lg:px-10 lg:pb-20">
        <div className="max-w-3xl">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70 animate-fade-up">
            ΓΚΙΟΚΑ Ε. Construction
          </p>
          <h1
            className="text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-balance animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            {headline}
          </h1>
          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            {support}
          </p>
          <div
            className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            <Button asChild size="lg" className="min-w-[200px]">
              <Link href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/35 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          </div>
        </div>

        <a
          href="#scroll-story"
          className="mt-14 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/65 transition hover:text-white"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
