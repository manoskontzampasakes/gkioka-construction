import { HomeMotion } from "@/components/home/HomeMotion";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeServices } from "@/components/sections/HomeServices";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { CTASection } from "@/components/sections/CTASection";
import { HomeBuildToDone, HomeSectors } from "@/components/home/HomeExtras";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { getProjectBySlug, type Project } from "@/data/projects";
import { createMetadata } from "@/lib/seo";
import { RenovationLinks } from "@/components/sections/RenovationLinks";
import { HomeRoom } from "@/components/home/HomeRoom";
import { roomWorks } from "@/data/room";
import { photo } from "@/data/photos";
import { HomeFAQ } from "@/components/home/HomeFAQ";

export const metadata = {
  ...createMetadata({
  title: "Ανακαινίσεις Σπιτιών & Γραφείων στην Αθήνα",
  description:
    "Ανακαίνιση σπιτιού, μπάνιου, κουζίνας, γραφείου και καταστήματος στην Αθήνα, με μία ομάδα για όλες τις εργασίες. Δείτε έργα και ζητήστε προσφορά.",
  path: "/",
}),
  // The layout's title template does not apply to its own page, so the name is added here.
  title: `Ανακαινίσεις Σπιτιών & Γραφείων στην Αθήνα | ${company.name}`,
};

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

/** Projects whose cover photo is not used elsewhere on the site, so nothing repeats. */
const showcase = [
  "grafeia-neo-ktirio",
  "paradosiaki-katoikia",
  "mpania-xtistes-kataskeves",
  "kouzina-kai-saloni",
  "eisodos-marmaro",
]
  .map(getProjectBySlug)
  .filter((p): p is Project => Boolean(p));

const room = roomWorks.map((w) => ({ ...w, src: photo(w.photo).src, alt: photo(w.photo).alt }));

export default function HomePage() {
  return (
    <>
      <HomeMotion />
      <HomeHero />
      <RenovationLinks />
      <HomeServices services={interactiveServices} />
      <HomeRoom works={room} />
      <HomeSectors />
      <ProjectShowcase projects={showcase} />
      <HomeBuildToDone />
      <ApproachSteps />
      <HomeFAQ />
      <CTASection overBackdrop />
    </>
  );
}
