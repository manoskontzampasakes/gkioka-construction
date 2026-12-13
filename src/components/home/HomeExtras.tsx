import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PHOTOS, photo } from "@/data/photos";

function Kicker({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] ${light ? "text-white/70" : "text-brand"}`}>
      <span className="h-px w-8 bg-brand" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Three kinds of space the company works on, each with a real photo and its photo count. */
export function HomeSectors() {
  const sectors = [
    {
      title: "Κατοικίες",
      text: "Νέες κατοικίες, εργασίες όψεων σε πολυκατοικίες και διαμορφώσεις εξωτερικών χώρων.",
      ph: photo("house-hillside"),
    },
    {
      title: "Επαγγελματικοί χώροι",
      text: "Γραφεία, καταστήματα και εκθεσιακοί χώροι, από την ξηρά δόμηση έως τα τελειώματα.",
      ph: photo("showroom-mezzanine"),
    },
    {
      title: "Ανακαινίσεις εσωτερικών",
      text: "Κουζίνες, καθιστικά και μπάνια με μικροτσιμέντο, φυσική πέτρα και κρυφό φωτισμό.",
      ph: photo("bathroom-tub-microcement"),
    },
  ];

  return (
    <section className="bg-[#f4f3f0]/[0.96] py-12 sm:py-16 lg:py-24" aria-labelledby="sectors-title">
      <div className="container-site">
        <div data-g="heading" className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Τομείς</Kicker>
            <h2 id="sectors-title" className="mt-3 text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
              Κατοικίες και επαγγελματικοί χώροι.
            </h2>
          </div>
          <p className="text-[14px] leading-relaxed text-muted sm:text-[15px] lg:col-span-5">
            Αναλαμβάνουμε έργα σε ιδιωτικές κατοικίες, πολυκατοικίες και επαγγελματικούς χώρους, προσαρμόζοντας την οργάνωση των εργασιών στις απαιτήσεις κάθε χώρου.
          </p>
        </div>

        <div data-g="stagger" className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3 lg:gap-6">
          {sectors.map((s, i) => (
            <Link
              key={s.title}
              data-item
              href="/erga"
              className="group relative block aspect-[4/5] overflow-hidden rounded-card bg-charcoal md:aspect-[3/4]"
            >
              <Image
                src={s.ph.src}
                alt={s.ph.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute left-5 top-5 text-xs font-bold tracking-[0.2em] text-white/80">0{i + 1}</span>
              <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="block text-xl font-semibold text-white sm:text-2xl">{s.title}</span>
                <span className="mt-2 block text-[14px] leading-relaxed text-white/75">{s.text}</span>
                <span className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-[13px] font-semibold text-white">
                  Δείτε τα έργα
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The same kind of work during construction and finished: shows the workmanship behind the result. */
export function HomeBuildToDone() {
  const build = photo("drywall-framing-worker");
  const done = photo("ceiling-lacquer-cove");

  return (
    <section className="on-dark bg-[#0d0e0f]/[0.88] py-12 text-white sm:py-16 lg:py-24" aria-labelledby="b2d-title">
      <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div data-g="heading" className="lg:col-span-4">
          <Kicker light>Ποιότητα κατασκευής</Kicker>
          <h2 id="b2d-title" className="mt-3 text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
            Η ποιότητα κρίνεται σε κάθε στάδιο.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-white/70 sm:text-[15px]">
            Η σωστή υποδομή είναι η βάση κάθε καλού αποτελέσματος. Δίνουμε την ίδια προσοχή στον σκελετό, στις εγκαταστάσεις και στις λεπτομέρειες του τελειώματος.
          </p>
          <ol className="mt-8 space-y-4 border-t border-white/15 pt-6">
            {[
              ["Υποδομή", "Σκελετοί, ψευδοροφές και δίκτυα, πριν κλείσουν οι επιφάνειες."],
              ["Εγκαταστάσεις", "Ύδρευση, αποχέτευση και προβλέψεις φωτισμού."],
              ["Τελειώματα", "Επενδύσεις, χρωματισμοί και φωτισμός."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="text-sm font-semibold text-brand">0{i + 1}</span>
                <span>
                  <span className="block text-[15px] font-semibold">{t}</span>
                  <span className="mt-0.5 block text-[14px] leading-relaxed text-white/65">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link href="/erga" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3 hover:text-brand">
            Δείτε τα έργα <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-8">
          {[
            { ph: build, label: "Κατά την κατασκευή", from: "left" },
            { ph: done, label: "Μετά την παράδοση", from: "right" },
          ].map(({ ph, label, from }, i) => (
            <figure key={ph.id} className={i === 1 ? "mt-12 sm:mt-20" : ""} data-speed={i === 1 ? "0.1" : "-0.05"}>
              <div data-g="clip" data-from={from} className="relative aspect-[3/4] overflow-hidden rounded-card bg-white/5">
                <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur">
                  {label}
                </span>
              </div>
              <figcaption className="mt-2.5 text-[13px] text-white/55">{ph.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A slow, endless ribbon of all 34 photos. */
export function HomePhotoRibbon() {
  const half = Math.ceil(PHOTOS.length / 2);
  const rows = [PHOTOS.slice(0, half), PHOTOS.slice(half)];
  return (
    <section className="overflow-hidden bg-white/[0.94] py-12 sm:py-16" aria-labelledby="ribbon-title">
      <div className="container-site mb-8 flex flex-wrap items-end justify-between gap-4" data-g="heading">
        <div>
          <Kicker>Πορτφόλιο</Kicker>
          <h2 id="ribbon-title" className="mt-3 text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.65rem)]">
            Στιγμιότυπα από τα έργα μας.
          </h2>
        </div>
        <Link href="/erga" className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3">
          Όλα τα έργα <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="space-y-4" aria-hidden="true">
        {rows.map((row, r) => (
          <div key={r} className="flex w-max">
            <div className={`ribbon-track flex gap-4 pr-4 ${r ? "ribbon-reverse" : ""}`}>
              {[...row, ...row].map((p, i) => (
                <div key={`${p.id}-${i}`} className="relative h-40 w-56 shrink-0 overflow-hidden rounded-btn sm:h-52 sm:w-72">
                  <Image src={p.src} alt="" fill sizes="288px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
