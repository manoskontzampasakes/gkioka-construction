import { HeroSection } from "@/components/sections/HeroSection";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("gypsosanides")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function DrywallPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Γυψοσανίδες & Ψευδοροφές"
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: service.shortTitle },
        ]}
        primaryCta={{ href: "/epikoinonia?service=gypsosanides", label: "Ζητήστε Προσφορά" }}
      />
      <ServicePageContent service={service} />
    </>
  );
}
