import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Υπηρεσίες",
  description:
    "Θερμομονώσεις, γυψοσανίδες, επενδύσεις, χρωματισμοί, σκυροδέματα, ικριώματα, υδραυλικά και εξειδικευμένες κατασκευές.",
  path: "/ypiresies",
});

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Υπηρεσίες"
        title="Ολοκληρωμένες κατασκευαστικές λύσεις."
        description="Εννέα κατηγορίες δραστηριοτήτων για κατοικίες και επαγγελματικούς χώρους."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Αρχιτεκτονικές κατασκευαστικές εργασίες"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες" },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeading
            title="Όλες οι δραστηριότητες"
            description="Κάθε υπηρεσία διαθέτει αναλυτική παρουσίαση και φόρμα αιτήματος προσφοράς."
          />

          {services.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              className="grid gap-8 lg:grid-cols-12 items-center scroll-mt-28"
            >
              <div
                className={`relative aspect-[16/11] overflow-hidden rounded-xl lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-charcoal">
                  {service.title}
                </h2>
                <p className="mt-4 text-muted leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-charcoal">
                    Τυπικές εφαρμογές
                  </p>
                  <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                    {service.applications.slice(0, 4).map((app) => (
                      <li key={app} className="text-sm text-muted">
                        • {app}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href={service.href.includes("#") ? service.href.split("#")[0]! : service.href}>
                      Περισσότερα
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outlineDark">
                    <Link href={`/epikoinonia?service=${service.slug}`}>
                      Ζητήστε Προσφορά
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
