import { JsonLd, breadcrumbSchema, businessId } from "@/lib/schema";
import { company } from "@/data/company";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { projects } from "@/data/projects";
import { CTASection } from "@/components/sections/CTASection";
import { createMetadata } from "@/lib/seo";
import { HomeMotion } from "@/components/home/HomeMotion";

export const metadata = createMetadata({
  title: "Έργα Ανακαίνισης: Κατοικίες & Γραφεία",
  description:
    "Δείτε φωτογραφίες από έργα της Gjoka Construction: ανακαινίσεις κατοικιών, μπάνια με χτιστές κατασκευές, γραφεία, ψευδοροφές και επενδύσεις με όψη μαρμάρου.",
  path: "/erga",
});

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Έργα"
        title="Έργα ανακαίνισης και κατασκευής"
        description="Κατοικίες, επαγγελματικοί χώροι και ξηρά δόμηση, κατά τις εργασίες και μετά την ολοκλήρωσή τους."
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα" },
        ]}
      />

      <HomeMotion />
      <JsonLd
        data={{
          "@type": "CollectionPage",
          name: "Έργα ανακαίνισης και κατασκευής",
          url: `${company.siteUrl}/erga`,
          about: { "@id": businessId },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${company.siteUrl}/erga/${p.slug}`, name: p.title })),
          },
        }}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Αρχική", path: "/" }, { name: "Έργα", path: "/erga" }])} />
      <ProjectsExplorer projects={projects} />

      <CTASection />
    </>
  );
}
