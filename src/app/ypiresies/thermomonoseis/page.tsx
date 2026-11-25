import {
  Home,
  Paintbrush,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { FeatureIconRow } from "@/components/sections/FeatureIconRow";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("thermomonoseis")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function ThermalInsulationPage() {
  return (
    <>
      <SplitServiceHero
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: service.shortTitle },
        ]}
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        ctaHref="/epikoinonia?service=thermomonoseis"
      />
      <FeatureIconRow
        items={[
          { title: "Εργασίες όψης", icon: Home },
          { title: "Προετοιμασία επιφανειών", icon: ShieldCheck },
          { title: "Ανανέωση εμφάνισης", icon: Paintbrush },
          { title: "Προσεγμένη εφαρμογή", icon: Layers },
        ]}
      />
      <ServicePageContent service={service} />
    </>
  );
}
