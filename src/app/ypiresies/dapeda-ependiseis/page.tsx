import Image from "next/image";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("dapeda-ependiseis")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function FlooringPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Δάπεδα & Επενδύσεις"
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: service.shortTitle },
        ]}
        primaryCta={{
          href: "/epikoinonia?service=dapeda-ependiseis",
          label: "Ζητήστε Προσφορά",
        }}
      />
      <ServicePageContent service={service} />

      <section className="bg-white pb-20">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Ενδεικτική σύγκριση πριν / μετά"
            description="Οι εικόνες είναι demo και δεν αντιστοιχούν σε πραγματικό έργο της εταιρείας."
            className="mb-8"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
                alt="Ενδεικτική εικόνα πριν — demo"
                fill
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-semibold text-white">
                Πριν · Demo
              </span>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80"
                alt="Ενδεικτική εικόνα μετά — demo"
                fill
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-charcoal">
                Μετά · Demo
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
