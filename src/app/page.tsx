import { HomeBackdrop } from "@/components/home/HomeBackdrop";
import { HomeMotion } from "@/components/home/HomeMotion";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeServices } from "@/components/sections/HomeServices";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { CTASection } from "@/components/sections/CTASection";
import { HomeBuildToDone, HomePhotoRibbon, HomeSectors } from "@/components/home/HomeExtras";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";
import { HomeFAQ } from "@/components/home/HomeFAQ";

export const metadata = createMetadata({
  title: "Ανακαινίσεις & Κατασκευαστικές Εργασίες στην Αθήνα",
  description:
    "Ανακαινίσεις κατοικιών και επαγγελματικών χώρων στην Αθήνα: θερμομόνωση, γυψοσανίδες, μάρμαρο και μικροτσιμέντο, χρωματισμοί, υδραυλικά και ειδικές κατασκευές, με έναν συντονισμό.",
  path: "/",
});

const interactiveServices = (() => {
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
  const order = [
    "thermomonoseis",
    "gypsosanides",
    "dapeda-ependiseis",
    "chromatismoi",
    "skyrodemata",
    "ikriomata",
    "ydravlikes-egkatastaseis",
    "eidikes-kataskeves",
    "eidikes-ypiresies",
  ] as const;
  return order
    .map((slug) => bySlug[slug])
    .filter(Boolean)
    .map((s) => {
      if (s.slug === "skyrodemata") {
        return {
          ...s,
          shortTitle: "Σκυροδέματα",
        };
      }
      if (s.slug === "gypsosanides") {
        return {
          ...s,
          shortTitle: "Γυψοσανίδες & Ψευδοροφές",
        };
      }
      if (s.slug === "ydravlikes-egkatastaseis") {
        return {
          ...s,
          shortTitle: "Υδραυλικές Εγκαταστάσεις",
        };
      }
      return s;
    });
})();

export default function HomePage() {
  return (
    <>
      <HomeBackdrop />
      <HomeMotion />
      <HomeHero />
      <HomeServices services={interactiveServices} />
      <HomeSectors />
      <ProjectShowcase projects={projects} />
      <HomeBuildToDone />
      <ApproachSteps />
      <HomePhotoRibbon />
      <HomeFAQ />
      <CTASection overBackdrop />
    </>
  );
}
