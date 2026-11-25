import Image from "next/image";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { CTASection } from "@/components/sections/CTASection";
import type { Service } from "@/data/services";

export function ServicePageContent({ service }: { service: Service }) {
  return (
    <>
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Υπηρεσία"
                title={service.title}
                description={service.description}
              />

              {service.benefits?.length ? (
                <div className="mt-10">
                  <h3 className="text-lg font-bold text-charcoal">Οφέλη</h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.benefits.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-charcoal/8 bg-surface px-4 py-3 text-sm text-charcoal"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-10">
                <h3 className="text-lg font-bold text-charcoal">
                  Τυπικές εφαρμογές
                </h3>
                <ul className="mt-4 space-y-2">
                  {service.applications.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {service.process?.length ? (
                <div className="mt-10">
                  <h3 className="text-lg font-bold text-charcoal">Διαδικασία</h3>
                  <ol className="mt-4 space-y-4">
                    {service.process.map((step, index) => (
                      <li key={step} className="flex gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal text-xs font-bold text-gold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="pt-1 text-muted">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              {service.materials?.length ? (
                <div className="mt-10">
                  <h3 className="text-lg font-bold text-charcoal">
                    Υλικά & εφαρμογή
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {service.materials.map((item) => (
                      <li key={item} className="text-muted">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <QuoteRequestForm defaultService={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {service.gallery?.length ? (
        <section className="bg-surface py-16 lg:py-24">
          <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Ενδεικτικές φωτογραφίες"
              description="Οι εικόνες είναι ενδεικτικές και δεν παρουσιάζονται ως ολοκληρωμένα έργα της εταιρείας."
              className="mb-10"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.gallery.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {service.faqs?.length ? (
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title="Συχνές ερωτήσεις" className="mb-8" />
            <FAQAccordion items={service.faqs} />
          </div>
        </section>
      ) : null}

      <CTASection
        title={`Ζητήστε προσφορά για ${service.shortTitle.toLowerCase()}`}
      />
    </>
  );
}
