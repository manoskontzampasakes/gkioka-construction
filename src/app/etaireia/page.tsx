import { JsonLd, businessId } from "@/lib/schema";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, HardHat, Layers, MessagesSquare } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { CTASection } from "@/components/sections/CTASection";
import { HomeMotion } from "@/components/home/HomeMotion";
import { HomeBuildToDone, HomeSectors } from "@/components/home/HomeExtras";
import { company } from "@/data/company";
import { photo } from "@/data/photos";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Η Εταιρεία",
  description: `Η ${company.name} αναλαμβάνει ανακαινίσεις κατοικιών και επαγγελματικών χώρων και το σύνολο των κατασκευαστικών εργασιών που τις συνοδεύουν.`,
  path: "/etaireia",
});

const values = [
  {
    icon: HardHat,
    title: "Προσεγμένη εκτέλεση",
    text: "Δίνουμε την ίδια προσοχή στην υποδομή που δεν φαίνεται και στο τελείωμα που φαίνεται.",
  },
  {
    icon: ClipboardCheck,
    title: "Οργανωμένο συνεργείο",
    text: "Οι εργασίες προγραμματίζονται και συντονίζονται, ώστε κάθε στάδιο να ακολουθεί ομαλά το προηγούμενο.",
  },
  {
    icon: MessagesSquare,
    title: "Τακτική ενημέρωση",
    text: "Σε κάθε φάση γνωρίζετε τι έχει ολοκληρωθεί, τι ακολουθεί και αν χρειάζεται κάποια απόφαση από εσάς.",
  },
  {
    icon: Layers,
    title: "Ολοκληρωμένες παρεμβάσεις",
    text: "Εσωτερικές διαμορφώσεις, όψεις και εγκαταστάσεις μπορούν να γίνουν στο ίδιο έργο, με έναν συντονισμό.",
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
  const detail = photo("drywall-framing-worker");
  const finish = photo("kitchen-stone-wall");

  return (
    <>
      <HeroSection
        compact
        eyebrow="Η Εταιρεία"
        title={`Η ${company.name}`}
        description="Ανακαινίσεις κατοικιών και επαγγελματικών χώρων, μαζί με όλες τις κατασκευαστικές εργασίες που τις συνοδεύουν."
        image="/photos/stair-elevator-lobby.jpg"
        imageAlt="Κεφαλόσκαλο με ανελκυστήρα και μεταλλικό κιγκλίδωμα σε κτίριο γραφείων"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Η Εταιρεία" },
        ]}
      />
      <HomeMotion />
      <JsonLd data={{ "@type": "AboutPage", name: `Η ${company.name}`, url: `${company.siteUrl}/etaireia`, about: { "@id": businessId }, inLanguage: "el" }} />

      {/* Who we are */}
      <section className="overflow-hidden bg-white/[0.94] py-14 sm:py-20 lg:py-28" aria-labelledby="who-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-g="heading" className="lg:col-span-6">
            <Kicker>Ποιοι είμαστε</Kicker>
            <h2 id="who-title" className={`mt-4 ${h2}`}>
              Κατασκευάζουμε με σχέδιο, εκτελούμε με ακρίβεια.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
              <p>
                Η {company.name} δραστηριοποιείται στις ανακαινίσεις κατοικιών και επαγγελματικών χώρων και στις
                κατασκευαστικές εργασίες που τις συνοδεύουν: από τη θερμομόνωση και την ξηρά δόμηση έως τα δάπεδα, τους
                χρωματισμούς και τις υδραυλικές εγκαταστάσεις.
              </p>
              <p>
                Αναλαμβάνουμε τόσο ολοκληρωμένες ανακαινίσεις όσο και μεμονωμένες εργασίες. Σε κάθε περίπτωση
                συντονίζουμε τα στάδια του έργου, ώστε να εξελίσσεται οργανωμένα και να ολοκληρώνεται με προσεγμένα
                τελειώματα.
              </p>
              <p>
                Ένα καλό έργο στηρίζεται σε τρία πράγματα: σωστό σχεδιασμό πριν από την έναρξη, σαφή επικοινωνία κατά τη
                διάρκεια και προσοχή στη λεπτομέρεια μέχρι την παράδοση.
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
            <div className="mt-4 grid grid-cols-2 gap-4 sm:mt-5 sm:gap-5 lg:absolute lg:-bottom-16 lg:-left-12 lg:mt-0 lg:grid-cols-1 lg:gap-0">
              <div data-speed="-0.12" className="relative aspect-[3/4] overflow-hidden rounded-card bg-surface ring-8 ring-white lg:w-44 xl:w-52">
                <Image src={detail.src} alt={detail.alt} fill sizes="220px" className="object-cover" />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-card bg-surface lg:hidden">
                <Image src={finish.src} alt={finish.alt} fill sizes="50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f4f3f0]/[0.95] py-14 sm:py-20 lg:py-24" aria-labelledby="values-title">
        <div className="container-site">
          <div data-g="heading" className="max-w-2xl">
            <Kicker>Πώς δουλεύουμε</Kicker>
            <h2 id="values-title" className={`mt-4 ${h2}`}>
              Τέσσερις αρχές σε κάθε έργο.
            </h2>
          </div>
          <ul data-g="stagger" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {values.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-item
                className="group relative flex flex-col rounded-card border border-charcoal/8 bg-white p-6 transition-shadow duration-500 hover:shadow-card sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="text-sm font-semibold text-charcoal/25">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-charcoal">{title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Scope of work: all services */}
      <section className="bg-white/[0.94] py-14 sm:py-20 lg:py-24" aria-labelledby="scope-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div data-g="heading" className="lg:sticky lg:top-28">
              <Kicker>Εύρος εργασιών</Kicker>
              <h2 id="scope-title" className={`mt-4 ${h2}`}>
                Όλες οι εργασίες μιας ανακαίνισης.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Καλύπτουμε το σύνολο των εργασιών που απαιτεί μια ανακαίνιση ή μια κατασκευαστική παρέμβαση, ώστε να
                έχετε έναν υπεύθυνο από την αρχή μέχρι το τέλος.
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

      <HomeSectors />
      <div>
        <HomeBuildToDone />
      </div>
      <ApproachSteps />
      <CTASection />
    </>
  );
}
