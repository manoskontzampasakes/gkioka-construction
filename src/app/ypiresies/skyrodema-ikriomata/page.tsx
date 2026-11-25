import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const concrete = getServiceBySlug("skyrodemata")!;
const scaffolding = getServiceBySlug("ikriomata")!;

export const metadata = createMetadata({
  title: "Σκυροδέματα & Ικριώματα | ΓΚΙΟΚΑ Ε. Construction",
  description:
    "Εργασίες σκυροδέματος και ικριωμάτων με οργανωμένη τεχνική εκτέλεση. Ζητήστε προσφορά.",
  path: "/ypiresies/skyrodema-ikriomata",
});

export default function ConcreteScaffoldingPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Κατασκευαστικές εργασίες"
        title="Σκυροδέματα & Ικριώματα"
        description="Δύο διακριτές υπηρεσίες με έμφαση στην οργάνωση εργοταξίου, την τεχνική διαδικασία και την ασφαλή εκτέλεση."
        image={scaffolding.image}
        imageAlt="Ικριώματα και κατασκευαστικές εργασίες"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: "Σκυροδέματα & Ικριώματα" },
        ]}
      />

      <section id="skyrodemata" className="bg-white py-16 lg:py-24 scroll-mt-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={concrete.image}
                alt={concrete.imageAlt}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="01"
                title={concrete.title}
                description={concrete.description}
              />
              <ul className="mt-6 space-y-2">
                {concrete.applications.map((item) => (
                  <li key={item} className="text-muted">
                    • {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                Η έμφαση δίνεται στην οργανωμένη προετοιμασία και την τεχνική
                εκτέλεση — χωρίς μη τεκμηριωμένους ισχυρισμούς πιστοποιήσεων.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="ikriomata" className="bg-surface py-16 lg:py-24 scroll-mt-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="lg:order-2 relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={scaffolding.image}
                alt={scaffolding.imageAlt}
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:order-1">
              <SectionHeading
                eyebrow="02"
                title={scaffolding.title}
                description={scaffolding.description}
              />
              <ul className="mt-6 space-y-2">
                {scaffolding.applications.map((item) => (
                  <li key={item} className="text-muted">
                    • {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8" variant="outlineDark">
                <Link href="/epikoinonia?service=ikriomata">Ζητήστε Προσφορά</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <QuoteRequestForm defaultService="skyrodemata" />
        </div>
      </section>

      <CTASection />
    </>
  );
}
