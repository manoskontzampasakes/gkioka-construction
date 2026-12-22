"use client";

import { DepthArt } from "@/components/shared/DepthArt";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { Project, ProjectSegment } from "@/data/projects";
import { photo, type Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

const FILTERS: { value: "all" | ProjectSegment; label: string }[] = [
  { value: "all", label: "Όλα τα έργα" },
  { value: "katoikies", label: "Κατοικίες" },
  { value: "epaggelmatikoi", label: "Επαγγελματικοί χώροι" },
  { value: "eidikes", label: "Ξηρά δόμηση" },
];

/**
 * Projects page: category filter, a tight grid of project cards (the first one wide),
 * and a full-screen gallery per project with thumbnails, keyboard and swipe.
 */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");
  const [open, setOpen] = useState<{ slug: string; index: number } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.segment === filter)),
    [filter, projects],
  );
  const filters = FILTERS.filter((f) => f.value === "all" || projects.some((p) => p.segment === f.value));

  // Cards fade up as they enter the screen; re-armed whenever the filter changes.
  useEffect(() => {
    const cards = Array.from(gridRef.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []);
    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [list]);

  const current = open ? projects.find((p) => p.slug === open.slug) : undefined;

  return (
    <section className="depth bg-[#f4f3f0]/[0.95] pb-16 sm:pb-24" aria-label="Έργα">
      <DepthArt kind="c" />
      {/* Filter bar: sticks under the navbar, scrolls sideways on phones */}
      <div className="sticky top-[4.25rem] z-20 border-b border-charcoal/10 bg-[#f4f3f0]/[0.97] lg:bg-[#f4f3f0]/90 lg:backdrop-blur-md sm:top-20">
        <div className="container-site">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-3 scrollbar-none sm:mx-0 sm:px-0" role="group" aria-label="Κατηγορίες έργων">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold transition sm:text-sm",
                  filter === f.value
                    ? "border-charcoal bg-charcoal text-white"
                    : "border-charcoal/15 bg-white text-charcoal/75 hover:border-charcoal/40 hover:text-charcoal",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-site pt-8 sm:pt-10">
        <div ref={gridRef} key={filter} className="grid gap-x-5 gap-y-9 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-6">
          {list.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              first={i === 0}
              wide={i === 0 && list.length > 2}
              delay={(i % 3) * 90}
              onOpen={(index) => setOpen({ slug: p.slug, index })}
            />
          ))}
        </div>
      </div>

      {current && open ? (
        <Gallery
          project={current}
          photos={current.photoIds.map(photo)}
          index={open.index}
          onIndex={(index) => setOpen({ slug: current.slug, index })}
          onClose={() => setOpen(null)}
        />
      ) : null}
    </section>
  );
}

function ProjectCard({
  project: p,
  first,
  wide,
  delay,
  onOpen,
}: {
  project: Project;
  first: boolean;
  wide: boolean;
  delay: number;
  onOpen: (index: number) => void;
}) {
  const photos = p.photoIds.map(photo);
  const thumbs = photos.slice(1, 4);

  return (
    <article data-card style={{ transitionDelay: `${delay}ms` }} className={cn("project-card group", wide && "sm:col-span-2")}>
      <button
        type="button"
        onClick={() => onOpen(0)}
        className="relative block h-64 w-full overflow-hidden rounded-card bg-charcoal/10 transition-transform duration-300 active:scale-[0.99] sm:h-72 lg:h-[19rem]"
      >
        <Image
          src={p.coverImage}
          alt={p.coverAlt}
          fill
          quality={60}
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : "auto"}
          sizes={wide ? "(min-width: 1024px) 800px, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
        <span className="sr-only">Προβολή φωτογραφιών: {p.title}</span>
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-charcoal">
          {p.categoryLabel}
        </span>
        <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-charcoal opacity-0 shadow transition duration-500 group-hover:opacity-100 max-lg:opacity-100">
          <Expand className="h-4 w-4" />
        </span>
        {photos.length > 1 ? (
          <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-semibold text-white sm:hidden">
            {photos.length} φωτογραφίες
          </span>
        ) : null}
        {thumbs.length ? (
          <span className="absolute bottom-4 left-4 hidden gap-1.5 sm:flex">
            {thumbs.map((t) => (
              <span key={t.id} className="relative h-11 w-11 overflow-hidden rounded-md ring-2 ring-white/80">
                <Image src={t.src} alt="" fill sizes="44px" className="object-cover" />
              </span>
            ))}
          </span>
        ) : null}
      </button>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[1.15rem] font-semibold leading-snug tracking-[-0.01em] text-charcoal sm:text-[1.25rem]">
            {p.title}
          </h2>
          <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-muted">{p.scope.join(" · ")}</p>
        </div>
        <Link
          href={`/erga/${p.slug}`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition hover:border-brand hover:bg-brand hover:text-white"
          aria-label={`Σελίδα έργου: ${p.title}`}
        >
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

function Gallery({
  project,
  photos,
  index,
  onIndex,
  onClose,
}: {
  project: Project;
  photos: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const ph = photos[index] ?? photos[0]!;
  const many = photos.length > 1;
  const go = useCallback((d: number) => onIndex((index + d + photos.length) % photos.length), [index, onIndex, photos.length]);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      className="lightbox m-0 h-[100dvh] max-h-none w-screen max-w-none bg-[#0d0e0f] p-0 text-white backdrop:bg-black/80"
      aria-label={project.title}
    >
      <div className="flex h-full flex-col lg:flex-row">
        {/* Photo stage */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="min-w-0 truncate text-sm font-semibold lg:invisible">{project.title}</p>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 transition hover:bg-white/10 lg:hidden"
              aria-label="Κλείσιμο"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div
            className="relative min-h-0 flex-1"
            onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              const x0 = touch.current;
              const x1 = e.changedTouches[0]?.clientX;
              if (x0 != null && x1 != null && Math.abs(x1 - x0) > 50) go(x1 < x0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <Image key={ph.id} src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 75vw, 100vw" className="lightbox-img object-contain" />
            {many ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 transition hover:bg-brand sm:left-5"
                  aria-label="Προηγούμενη φωτογραφία"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 transition hover:bg-brand sm:right-5"
                  aria-label="Επόμενη φωτογραφία"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </div>
          <p className="px-4 pt-3 text-center text-[13px] text-white/65 sm:px-6">{ph.alt}</p>
          {many ? (
            <div className="flex justify-center gap-2 overflow-x-auto px-4 py-3 scrollbar-none sm:px-6">
              {photos.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onIndex(i)}
                  className={cn(
                    "relative h-14 w-14 shrink-0 overflow-hidden rounded-md transition sm:h-16 sm:w-16",
                    i === index ? "ring-2 ring-brand" : "opacity-50 hover:opacity-90",
                  )}
                  aria-label={`Φωτογραφία ${i + 1}`}
                  aria-current={i === index}
                >
                  <Image src={t.src} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          ) : (
            <div className="h-3" />
          )}
        </div>

        {/* Project info: side panel on desktop, hidden on phones to give the photo the room */}
        <aside className="hidden w-[22rem] shrink-0 flex-col border-l border-white/10 p-8 lg:flex">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:bg-white/10"
              aria-label="Κλείσιμο"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-light">
            {project.categoryLabel}
          </p>
          <h2 className="mt-3 text-2xl font-semibold leading-tight">{project.title}</h2>
          <ul className="mt-6 space-y-2.5 border-l border-white/15 pl-4">
            {project.scope.map((s) => (
              <li key={s} className="text-[15px] leading-relaxed text-white/80">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3 pt-8">
            <Link
              href={`/erga/${project.slug}`}
              className="flex items-center justify-between rounded-btn border border-white/20 px-4 py-3 text-sm font-semibold transition hover:border-white/50"
            >
              Σελίδα έργου <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/epikoinonia"
              className="flex items-center justify-between rounded-btn bg-brand px-4 py-3 text-sm font-semibold transition hover:bg-brand/90"
            >
              Ζητήστε προσφορά <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </dialog>
  );
}
