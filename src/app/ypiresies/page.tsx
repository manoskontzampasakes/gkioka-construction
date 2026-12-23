import { DepthArt } from "@/components/shared/DepthArt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, Check } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { HomeMotion } from "@/components/home/HomeMotion";
import { services } from "@/data/services";
import { company } from "@/data/company";
import { JsonLd, breadcrumbSchema, businessId } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Υπηρεσίες Ανακαίνισης στην Αθήνα",
  description:
    "Θερμομόνωση, γυψοσανίδες, δάπεδα, βάψιμο, υδραυλικά, σκυροδέματα και σκαλωσιές στην Αθήνα, για κατοικίες και επαγγελματικούς χώρους. Ζητήστε προσφορά.",
  path: "/ypiresies",
});

/** Services without a page of their own are presented in full further down this page. */
const onPage = new Set(["eidikes-kataskeves", "eidikes-ypiresies"]);

export default function ServicesPage() {
  // The card above already shows each service's cover, so the detailed block uses its other photo.
  const detailed = services.filter((s) => onPage.has(s.slug)).map((s) => ({ ...s, detail: s.gallery?.[1] ?? { src: s.image, alt: s.imageAlt } }));

  return (
    <>
      <HeroSection
        compact
        eyebrow="Υπηρεσίες"
        title="Υπηρεσίες ανακαίνισης και κατασκευής"
        description="Όλες οι εργασίες μιας ανακαίνισης ή μιας κατασκευαστικής παρέμβασης, από την υποδομή έως τα τελειώματα, με έναν συντονισμό."
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες" },
        ]}
      />
      <HomeMotion />
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: "Υπηρεσίες ανακαίνισης και κατασκευής",
            url: `${company.siteUrl}/ypiresies`,
            inLanguage: "el",
            about: { "@id": businessId },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${company.siteUrl}${s.href}`, name: s.title })),
            },
          },
          breadcrumbSchema([{ name: "Αρχική", path: "/" }, { name: "Υπηρεσίες", path: "/ypiresies" }]),
        ]}
      />

      <section className="depth bg-[#f4f3f0]/[0.95] py-14 sm:py-20" aria-label="Όλες οι υπηρεσίες">
        <DepthArt kind="c" />
        <div className="container-site">
          <ul data-g="stagger" className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug} data-item>
                <Link href={s.href} className="group flex h-full overflow-hidden rounded-card bg-white active:scale-[0.99] sm:flex-col shadow-[0_1px_0_rgba(0,0,0,0.04)] transition duration-500 hover:shadow-card">
                  <div className="relative w-[34%] shrink-0 overflow-hidden bg-surface sm:aspect-[16/10] sm:w-auto">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 400px, 50vw"
                      className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.06]"
                    />
                    <span className="absolute left-4 top-4 hidden rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-charcoal sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
                    <h2 className="text-base font-semibold leading-snug text-charcoal transition group-hover:text-brand sm:text-lg">{s.title}</h2>
                    <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted sm:mt-2 sm:text-[14px]">{s.summary}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-[13px] font-semibold text-brand transition-all sm:mt-5 sm:text-sm group-hover:gap-3">
                      Περισσότερα <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {detailed.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`scroll-mt-24 py-14 sm:py-20 ${i % 2 ? "bg-[#f4f3f0]/[0.95]" : "bg-white/[0.94]"}`}
          aria-labelledby={`${s.slug}-title`}
        >
          <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
              <div data-g="clip" data-from={i % 2 ? "right" : "left"} className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface">
                <Image src={s.detail.src} alt={s.detail.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
              </div>
            </div>
            <div data-g="heading" className="lg:col-span-6">
              <p className="kicker flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                <span className="h-px w-8 bg-brand" aria-hidden="true" />
                {s.shortTitle}
              </p>
              <h2 id={`${s.slug}-title`} className="mt-4 text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.6rem)]">
                {s.title}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-muted sm:text-base">{s.description}</p>
              <ul className="mt-6 space-y-3">
                {s.applications.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-[15px] text-charcoal/80">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
              <Link
                href={`/epikoinonia?service=${s.slug}`}
                className="mt-8 inline-flex items-center gap-2 rounded-btn bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand/90"
              >
                Ζητήστε προσφορά <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CTASection description="Δεν βρίσκετε αυτό που χρειάζεστε; Περιγράψτε μας το έργο σας και θα σας απαντήσουμε για τα επόμενα βήματα." />
    </>
  );
}
