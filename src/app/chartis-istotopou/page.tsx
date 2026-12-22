import { DepthArt } from "@/components/shared/DepthArt";
import Link from "@/components/shared/SiteLink";
import { HeroSection } from "@/components/sections/HeroSection";
import { siteIndex } from "@/data/site-index";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Χάρτης Ιστότοπου",
  description: "Όλες οι σελίδες του site της Gjoka Construction: ανακαινίσεις, υπηρεσίες, έργα και επικοινωνία.",
  path: "/chartis-istotopou",
});

export default function SiteMapPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Πλοήγηση"
        title="Χάρτης ιστότοπου"
        description="Όλες οι σελίδες του site, συγκεντρωμένες."
        breadcrumbs={[{ label: "Αρχική", href: "/" }, { label: "Χάρτης ιστότοπου" }]}
      />
      <section className="depth bg-white/[0.96] py-14 sm:py-20">
        <DepthArt kind="c" />
        <div className="container-site grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {siteIndex.map((group) => (
            <div key={group.title}>
              <h2 className="text-xl font-semibold tracking-[-0.015em] text-charcoal">{group.title}</h2>
              <ul className="mt-4 divide-y divide-charcoal/10 border-t border-charcoal/10">
                {group.pages.map((p) => (
                  <li key={p.path}>
                    <Link href={p.path} className="block py-3 text-[15px] text-charcoal/85 transition hover:text-brand">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
