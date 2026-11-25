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
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { company, processSteps, trustHighlights } from "@/data/company";
import { homeServices } from "@/data/services";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: `${company.name} | Κατασκευές, Θερμομονώσεις & Ανακαινίσεις`,
  description:
    "Θερμομονώσεις, ανακαινίσεις, επενδύσεις, χρωματισμοί και εξειδικευμένες κατασκευαστικές εργασίες με ποιότητα και συνέπεια.",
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
        eyebrow="Ολοκληρωμένες κατασκευαστικές λύσεις"
        title="Αναβαθμίζουμε τον χώρο σας."
        titleAccent="χώρο"
        description="Θερμομονώσεις, ανακαινίσεις, επενδύσεις, χρωματισμοί και εξειδικευμένες κατασκευαστικές εργασίες με ποιότητα, συνέπεια και τεχνογνωσία."
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Σύγχρονη κατοικία με αρχιτεκτονικό φωτισμό"
        primaryCta={{ href: "/ypiresies", label: "Δείτε τις Υπηρεσίες μας" }}
        secondaryCta={{ href: "/epikoinonia", label: "Ζητήστε Προσφορά" }}
      />

      <section className="bg-graphite">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustHighlights.map((item) => {
              const Icon = trustIcons[item.icon];
              return (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/55 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Υπηρεσίες"
            title="Ολοκληρωμένες λύσεις για κάθε κατασκευαστική ανάγκη."
            description="Από τη θερμομόνωση και τις εσωτερικές διαμορφώσεις έως σκυροδέματα, ικριώματα και υδραυλικά."
            className="mb-12"
          />
          <ServiceGrid services={homeServices} />
          <div className="mt-10 text-center">
            <Button asChild variant="outlineDark">
              <Link href="/ypiresies">
                Όλες οι υπηρεσίες
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                alt="Κατασκευαστικές εργασίες σε εργοτάξιο"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <div className="mb-6 inline-flex rounded-lg bg-white p-3 shadow-soft border border-charcoal/5">
                <Image
                  src={company.logoSrc}
                  alt={company.name}
                  width={220}
                  height={95}
                  className="h-auto w-[200px] sm:w-[220px] object-contain"
                />
              </div>
              <SectionHeading
                eyebrow="Η Εταιρεία"
                title={company.name}
                description={company.aboutShort}
              />
              <p className="mt-5 text-muted leading-relaxed">
                {company.philosophy}
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  {
                    title: "Ποιότητα",
                    text: "Προσοχή στη λεπτομέρεια σε κάθε στάδιο εκτέλεσης.",
                  },
                  {
                    title: "Εμπιστοσύνη",
                    text: "Σαφής επικοινωνία και οργανωμένη συνεργασία.",
                  },
                  {
                    title: "Τεχνογνωσία",
                    text: "Τεχνική προσέγγιση προσαρμοσμένη στις ανάγκες του έργου.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
                    <div>
                      <p className="font-semibold text-charcoal">{item.title}</p>
                      <p className="text-sm text-muted">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8" variant="outlineDark">
                <Link href="/etaireia">
                  Περισσότερα για εμάς
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
            <SectionHeading
              eyebrow="Έργα"
              title="Έργα που μιλούν από μόνα τους."
              description="Ενδεικτικές παρουσιάσεις εργασιών. Το περιεχόμενο σημειώνεται ως demo."
            />
            <Button asChild variant="outlineDark" className="shrink-0">
              <Link href="/erga">
                Δείτε όλα τα έργα
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Διαδικασία"
            title="Από την ιδέα στην υλοποίηση."
            description="Μια καθαρή ροή συνεργασίας από την πρώτη επικοινωνία έως την παράδοση."
            className="mb-14"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative">
                {index < processSteps.length - 1 ? (
                  <div className="hidden lg:block absolute top-6 left-[calc(100%-8px)] w-[calc(100%-24px)] h-px bg-gold/40" />
                ) : null}
                <div className="text-gold text-sm font-bold tracking-[0.2em]">
                  {step.step}
                </div>
                <h3 className="mt-3 text-xl font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
