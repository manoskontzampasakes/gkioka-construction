import { JsonLd, businessId } from "@/lib/schema";
import { company } from "@/data/company";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { projects } from "@/data/projects";
import { CTASection } from "@/components/sections/CTASection";
import { createMetadata } from "@/lib/seo";
import { HomeMotion } from "@/components/home/HomeMotion";

export const metadata = createMetadata({
  title: "Έργα",
  description:
    "Φωτογραφίες από τα έργα μας: κατοικίες, επαγγελματικοί χώροι, ξηρά δόμηση, επενδύσεις και μπάνια.",
  path: "/erga",
});

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Έργα"
        title="Επιλεγμένα έργα"
        description="Κατοικίες, επαγγελματικοί χώροι και ξηρά δόμηση, κατά την κατασκευή και μετά την παράδοση."
        image="/photos/showroom-mezzanine.jpg"
        imageAlt="Πατάρι εκθεσιακού χώρου με γυάλινο κιγκλίδωμα"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα" },
        ]}
      />

      <HomeMotion />
      <JsonLd
        data={{
          "@type": "CollectionPage",
          name: "Επιλεγμένα έργα",
          url: `${company.siteUrl}/erga`,
          about: { "@id": businessId },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${company.siteUrl}/erga/${p.slug}`, name: p.title })),
          },
        }}
      />
      <ProjectsExplorer projects={projects} />

      <CTASection />
    </>
  );
}
