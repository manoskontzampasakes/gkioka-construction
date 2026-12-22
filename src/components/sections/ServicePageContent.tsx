import { DepthArt } from "@/components/shared/DepthArt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, Check } from "lucide-react";
import { RelatedProjects } from "@/components/sections/RelatedProjects";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { CTASection } from "@/components/sections/CTASection";
import { HomeMotion } from "@/components/home/HomeMotion";
import { serviceSelectOptions, services, type Service } from "@/data/services";
import { getProjectBySlug, type Project } from "@/data/projects";
import { JsonLd, breadcrumbSchema, serviceSchema } from "@/lib/schema";

const h2 = "text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[clamp(1.85rem,2.8vw,2.6rem)]";

function Kicker({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`kicker flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] ${light ? "text-white/70" : "text-brand"}`}>
      <span className="h-px w-8 bg-brand" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Gallery cell: a wide first photo, then a tidy row whatever the photo count (2 columns on phones, 6 on desktop). */
function galleryCell(count: number, i: number) {
  const full = { wrap: "col-span-2 lg:col-span-6", box: "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]", sizes: "(min-width: 1280px) 1240px, 100vw" };
  const half = "(min-width: 1024px) 600px, 100vw";
  if (count === 1) return full;
  if (count === 2) return { wrap: "col-span-2 sm:col-span-1 lg:col-span-3", box: "aspect-[4/3]", sizes: half };
  if (count === 3) return { wrap: i === 0 ? "col-span-2" : "col-span-1 lg:col-span-2", box: i === 0 ? "aspect-[4/3] lg:aspect-[3/4]" : "aspect-[3/4]", sizes: "(min-width: 1024px) 400px, 100vw" };
  if (count === 4) return { wrap: i === 0 || i === 3 ? "col-span-2 lg:col-span-3" : "col-span-1 lg:col-span-3", box: i === 0 || i === 3 ? "aspect-[4/3]" : "aspect-[3/4] lg:aspect-[4/3]", sizes: half };
  return i < 2
    ? { wrap: "col-span-1 lg:col-span-3", box: "aspect-[3/4] lg:aspect-[4/3]", sizes: half }
    : { wrap: i === count - 1 && count % 2 ? "col-span-2" : "col-span-1 lg:col-span-2", box: i === count - 1 && count % 2 ? "aspect-[4/3]" : "aspect-square lg:aspect-[4/3]", sizes: "(min-width: 1024px) 400px, 100vw" };
}

/**
 * Body of every service page: overview with highlights and quote form, scope, steps,
 * photos, related projects, FAQ and links to the other services.
 */
export function ServicePageContent({
  service,
  withCta = true,
  motion = true,
  form = true,
  schema = true,
}: {
  service: Service;
  withCta?: boolean;
  motion?: boolean;
  form?: boolean;
  schema?: boolean;
}) {
  const projects = (service.projectSlugs ?? []).map(getProjectBySlug).filter((p): p is Project => Boolean(p));
  const gallery = service.gallery ?? [];

  return (
    <>
      {motion ? <HomeMotion /> : null}
      {schema ? (
      <JsonLd
        data={[
          ...serviceSchema(service),
          breadcrumbSchema([
            { name: "Αρχική", path: "/" },
            { name: "Υπηρεσίες", path: "/ypiresies" },
            { name: service.shortTitle, path: service.href.split("#")[0] },
          ]),
        ]}
      />
      ) : null}

      {/* Overview + quote form */}
      <section className="depth bg-white/[0.94] py-14 sm:py-20 lg:py-24" aria-labelledby={`${service.slug}-overview`}>
        <DepthArt kind="a" />
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={form ? "lg:col-span-7" : "lg:col-span-12 lg:max-w-4xl"}>
            <div data-g="heading">
              <Kicker>Αναλυτικά</Kicker>
              <h2 id={`${service.slug}-overview`} className={`mt-4 text-charcoal ${h2}`}>
                {service.title}
              </h2>
              {service.overview ? (
                <div className="mt-6 rounded-card border-l-[3px] border-brand bg-brand-soft/60 px-5 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">Σε συντομία</p>
                  <p className="mt-2 text-[15px] leading-[1.7] text-charcoal">{service.overview}</p>
                </div>
              ) : null}
              <p className="mt-5 text-[15px] leading-[1.75] text-muted sm:text-base">{service.description}</p>
            </div>

            {service.highlights?.length ? (
              <ul data-g="stagger" className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
                {service.highlights.map((h) => (
                  <li key={h.title} data-item className="rounded-card border border-charcoal/10 bg-[#f7f6f3] p-4 sm:p-6">
                    <h3 className="text-[1.05rem] font-semibold text-charcoal">{h.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{h.text}</p>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-12">
              <h3 className="text-lg font-semibold text-charcoal">Τι περιλαμβάνει</h3>
              <ul data-g="stagger" className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {service.applications.map((item) => (
                  <li key={item} data-item className="flex items-start gap-3 text-[15px] text-charcoal/80">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {service.materials?.length ? (
              <div className="mt-10">
                <h3 className="text-lg font-semibold text-charcoal">Υλικά</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.materials.map((m) => (
                    <li key={m} className="rounded-full border border-charcoal/15 px-4 py-1.5 text-[13px] font-medium text-charcoal/80">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {form ? (
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <QuoteRequestForm options={serviceSelectOptions} defaultService={service.slug} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Steps */}
      {service.process?.length ? (
        <section className="depth bg-[#f4f3f0]/[0.95] py-14 sm:py-20" aria-labelledby={`${service.slug}-steps`}>
          <DepthArt kind="b" />
          <div className="container-site">
            <div data-g="heading" className="max-w-2xl">
              <Kicker>Βήματα εργασιών</Kicker>
              <h2 id={`${service.slug}-steps`} className={`mt-4 text-charcoal ${h2}`}>
                Πώς εκτελείται η εργασία.
              </h2>
            </div>
            <ol data-g="stagger" className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-charcoal/15 lg:block" />
              {service.process.map((step, i) => (
                <li key={step} data-item className="relative flex gap-4 lg:block">
                  <span className="relative z-[1] inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white ring-8 ring-[#f4f3f0]/0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-3 text-[15px] font-medium leading-relaxed text-charcoal lg:mt-5 lg:pt-0">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Photos */}
      {gallery.length ? (
        <section className="on-dark bg-[#0d0e0f]/[0.86] py-14 text-white sm:py-20 lg:py-24" aria-labelledby={`${service.slug}-photos`}>
          <div className="container-site">
            <div data-g="heading" className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Kicker light>Φωτογραφίες</Kicker>
                <h2 id={`${service.slug}-photos`} className={`mt-4 ${h2}`}>
                  Από τα έργα μας.
                </h2>
              </div>
              <Link href="/erga" className="inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3 hover:text-brand-light">
                Όλα τα έργα <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-6">
              {gallery.map((img, i) => {
                const cell = galleryCell(gallery.length, i);
                return (
                  <figure key={img.src} data-g="clip" data-from={i % 2 ? "right" : "left"} className={cell.wrap}>
                    <div className={`group relative overflow-hidden rounded-card bg-white/5 ${cell.box}`}>
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={cell.sizes}
                        className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[13px] leading-relaxed text-white/70">{img.alt}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related projects */}
      {projects.length ? (
        <section className="depth bg-white/[0.94] py-14 sm:py-20" aria-labelledby={`${service.slug}-projects`}>
          <DepthArt kind="c" />
          <div className="container-site">
            <div data-g="heading" className="max-w-2xl">
              <Kicker>Σχετικά έργα</Kicker>
              <h2 id={`${service.slug}-projects`} className={`mt-4 text-charcoal ${h2}`}>
                Η εργασία σε πραγματικά έργα.
              </h2>
            </div>
            <RelatedProjects projects={projects} />
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      {service.faqs?.length ? (
        <section className="depth bg-[#f4f3f0]/[0.95] py-14 sm:py-20" aria-labelledby={`${service.slug}-faq`}>
          <DepthArt kind="a" />
          <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div data-g="heading" className="lg:col-span-4">
              <Kicker>Συχνές ερωτήσεις</Kicker>
              <h2 id={`${service.slug}-faq`} className={`mt-4 text-charcoal ${h2}`}>
                Ό,τι ρωτάτε συνήθως.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Δεν βρίσκετε την απάντηση;{" "}
                <Link href="/epikoinonia" className="font-semibold text-brand hover:underline">
                  Επικοινωνήστε μαζί μας
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={service.faqs} />
            </div>
          </div>
        </section>
      ) : null}

      {withCta ? <OtherServices exclude={[service.slug]} /> : null}
      {withCta ? (
        <CTASection description="Περιγράψτε μας τι χρειάζεστε. Θα επικοινωνήσουμε μαζί σας για αυτοψία και πρόταση εργασιών." />
      ) : null}
    </>
  );
}

export function OtherServices({ exclude }: { exclude: string[] }) {
  return (
    <section className="border-t border-charcoal/10 bg-white/[0.94] py-12 sm:py-14" aria-label="Άλλες υπηρεσίες">
      <div className="container-site">
        <h2 className="text-lg font-semibold text-charcoal">Άλλες υπηρεσίες</h2>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {services
            .filter((s) => !exclude.includes(s.slug))
            .map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2 text-sm font-medium text-charcoal transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  {s.shortTitle}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
