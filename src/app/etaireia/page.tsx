import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { company, processSteps } from "@/data/company";
import { homeServices } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Η Εταιρεία",
  description:
    "Γνωρίστε τη ΓΚΙΟΚΑ Ε. Construction — ποιότητα, αξιοπιστία και τεχνική προσέγγιση σε κάθε έργο.",
  path: "/etaireia",
});

export default function AboutPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Η Εταιρεία"
        title="Η ποιότητα βρίσκεται σε κάθε λεπτομέρεια."
        description="Επαγγελματική παρουσίαση της εταιρείας χωρίς επινοημένους ισχυρισμούς ιστορίας ή μεγέθους."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Κατασκευαστικές εργασίες"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Η Εταιρεία" },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <SectionHeading
                eyebrow="Εισαγωγή"
                title={company.name}
                description={company.aboutShort}
              />
              <p className="mt-5 text-muted leading-relaxed">
                {company.philosophy}
              </p>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                alt="Οργανωμένο κατασκευαστικό εργοτάξιο"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Φιλοσοφία εργασίας"
            description="Τρεις πυλώνες που καθορίζουν τον τρόπο συνεργασίας μας."
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Ποιότητα",
                text: "Προσεκτική εκτέλεση και σεβασμός στις λεπτομέρειες κάθε χώρου.",
              },
              {
                title: "Αξιοπιστία",
                text: "Σαφής ενημέρωση, οργανωμένος σχεδιασμός και συνέπεια στη συνεργασία.",
              },
              {
                title: "Τεχνική προσέγγιση",
                text: "Κάθε έργο αξιολογείται με βάση τις πραγματικές τεχνικές του ανάγκες.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-charcoal/8 bg-white p-7 shadow-soft"
              >
                <div className="h-1 w-10 bg-gold" />
                <h3 className="mt-5 text-xl font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Υπηρεσίες"
            description="Οι βασικές κατηγορίες δραστηριοτήτων της εταιρείας."
            className="mb-10"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="rounded-lg border border-charcoal/10 px-5 py-4 text-sm font-medium text-charcoal transition hover:border-gold hover:text-gold"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            title="Τρόπος εργασίας"
            description="Από την επικοινωνία έως την παράδοση."
            className="mb-12"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step}>
                <p className="text-gold text-sm font-bold tracking-[0.2em]">
                  {step.step}
                </p>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-white/60">{step.description}</p>
              </div>
            ))}
          </div>
          <Button asChild className="mt-12">
            <Link href="/epikoinonia">Επικοινωνήστε μαζί μας</Link>
          </Button>
        </div>
      </section>

      <CTASection />
    </>
  );
}
