import { HeroSection } from "@/components/sections/HeroSection";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("chromatismoi")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function PaintingPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Ελαιοχρωματισμοί"
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: service.shortTitle },
        ]}
        primaryCta={{ href: "/epikoinonia?service=chromatismoi", label: "Ζητήστε Προσφορά" }}
      />
      <ServicePageContent service={service} />
    </>
  );
}
