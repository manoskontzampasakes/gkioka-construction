import { DepthArt } from "@/components/shared/DepthArt";
import { JsonLd, breadcrumbSchema, businessId } from "@/lib/schema";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, ClipboardCheck, HardHat, Layers, MessagesSquare } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { CTASection } from "@/components/sections/CTASection";
import { HomeMotion } from "@/components/home/HomeMotion";
import { company } from "@/data/company";
import { photo } from "@/data/photos";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Εταιρεία Ανακαινίσεων στην Αθήνα",
  description: `Η ${company.name} είναι εταιρεία ανακαινίσεων στην Αθήνα, με έδρα τη Νίκαια. Μία ομάδα για όλες τις εργασίες, σε κατοικίες και επαγγελματικούς χώρους.`,
  path: "/etaireia",
});

const values = [
  {
    icon: HardHat,
    title: "Προσεγμένη εκτέλεση",
    text: "Σωλήνες, σκελετοί και υποστρώματα δεν φαίνονται στο τέλος. Τα προσέχουμε όσο και το τελείωμα, γιατί από αυτά κρατιέται.",
  },
  {
    icon: ClipboardCheck,
    title: "Οργανωμένο συνεργείο",
    text: "Κάθε εργασία μπαίνει όταν είναι έτοιμη η προηγούμενη, ώστε να μη χαλάει το ένα στάδιο το άλλο.",
  },
  {
    icon: MessagesSquare,
    title: "Τακτική ενημέρωση",
    text: "Ξέρετε τι τελείωσε, τι ακολουθεί και ποια απόφαση χρειάζεται από εσάς, πριν γίνει επείγουσα.",
  },
  {
    icon: Layers,
    title: "Ολοκληρωμένες παρεμβάσεις",
    text: "Εσωτερικοί χώροι, όψη και εγκαταστάσεις μπορούν να γίνουν στο ίδιο έργο, με έναν συντονισμό.",
  },
];

function Kicker({ children }: { children: string }) {
  return (
    <p className="kicker flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
      <span className="h-px w-8 bg-brand" aria-hidden="true" />
      {children}
    </p>
  );
}

const h2 = "text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.9rem,2.9vw,2.75rem)]";

export default function AboutPage() {
  const main = photo("team-drywall-site");
  const detail = photo("commercial-hall-progress");

  return (
    <>
      <HeroSection
        compact
        eyebrow="Η Εταιρεία"
        title={`Η ${company.name}`}
        description="Ανακαινίζουμε κατοικίες και επαγγελματικούς χώρους στην Αθήνα και συντονίζουμε όλες τις εργασίες που χρειάζονται."
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Η Εταιρεία" },
        ]}
      />
      <HomeMotion />
      <JsonLd data={{ "@type": "AboutPage", name: `Η ${company.name}`, url: `${company.siteUrl}/etaireia`, about: { "@id": businessId }, inLanguage: "el" }} />
      <JsonLd data={breadcrumbSchema([{ name: "Αρχική", path: "/" }, { name: "Η Εταιρεία", path: "/etaireia" }])} />

      {/* Who we are */}
      <section className="depth bg-white/[0.94] py-14 sm:py-20 lg:py-28" aria-labelledby="who-title">
        <DepthArt kind="c" />
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-g="heading" className="lg:col-span-6">
            <Kicker>Ποιοι είμαστε</Kicker>
            <h2 id="who-title" className={`mt-4 ${h2}`}>
              Μία ομάδα για όλο το έργο, από την υποδομή έως τη βαφή.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
              <p>
                Η {company.name} είναι εταιρεία ανακαινίσεων και κατασκευαστικών εργασιών με έδρα τη Νίκαια Αττικής.
                Δουλεύουμε σε διαμερίσματα και μονοκατοικίες, σε γραφεία, καταστήματα και άλλους
                επαγγελματικούς χώρους.
              </p>
              <p>
                Σε μια ανακαίνιση, τα περισσότερα προβλήματα γεννιούνται ανάμεσα στις εργασίες: ο τοίχος που έκλεισε πριν
                περάσουν οι σωλήνες, το δάπεδο που μπήκε πριν τελειώσει το βαρύ κομμάτι. Γι&apos; αυτό οργανώνουμε εμείς τη
                σειρά, από τα υδραυλικά και την ξηρά δόμηση έως τα δάπεδα και τη βαφή, και εσείς συνεννοείστε μόνο με εμάς.
              </p>
              <p>
                Αναλαμβάνουμε και μία μόνο εργασία, αν αυτό χρειάζεστε. Πριν προτείνουμε κάτι, βλέπουμε τον χώρο. Αν κάτι
                δεν χρειάζεται να αλλάξει, σας το λέμε.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/epikoinonia"
                className="inline-flex items-center gap-2 rounded-btn bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand/90"
              >
                Επικοινωνήστε μαζί μας <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/erga"
                className="inline-flex items-center gap-2 rounded-btn border border-charcoal/20 px-5 py-3 text-sm font-semibold text-charcoal transition hover:border-charcoal"
              >
                Δείτε τα έργα μας
              </Link>
            </div>
          </div>

          {/* Collage: site work and a finished space */}
          <div className="relative lg:col-span-6">
            <div data-g="clip" data-from="right" className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface">
              <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            </div>
            <div data-speed="-0.12" className="relative mt-3 aspect-[16/9] overflow-hidden rounded-card bg-surface sm:mt-5 lg:absolute lg:-bottom-16 lg:-left-12 lg:mt-0 lg:aspect-[4/3] lg:w-64 lg:ring-8 lg:ring-white xl:w-72">
              <Image src={detail.src} alt={detail.alt} fill sizes="(min-width: 1024px) 300px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="depth bg-[#f4f3f0]/[0.95] py-14 sm:py-20 lg:py-24" aria-labelledby="values-title">
        <DepthArt kind="a" />
        <div className="container-site">
          <div data-g="heading" className="max-w-2xl">
            <Kicker>Πώς δουλεύουμε</Kicker>
            <h2 id="values-title" className={`mt-4 ${h2}`}>
              Τέσσερις αρχές σε κάθε έργο.
            </h2>
          </div>
          <ul data-g="stagger" className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {values.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-item
                className="group relative flex gap-4 rounded-card border border-charcoal/8 bg-white p-5 transition-shadow duration-500 hover:shadow-card sm:flex-col sm:gap-0 sm:p-7"
              >
                <div className="flex shrink-0 items-start justify-between sm:items-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="hidden text-sm font-semibold text-charcoal/25 sm:block">0{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-charcoal sm:mt-6 sm:text-lg">{title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted sm:mt-2">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Scope of work: all services */}
      <section className="depth bg-white/[0.94] py-14 sm:py-20 lg:py-24" aria-labelledby="scope-title">
        <DepthArt kind="b" />
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div data-g="heading" className="lg:sticky lg:top-28">
              <Kicker>Εύρος εργασιών</Kicker>
              <h2 id="scope-title" className={`mt-4 ${h2}`}>
                Όλες οι εργασίες μιας ανακαίνισης.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Διαλέξτε μία εργασία για να δείτε τι περιλαμβάνει, πώς γίνεται και τι μας ρωτούν συνήθως γι&apos; αυτήν. Αν χρειάζεστε
                περισσότερες, τις οργανώνουμε στο ίδιο πρόγραμμα.
              </p>
              <Link
                href="/ypiresies"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3"
              >
                Όλες οι υπηρεσίες <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <ol data-g="stagger" className="divide-y divide-charcoal/10 border-y border-charcoal/10 lg:col-span-8">
            {services.map((s, i) => (
              <li key={s.slug} data-item>
                <Link href={s.href} className="group flex items-start gap-5 py-5 sm:items-center sm:gap-8 sm:py-6">
                  <span className="w-7 shrink-0 pt-0.5 text-sm font-semibold text-brand sm:pt-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[1.05rem] font-semibold text-charcoal transition group-hover:text-brand sm:text-lg">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-muted">{s.summary}</span>
                  </span>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-charcoal/30 transition group-hover:translate-x-1 group-hover:text-brand sm:mt-0" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ApproachSteps />
      <CTASection />
    </>
  );
}
