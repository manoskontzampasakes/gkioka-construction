import Image from "next/image";
import Link from "next/link";
import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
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
      <SplitServiceHero
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: "Σκυροδέματα & Ικριώματα" },
        ]}
        title="Σκυροδέματα & Ικριώματα"
        description="Δύο διακριτές υπηρεσίες με έμφαση στην οργάνωση εργοταξίου, την τεχνική διαδικασία και την ασφαλή εκτέλεση."
        image={scaffolding.image}
        imageAlt="Ικριώματα και κατασκευαστικές εργασίες"
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { service: concrete, id: "skyrodemata" },
              { service: scaffolding, id: "ikriomata" },
            ].map(({ service, id }) => (
              <article
                key={id}
                id={id}
                className="overflow-hidden rounded-lg border border-charcoal/10 bg-surface scroll-mt-24"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-charcoal">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-muted leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {service.applications.map((item) => (
                      <li key={item} className="text-sm text-muted">
                        • {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-6">
                    <Link href={`/epikoinonia?service=${service.slug}`}>
                      Ζητήστε Προσφορά
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Αίτημα προσφοράς"
            description="Περιγράψτε τις ανάγκες του έργου σας."
            className="mb-8"
          />
          <QuoteRequestForm defaultService="skyrodemata" />
        </div>
      </section>

      <CTASection />
    </>
  );
}
