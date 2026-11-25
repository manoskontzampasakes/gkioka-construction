import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/data/projects";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return createMetadata({
    title: `${project.title} (Demo)`,
    description: project.summary,
    path: `/erga/${project.slug}`,
    image: project.coverImage,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug);

  return (
    <>
      <HeroSection
        compact
        eyebrow={project.categoryLabel}
        title={project.title}
        description={project.summary}
        image={project.coverImage}
        imageAlt={project.coverAlt}
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα", href: "/erga" },
          { label: project.title },
        ]}
        primaryCta={{ href: "/epikoinonia", label: "Ζητήστε Προσφορά" }}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-lg border border-gold/30 bg-surface px-4 py-3 text-sm">
            Αυτό είναι <strong>demo περιεχόμενο</strong> για παρουσίαση της
            δομής σελίδας έργου. Δεν αντιπροσωπεύει ολοκληρωμένο πραγματικό έργο
            της εταιρείας.
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading title="Περιγραφή" />
              <p className="mt-4 text-muted leading-relaxed">
                {project.description}
              </p>

              <h3 className="mt-10 text-lg font-bold text-charcoal">
                Αντικείμενο εργασιών
              </h3>
              <ul className="mt-4 space-y-2">
                {project.scope.map((item) => (
                  <li key={item} className="flex gap-3 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {project.location ? (
                <p className="mt-8 text-sm text-muted">
                  Τοποθεσία:{" "}
                  <span className="font-medium text-charcoal">
                    {project.location}
                  </span>
                </p>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-charcoal/10 bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Κατηγορία
                </p>
                <p className="mt-2 text-lg font-bold text-charcoal">
                  {project.categoryLabel}
                </p>
                <Button asChild className="mt-6 w-full">
                  <Link href={`/epikoinonia?service=${project.category}`}>
                    Ζητήστε παρόμοια προσφορά
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((image) => (
              <div
                key={image.src}
                className="relative aspect-[4/3] overflow-hidden rounded-xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {project.beforeAfter ? (
            <div className="mt-14">
              <SectionHeading
                title="Πριν / Μετά"
                description="Ενδεικτικές εικόνες demo."
                className="mb-6"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={project.beforeAfter.before.src}
                    alt={project.beforeAfter.before.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={project.beforeAfter.after.src}
                    alt={project.beforeAfter.after.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Σχετικές παρουσιάσεις" className="mb-8" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
