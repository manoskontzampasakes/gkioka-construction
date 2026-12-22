"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, Check } from "lucide-react";
import type { RoomWork } from "@/data/room";
import "./room.css";

/** Layers from back to front. Each shows once all the works it needs are chosen. */
const layers: { file: string; needs: string[] }[] = [
  { file: "shell", needs: ["thermomonoseis"] },
  { file: "base", needs: [] },
  { file: "walls", needs: ["chromatismoi"] },
  { file: "pipes-raw", needs: ["ydravlikes-egkatastaseis"] },
  { file: "pipes-paint", needs: ["ydravlikes-egkatastaseis", "chromatismoi"] },
  { file: "floor", needs: ["dapeda-ependiseis"] },
  { file: "strip-raw", needs: ["gypsosanides"] },
  { file: "strip-paint", needs: ["gypsosanides", "chromatismoi"] },
  { file: "light", needs: ["gypsosanides"] },
  { file: "ceiling", needs: ["gypsosanides"] },
  { file: "basin", needs: ["ydravlikes-egkatastaseis"] },
  { file: "bench", needs: ["eidikes-kataskeves"] },
];

/** Tappable areas on the picture, later ones on top. */
const spots: { slug: string; areas: string[]; dot: [number, number] }[] = [
  { slug: "thermomonoseis", areas: ["30,142 92,124 92,664 92,712 30,674", "764,136 810,157 810,648 764,674"], dot: [74, 400] },
  { slug: "chromatismoi", areas: ["94,150 446,232 446,571 94,664", "446,232 764,155 764,642 446,571"], dot: [330, 390] },
  { slug: "dapeda-ependiseis", areas: ["92,664 446,571 764,642 460,804"], dot: [480, 690] },
  { slug: "ydravlikes-egkatastaseis", areas: ["596,420 674,420 674,196 741,190 741,630 674,614 596,545"], dot: [708, 330] },
  { slug: "eidikes-kataskeves", areas: ["94,570 398,508 447,520 447,589 154,677 94,664"], dot: [270, 590] },
  { slug: "gypsosanides", areas: ["94,140 464,36 764,152 446,233"], dot: [440, 150] },
];

type Item = RoomWork & { src: string; alt: string };

/**
 * A cutaway room that is built up with the scroll. Tapping a surface finishes it,
 * shows a real photo of that work and places it in the usual order of works.
 */
export function HomeRoom({ works }: { works: Item[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(works[0]!.slug);
  const [chosen, setChosen] = useState<string[]>([]);

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.95 - r.top) / (window.innerHeight * 0.75);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) window.addEventListener("scroll", onScroll, { passive: true });
      else window.removeEventListener("scroll", onScroll);
      update();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggle = (slug: string) => {
    setActive(slug);
    setChosen((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : [...c, slug]));
  };
  const current = works.find((w) => w.slug === active)!;
  const plan = works.filter((w) => chosen.includes(w.slug)).sort((a, b) => (a.order ?? 9) - (b.order ?? 9));
  const request = `/epikoinonia?service=${plan.length === 1 ? plan[0]!.slug : "eidikes-ypiresies"}&works=${plan.map((w) => w.slug).join(",")}#aitima`;

  return (
    <section className="overflow-clip bg-[#14181e]/[0.94] py-14 text-white sm:py-20 lg:py-28" aria-labelledby="room-title">
      <div className="container-site">
        <div data-g="heading" className="max-w-2xl">
          <h2 id="room-title" className="text-[1.7rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance sm:text-[clamp(2rem,3.4vw,3.1rem)]">
            Πατήστε ό,τι θέλετε να αλλάξει.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/75 sm:text-base">
            Διαλέξτε σημεία του χώρου. Θα δείτε τι περιλαμβάνει κάθε εργασία και με ποια σειρά γίνονται όλες μαζί.
          </p>
        </div>

        <div className="mt-6 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <div
              ref={stage}
              className="room-stage"
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(2));
                e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(2));
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.setProperty("--mx", "0");
                e.currentTarget.style.setProperty("--my", "0");
              }}
            >
              {/* The picture repeats the buttons below, so it stays out of the keyboard and screen reader order. */}
              <div className="room" aria-hidden="true">
                <div className="room-build">
                  {layers.map((l) => (
                    // eslint-disable-next-line @next/next/no-img-element -- small transparent layers that must stay pixel aligned
                    <img
                      key={l.file}
                      src={`/room3d/${l.file}.webp`}
                      alt=""
                      width={836}
                      height={864}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      data-on={l.needs.every((n) => chosen.includes(n)) || undefined}
                      className={`room-layer room-${l.file}`}
                    />
                  ))}
                  <svg viewBox="0 0 836 864" className="room-map">
                    {spots.map((s) => (
                      <g key={s.slug} data-active={active === s.slug || undefined} data-on={chosen.includes(s.slug) || undefined} onClick={() => toggle(s.slug)}>
                        {s.areas.map((points) => (
                          <polygon key={points} points={points} />
                        ))}
                        <circle className="room-dot" cx={s.dot[0]} cy={s.dot[1]} r="9" />
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Εργασίες στον χώρο">
              {works.map((w) => {
                const on = chosen.includes(w.slug);
                return (
                  <li key={w.slug}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(w.slug)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition active:scale-95 ${
                        on ? "border-brand bg-brand text-white" : active === w.slug ? "border-white text-white" : "border-white/30 text-white/85 hover:border-white"
                      }`}
                    >
                      {on ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                      {w.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div key={current.slug} className="room-detail" aria-live="polite">
              <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-white/5">
                <Image src={current.src} alt={current.alt} fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{current.label}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{current.text}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white">{current.before}</p>
              <Link href={current.href} className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold transition hover:gap-3 hover:text-brand-light">
                Δείτε την υπηρεσία <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-4 border-t border-white/20 pt-5">
              <h3 className="text-[15px] font-semibold">Η σειρά των εργασιών σας</h3>
              {plan.length ? (
                <>
                  <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-[15px]">
                    {plan.map((w, i) => (
                      <li key={w.slug} className="room-detail flex items-center gap-2">
                        {i ? <ArrowRight className="h-3.5 w-3.5 text-white/50" aria-hidden="true" /> : null}
                        {w.label}
                        {w.order === null && plan.length > 1 ? <span className="text-white/65">(παράλληλα)</span> : null}
                      </li>
                    ))}
                  </ol>
                  <Link
                    href={request}
                    className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-btn bg-brand px-6 text-[15px] font-semibold transition hover:bg-brand-dark active:scale-[0.98] sm:w-auto"
                  >
                    Ζητήστε προσφορά για αυτά <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <p className="mt-2 text-[15px] text-white/70">Πατήστε ένα σημείο για να ξεκινήσετε. Η τελική σειρά ορίζεται μετά την αυτοψία.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
