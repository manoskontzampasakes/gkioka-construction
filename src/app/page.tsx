import { HomeHero } from "@/components/sections/HomeHero";
import { StudyIntro } from "@/components/sections/StudyIntro";
import { IconServices } from "@/components/sections/IconServices";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { CTASection } from "@/components/sections/CTASection";
import { company } from "@/data/company";
import { homeServices } from "@/data/services";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: `${company.name} | Ανακαινίσεις & Κατασκευαστικές Εργασίες`,
  description:
    "Ολοκληρωμένες κατασκευαστικές λύσεις με έμφαση στην ποιότητα, τη λεπτομέρεια και την αξιοπιστία.",
  path: "/",
});

/** Curated interactive list matching the mockups. */
const interactiveServices = (() => {
  const bySlug = Object.fromEntries(homeServices.map((s) => [s.slug, s]));
  const order = [
    "thermomonoseis",
    "gypsosanides",
    "dapeda-ependiseis",
    "chromatismoi",
    "skyrodemata",
    "ydravlikes-egkatastaseis",
    "eidikes-kataskeves",
  ] as const;
  return order
    .map((slug) => bySlug[slug])
    .filter(Boolean)
    .map((s) =>
      s.slug === "skyrodemata"
        ? {
            ...s,
            shortTitle: "Σκυροδέματα & Ικριώματα",
            title: "Σκυροδέματα & Ικριώματα",
          }
        : s,
    );
})();

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StudyIntro />
      <IconServices services={interactiveServices} />
      <ProjectShowcase projects={projects} />
      <ApproachSteps />
      <CTASection />
    </>
  );
}
