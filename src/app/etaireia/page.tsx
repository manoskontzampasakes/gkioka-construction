import Image from "next/image";
import Link from "next/link";
import { Award, Handshake, Wrench } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureIconRow } from "@/components/sections/FeatureIconRow";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { company, processSteps } from "@/data/company";
import { homeServices } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Η Εταιρεία",
  description:
    "Γνωρίστε τη ΓΚΙΟΚΑ Ε. Construction — ανακαινίσεις και συναφείς κατασκευαστικές εργασίες με προσοχή στη λεπτομέρεια.",
  path: "/etaireia",
});

export default function AboutPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Η Εταιρεία"
        title="Ανακαινίσεις με μέτρο και προσοχή."
        description="Ασχολούμαστε κυρίως με ανακαινίσεις χώρων, καλύπτοντας και τις εργασίες που χρειάζονται για να ολοκληρωθεί κάθε παρέμβαση."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Εργασίες ανακαίνισης — ενδεικτική εικόνα"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Η Εταιρεία" },
        ]}
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Image
                src={company.logoSrc}
                alt={company.name}
                width={240}
                height={62}
                className="mb-7 h-11 w-auto object-contain"
              />
              <div className="hairline mb-5" />
              <SectionHeading
                eyebrow="Εισαγωγή"
                title={company.name}
                description={company.aboutShort}
              />
              <p className="mt-5 leading-relaxed text-muted">
                {company.philosophy}
              </p>
              <Button asChild className="mt-9">
                <Link href="/epikoinonia">Επικοινωνήστε μαζί μας</Link>
              </Button>
            </Reveal>
            <Reveal delay={100}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-btn shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                  alt="Σύγχρονη αρχιτεκτονική — ενδεικτική εικόνα"
                  fill
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FeatureIconRow
        items={[
          {
            title: "Ποιότητα",
            description: "Προσεκτική εκτέλεση και σεβασμός στις λεπτομέρειες.",
            icon: Award,
          },
          {
            title: "Αξιοπιστία",
            description: "Σαφής ενημέρωση και οργανωμένη συνεργασία.",
            icon: Handshake,
          },
          {
            title: "Προσαρμογή",
            description: "Η προσέγγιση προσαρμόζεται στις ανάγκες κάθε χώρου.",
            icon: Wrench,
          },
        ]}
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              title="Υπηρεσίες"
              description="Οι βασικές κατηγορίες εργασιών που καλύπτουμε σε μια ανακαίνιση."
              className="mb-8"
            />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service, i) => (
              <Reveal key={service.slug} delay={i * 40}>
                <Link
                  href={service.href}
                  className="block rounded-btn border border-charcoal/10 px-5 py-4 text-sm font-medium text-charcoal transition hover:border-brand hover:text-brand"
                >
                  {service.title}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink section-pad">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              light
              title="Τρόπος εργασίας"
              description="Από την επικοινωνία έως την παράδοση."
              className="mb-12"
            />
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 70}>
                <div>
                  <p className="text-sm font-bold tracking-[0.22em] text-brand">
                    {step.step}
                  </p>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/55">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
