import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Έργα",
  description:
    "Ενδεικτικές παρουσιάσεις εργασιών ανακαίνισης. Το περιεχόμενο σημειώνεται ως demo.",
  path: "/erga",
});

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Portfolio"
        title="Ενδεικτικές παρουσιάσεις"
        description="Παραδείγματα κατηγοριών εργασιών ανακαίνισης. Όλα τα έργα σε αυτή τη σελίδα είναι demo περιεχόμενο."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Ενδεικτική φωτογραφία χώρου"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα" },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-lg border border-brand/25 bg-brand-soft px-4 py-3 text-sm text-charcoal">
            <strong className="text-brand">Σημείωση:</strong> Οι παρουσιάσεις
            είναι ενδεικτικές (demo) και δεν αντιπροσωπεύουν ολοκληρωμένα
            πραγματικά έργα της εταιρείας.
          </div>
          <SectionHeading
            title="Κατηγορίες εργασιών"
            description="Φιλτράρετε ανά είδος παρέμβασης."
            className="mb-8"
          />
          <ProjectGallery />
        </div>
      </section>

      <CTASection />
    </>
  );
}
