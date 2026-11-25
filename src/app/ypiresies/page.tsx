import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { homeServices } from "@/data/services";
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
        title="Οι Υπηρεσίες μας"
        description="Ολοκληρωμένες κατασκευαστικές λύσεις για κατοικίες και επαγγελματικούς χώρους."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Αρχιτεκτονικές κατασκευαστικές εργασίες"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες" },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Επιλέξτε την κατηγορία που σας ενδιαφέρει"
            description="Κάθε υπηρεσία οδηγεί σε αναλυτική παρουσίαση και αίτημα προσφοράς."
            className="mb-10"
          />
          <ServiceGrid services={homeServices} />
          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <Link href="/epikoinonia">Ζητήστε Προσφορά</Link>
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
