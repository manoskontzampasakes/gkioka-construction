import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Έργα",
  description:
    "Ενδεικτικό portfolio κατασκευαστικών εργασιών. Το περιεχόμενο σημειώνεται ως demo μέχρι να προστεθούν πραγματικά έργα.",
  path: "/erga",
});

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Portfolio"
        title="Έργα που μιλούν από μόνα τους."
        description="Ενδεικτικές παρουσιάσεις κατηγοριών εργασιών. Όλα τα έργα σε αυτή τη σελίδα είναι demo περιεχόμενο."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Αρχιτεκτονικό έργο — ενδεικτική φωτογραφία"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα" },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-lg border border-gold/30 bg-surface px-4 py-3 text-sm text-charcoal">
            <strong className="text-gold">Σημείωση:</strong> Οι παρουσιάσεις
            έργων είναι ενδεικτικές (demo) και δεν αντιπροσωπεύουν ολοκληρωμένα
            πραγματικά έργα της εταιρείας.
          </div>
          <SectionHeading
            title="Επιλεγμένες παρουσιάσεις"
            description="Φιλτράρετε ανά κατηγορία υπηρεσίας."
            className="mb-10"
          />
          <ProjectGallery />
        </div>
      </section>

      <CTASection />
    </>
  );
}
