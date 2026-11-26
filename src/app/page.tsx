import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  HardHat,
  Leaf,
  Shield,
} from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CTASection } from "@/components/sections/CTASection";
import { FeatureIconRow } from "@/components/sections/FeatureIconRow";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { company, processSteps, trustHighlights } from "@/data/company";
import { homeServices } from "@/data/services";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: `${company.name} | Ανακαινίσεις & Κατασκευαστικές Εργασίες`,
  description:
    "Ολοκληρωμένες κατασκευαστικές λύσεις, ανακαινίσεις και τεχνικές εφαρμογές με έμφαση στην ποιότητα, τη λεπτομέρεια και την αξιοπιστία.",
  path: "/",
});

const trustIcons = {
  shield: Shield,
  hardhat: HardHat,
  calendar: Calendar,
  leaf: Leaf,
};

export default function HomePage() {
  return (
    <>
      <HeroSection
        eyebrow="ΓΚΙΟΚΑ Ε. Construction"
        title="Αναβαθμίζουμε τον χώρο σας."
        description="Ολοκληρωμένες κατασκευαστικές λύσεις, ανακαινίσεις και τεχνικές εφαρμογές με έμφαση στην ποιότητα, τη λεπτομέρεια και την αξιοπιστία."
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Σύγχρονη κατοικία — ενδεικτική εικόνα"
        primaryCta={{ href: "/ypiresies", label: "Δείτε τις υπηρεσίες μας" }}
        secondaryCta={{ href: "/epikoinonia", label: "Ζητήστε προσφορά" }}
      />

      <FeatureIconRow
        items={trustHighlights.map((item) => ({
          title: item.title,
          description: item.description,
          icon: trustIcons[item.icon],
        }))}
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Υπηρεσίες"
              title="Ό,τι χρειάζεται μια ανακαίνιση."
              description="Από εσωτερικές διαμορφώσεις και χρωματισμούς έως εργασίες όψης και εγκαταστάσεις — ανάλογα με τις ανάγκες του χώρου."
              className="mb-12"
            />
          </Reveal>
          <Reveal delay={100} direction="up">
            <ServiceGrid services={homeServices} />
          </Reveal>
          <div className="mt-12 text-center">
            <Button asChild variant="outlineDark">
              <Link href="/ypiresies">
                Όλες οι υπηρεσίες
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-surface section-pad">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal direction="right" className="relative order-2 aspect-[4/5] overflow-hidden rounded-btn shadow-card lg:order-1">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                alt="Εργασίες ανακαίνισης — ενδεικτική εικόνα"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal direction="left" delay={120} className="order-1 lg:order-2">
              <Image
                src={company.logoSrc}
                alt={company.name}
                width={260}
                height={66}
                className="mb-7 h-11 w-auto object-contain"
              />
              <SectionHeading
                eyebrow="Η Εταιρεία"
                title={company.name}
                description={company.aboutShort}
              />
              <p className="mt-5 leading-relaxed text-muted">
                {company.philosophy}
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  {
                    title: "Ποιότητα",
                    text: "Προσοχή στη λεπτομέρεια σε κάθε στάδιο της ανακαίνισης.",
                  },
                  {
                    title: "Εμπιστοσύνη",
                    text: "Σαφής επικοινωνία και οργανωμένη συνεργασία.",
                  },
                  {
                    title: "Προσαρμογή",
                    text: "Η προσέγγιση προσαρμόζεται στις ανάγκες κάθε χώρου.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                    <div>
                      <p className="font-semibold text-charcoal">{item.title}</p>
                      <p className="text-sm text-muted">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-9" variant="outlineDark">
                <Link href="/etaireia">
                  Περισσότερα για εμάς
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Έργα"
                title="Ενδεικτικές παρουσιάσεις."
                description="Παραδείγματα κατηγοριών εργασιών. Το περιεχόμενο σημειώνεται ως demo."
              />
            </Reveal>
            <Button asChild variant="outlineDark" className="shrink-0">
              <Link href="/erga">
                Δείτε όλα τα έργα
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((project, i) => (
              <Reveal key={project.slug} delay={i * 90} direction="up">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface section-pad">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow="Διαδικασία"
              title="Από την πρώτη συζήτηση έως την παράδοση."
              description="Μια καθαρή ροή συνεργασίας για κάθε παρέμβαση."
              className="mb-14"
            />
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 100} direction="up">
                <div className="relative">
                  {index < processSteps.length - 1 ? (
                    <div className="absolute left-[calc(100%-4px)] top-5 hidden h-px w-[calc(100%-16px)] bg-brand/25 lg:block" />
                  ) : null}
                  <div className="text-sm font-bold tracking-[0.22em] text-brand">
                    {step.step}
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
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
