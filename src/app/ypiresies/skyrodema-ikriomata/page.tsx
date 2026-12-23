import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { OtherServices, ServicePageContent } from "@/components/sections/ServicePageContent";
import { CTASection } from "@/components/sections/CTASection";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const concrete = getServiceBySlug("skyrodemata")!;
const scaffolding = getServiceBySlug("ikriomata")!;

export const metadata = createMetadata({
  title: "Σκαλωσιές & Σκυροδέματα στην Αθήνα",
  description:
    "Εργασίες σκυροδέματος για συμπληρωματικές κατασκευές και επισκευές, και σκαλωσιές (ικριώματα) για εργασίες όψεων στην Αθήνα. Ζητήστε προσφορά.",
  path: "/ypiresies/skyrodema-ikriomata",
  image: scaffolding.image,
});

export default function ConcreteScaffoldingPage() {
  return (
    <>
      <SplitServiceHero
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: "Σκυροδέματα & Ικριώματα" },
        ]}
        title="Σκυροδέματα & Ικριώματα"
        description="Εργασίες σκυροδέματος για συμπληρωματικές κατασκευές και ικριώματα για ασφαλείς εργασίες όψεων και εργασίες σε ύψος."
        image={scaffolding.image}
        imageAlt={scaffolding.imageAlt}
        ctaHref="/epikoinonia?service=skyrodemata"
      />

      <nav aria-label="Ενότητες σελίδας" className="sticky top-[4.25rem] z-20 border-b border-charcoal/10 bg-white/90 backdrop-blur-md sm:top-20">
        <div className="container-site flex gap-2 py-3">
          {[concrete, scaffolding].map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-charcoal/15 px-4 py-2 text-sm font-semibold text-charcoal transition hover:border-charcoal"
            >
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      <div id="skyrodemata" className="scroll-mt-36">
        <ServicePageContent service={concrete} withCta={false} />
      </div>
      <div id="ikriomata" className="scroll-mt-36 border-t border-charcoal/10">
        <ServicePageContent service={scaffolding} withCta={false} motion={false} form={false} schema={false} />
      </div>

      <OtherServices exclude={["skyrodemata", "ikriomata"]} />
      <CTASection description="Περιγράψτε μας τι χρειάζεστε. Θα επικοινωνήσουμε μαζί σας για αυτοψία και πρόταση εργασιών." />
    </>
  );
}
