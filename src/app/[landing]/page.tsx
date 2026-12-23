import { DepthArt } from "@/components/shared/DepthArt";
import Link from "@/components/shared/SiteLink";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { HomeMotion } from "@/components/home/HomeMotion";
import { CTASection } from "@/components/sections/CTASection";
import { RelatedProjects } from "@/components/sections/RelatedProjects";
import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { getLanding, landings } from "@/data/landing";
import { getProjectBySlug, type Project } from "@/data/projects";
import { getServiceBySlug, serviceSelectOptions, type Service } from "@/data/services";
import { JsonLd, breadcrumbSchema, landingSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ landing: string }> };

/** Only the pages in src/data/landing.ts exist; any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((l) => ({ landing: l.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = getLanding((await params).landing);
  if (!page) return {};
  return createMetadata({ title: page.seoTitle, description: page.seoDescription, path: `/${page.slug}`, image: getProjectBySlug(page.projectSlugs[0] ?? "")?.coverImage });
}

const h2 = "text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.6rem)]";

export default async function LandingPage({ params }: Props) {
  const page = getLanding((await params).landing);
  if (!page) notFound();

  const services = page.serviceSlugs.map(getServiceBySlug).filter((s): s is Service => Boolean(s));
  const projects = page.projectSlugs.map(getProjectBySlug).filter((p): p is Project => Boolean(p));

  return (
    <>
      <HomeMotion />
      <JsonLd
        data={[
          ...landingSchema(page),
          breadcrumbSchema([
            { name: "Αρχική", path: "/" },
            { name: page.label, path: `/${page.slug}` },
          ]),
        ]}
      />
      <SplitServiceHero
        breadcrumbs={[{ label: "Αρχική", href: "/" }, { label: page.label }]}
        title={page.title}
        description={page.intro}
        ctaHref="#prosfora"
      />

      <section className="depth bg-white/[0.94] py-14 sm:py-20 lg:py-24">
        <DepthArt kind="b" />
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="rounded-card bg-brand-soft/60 px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-base leading-[1.7] text-charcoal sm:text-[17px]">{page.answer}</p>
            </div>

            {page.sections.map((s) => (
              <div key={s.title} data-g="heading" className="mt-10">
                <h2 className="text-xl font-semibold leading-snug tracking-[-0.015em] text-charcoal sm:text-2xl">{s.title}</h2>
                <p className="mt-3 text-[15px] leading-[1.75] text-muted sm:text-base">{s.text}</p>
              </div>
            ))}

            <h2 className="mt-12 text-xl font-semibold tracking-[-0.015em] text-charcoal sm:text-2xl">{page.includesTitle}</h2>
            <ul data-g="stagger" className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {page.includes.map((item) => (
                <li key={item} data-item className="flex items-start gap-3 text-[15px] text-charcoal/80">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div id="prosfora" className="scroll-mt-28 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <QuoteRequestForm options={serviceSelectOptions} defaultService={page.formService} />
            </div>
          </div>
        </div>
      </section>

      <section className="depth bg-[#f4f3f0]/[0.95] py-14 sm:py-20">
        <DepthArt kind="c" />
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div data-g="heading">
              <h2 className={h2}>{page.costTitle}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">{page.costText}</p>
            </div>
            <ul data-g="stagger" className="mt-6 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {page.cost.map((c) => (
                <li key={c} data-item className="py-3.5 text-[15px] font-medium text-charcoal">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h2}>Τα βήματα</h2>
            <ol data-g="stagger" className="mt-6 space-y-5">
              {page.steps.map((step, i) => (
                <li key={step} data-item className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-[15px] font-medium leading-relaxed text-charcoal sm:text-base">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="depth bg-white/[0.94] py-14 sm:py-20">
        <DepthArt kind="a" />
        <div className="container-site">
          <h2 className={h2}>Σχετικά έργα</h2>
          <RelatedProjects projects={projects} />
          <h2 className="mt-14 text-lg font-semibold text-charcoal">Οι εργασίες αναλυτικά</h2>
          <LinkPills items={services.map((s) => ({ href: s.href, label: s.shortTitle }))} />
        </div>
      </section>

      <section className="depth bg-[#f4f3f0]/[0.95] py-14 sm:py-20">
        <DepthArt kind="b" />
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div data-g="heading" className="lg:col-span-4">
            <h2 className={h2}>Συχνές ερωτήσεις</h2>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faqs} />
            <h2 className="mt-12 text-lg font-semibold text-charcoal">Δείτε επίσης</h2>
            <LinkPills items={landings.filter((l) => l.slug !== page.slug).map((l) => ({ href: `/${l.slug}`, label: l.label }))} />
          </div>
        </div>
      </section>

      <CTASection description="Περιγράψτε μας τι χρειάζεστε. Θα επικοινωνήσουμε μαζί σας για αυτοψία και πρόταση εργασιών." />
    </>
  );
}

function LinkPills({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2.5">
      {items.map((it) => (
        <li key={it.href}>
          <Link
            href={it.href}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2.5 text-sm font-medium text-charcoal transition hover:border-brand hover:bg-brand hover:text-white"
          >
            {it.label}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
