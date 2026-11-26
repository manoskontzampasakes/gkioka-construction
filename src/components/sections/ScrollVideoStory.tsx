"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

const beats = [
  {
    at: 0.08,
    title: "Η όψη",
    text: "Ξεκινάμε από την εξωτερική εικόνα του χώρου και το πλαίσιο της παρέμβασης.",
  },
  {
    at: 0.32,
    title: "Η λεπτομέρεια",
    text: "Κοντινά πλάνα υλικών και εφαρμογών, εκεί φαίνεται η ποιότητα της δουλειάς.",
  },
  {
    at: 0.58,
    title: "Η εκτέλεση",
    text: "Οργανωμένο συνεργείο, σαφή στάδια και προσοχή σε κάθε φάση των εργασιών.",
  },
  {
    at: 0.82,
    title: "Το αποτέλεσμα",
    text: "Ένας χώρος έτοιμος προς χρήση, λειτουργικός, προσεγμένος και συνεπής.",
  },
] as const;

export function ScrollVideoStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"scroll" | "simple">("simple");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 900px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(mobile || reduce ? "simple" : "scroll");
  }, []);

  useEffect(() => {
    if (mode !== "scroll") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const pin = pinRef.current;
    const video = videoRef.current;
    if (!section || !pin || !video) return;

    let raf = 0;
    let targetTime = 0;
    let lastApplied = -1;
    let killed = false;

    const applyTime = () => {
      raf = 0;
      if (killed) return;
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      if (Math.abs(video.currentTime - targetTime) < 0.04) return;
      if (Math.abs(lastApplied - targetTime) < 0.02) return;
      try {
        video.currentTime = targetTime;
        lastApplied = targetTime;
      } catch {
        /* seeking may throw while loading */
      }
    };

    const onMeta = () => {
      setReady(true);
      video.pause();
    };

    if (video.readyState >= 1) onMeta();
    else video.addEventListener("loadedmetadata", onMeta, { once: true });

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
      pin: pin,
      scrub: 0.45,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (Number.isFinite(video.duration) && video.duration > 0) {
          targetTime = p * Math.max(0, video.duration - 0.05);
          if (!raf) raf = requestAnimationFrame(applyTime);
        }
        let idx = 0;
        for (let i = 0; i < beats.length; i++) {
          if (p >= beats[i].at) idx = i;
        }
        setActive(idx);
      },
    });

    return () => {
      killed = true;
      if (raf) cancelAnimationFrame(raf);
      st.kill();
    };
  }, [mode]);

  useEffect(() => {
    if (mode !== "simple") return;
    const video = videoRef.current;
    if (!video) return;
    setReady(true);
    const play = async () => {
      try {
        await video.play();
      } catch {
        /* ignore */
      }
    };
    play();
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % beats.length);
    }, 3200);
    return () => clearInterval(id);
  }, [mode]);

  const activeBeat = beats[active] ?? beats[0];

  return (
    <section
      id="scroll-story"
      ref={sectionRef}
      className={cn(
        "relative bg-charcoal text-white",
        mode === "scroll" ? "min-h-[100svh]" : "",
      )}
    >
      <div
        ref={pinRef}
        className={cn(
          "relative flex items-end overflow-hidden",
          mode === "scroll" ? "min-h-[100svh]" : "min-h-[78svh] sm:min-h-[85svh]",
        )}
      >
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-40",
          )}
          poster="/images/posters/scroll.jpg"
          muted
          playsInline
          preload={mode === "simple" ? "none" : "metadata"}
          loop={mode === "simple"}
          onError={() => setReady(true)}
        >
          {mode === "scroll" && (
            <source src="/videos/scroll-story.webm" type="video/webm" />
          )}
          <source src="/videos/scroll-story.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/45" />

        <div className="relative z-10 mx-auto w-full max-w-cinematic px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-24 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20 lg:pt-28">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55 sm:mb-3 sm:text-[11px] sm:tracking-[0.28em]">
            Η διαδρομή του έργου
          </p>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-8">
            <div>
              <h2 className="max-w-xl text-[clamp(1.55rem,6.5vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
                Από την πρώτη ματιά έως την παράδοση.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:mt-4 sm:text-base">
                {mode === "scroll"
                  ? "Κυλήστε για να προχωρήσει η ακολουθία. Κάθε στάδιο αποκαλύπτει μια διαφορετική όψη της δουλειάς."
                  : "Μια σύντομη οπτική αφήγηση της διαδρομής από την όψη έως το τελικό αποτέλεσμα."}
              </p>
            </div>

            {/* Mobile: only active beat */}
            <div className="border-l border-white/15 pl-4 sm:pl-5 lg:hidden">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                0{active + 1}. {activeBeat.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                {activeBeat.text}
              </p>
              <div className="mt-4 flex gap-1.5">
                {beats.map((b, i) => (
                  <span
                    key={b.title}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      i === active ? "bg-brand" : "bg-white/20",
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Desktop: all beats */}
            <div className="hidden space-y-3 border-l border-white/15 pl-5 lg:block">
              {beats.map((beat, i) => (
                <div
                  key={beat.title}
                  className={cn(
                    "transition-all duration-500",
                    i === active
                      ? "translate-x-0 opacity-100"
                      : "translate-x-1 opacity-35",
                  )}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                    0{i + 1}. {beat.title}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[15px] leading-relaxed",
                      i === active ? "text-white/90" : "text-white/55",
                    )}
                  >
                    {beat.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {mode === "scroll" && (
            <div className="mt-8 hidden h-px w-full overflow-hidden bg-white/10 lg:mt-10 lg:block">
              <div
                className="h-full origin-left bg-brand transition-transform duration-150"
                style={{
                  transform: `scaleX(${Math.min(1, (active + 1) / beats.length)})`,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
