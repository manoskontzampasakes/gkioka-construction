import { DepthArt } from "@/components/shared/DepthArt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { notFound } from "next/navigation";
import { RelatedProjects } from "@/components/sections/RelatedProjects";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/data/projects";
import { createMetadata } from "@/lib/seo";
import { HomeMotion } from "@/components/home/HomeMotion";
import { JsonLd, breadcrumbSchema, businessId } from "@/lib/schema";
import { company } from "@/data/company";
import { landings } from "@/data/landing";
import { getServiceBySlug } from "@/data/services";

const textLink = "underline decoration-charcoal/25 underline-offset-4 transition hover:text-brand hover:decoration-brand";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return createMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/erga/${project.slug}`,
    image: project.coverImage,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug, 4);
  const service = getServiceBySlug(project.category);
  const guides = landings.filter((l) => l.projectSlugs.includes(project.slug));
  const gallery = project.gallery.length
    ? project.gallery
    : [{ src: project.coverImage, alt: project.coverAlt }];

  return (
    <>
      <HomeMotion />
      <JsonLd
        data={[
          {
            "@type": "CreativeWork",
            "@id": `${company.siteUrl}/erga/${project.slug}#project`,
            name: project.title,
            description: project.description,
            about: service?.title ?? project.categoryLabel,
            image: gallery.map((g) => `${company.siteUrl}${g.src}`),
            creator: { "@id": businessId },
            keywords: project.scope.join(", "),
          },
          breadcrumbSchema([
            { name: "Αρχική", path: "/" },
            { name: "Έργα", path: "/erga" },
            { name: project.title, path: `/erga/${project.slug}` },
          ]),
        ]}
      />
      <section className="depth bg-white/[0.94] pt-[76px]">
        <DepthArt kind="a" />
        <div className="container-site py-10 lg:py-14">
          <Breadcrumbs
            items={[
              { label: "Αρχική", href: "/" },
              { label: "Έργα", href: "/erga" },
              { label: project.title },
            ]}
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <div data-g="clip" data-from="left" className="relative aspect-[4/3] overflow-hidden rounded-btn">
                <Image
                  src={gallery[0]!.src}
                  alt={gallery[0]!.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
              {gallery.length > 1 ? (
                <div data-g="stagger" className="grid grid-cols-2 gap-3 sm:gap-4">
                  {gallery.slice(1).map((image, i, rest) => (
                    <div
                      data-item
                      key={image.src}
                      className={`relative overflow-hidden rounded-btn ${i === rest.length - 1 && rest.length % 2 ? "col-span-2 aspect-[4/3]" : "aspect-[3/4]"}`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 400px, 100vw"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <div data-g="panel" className="sticky top-28 rounded-btn border border-charcoal/10 bg-surface p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                  Στοιχεία έργου
                </p>
                <h1 className="mt-3 font-display text-3xl font-bold uppercase leading-[1.05] text-charcoal">
                  {project.title}
                </h1>

                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="text-muted">Κατηγορία</dt>
                    <dd className="mt-1 font-semibold text-charcoal">
                      {service ? (
                        <Link href={service.href} className={textLink}>{project.categoryLabel}</Link>
                      ) : (
                        project.categoryLabel
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Αντικείμενο εργασιών</dt>
                    <dd className="mt-2">
                      <ul className="space-y-1.5">
                        {project.scope.map((item) => (
                          <li key={item} className="flex gap-2 text-charcoal">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Περιγραφή</dt>
                    <dd className="mt-1 text-charcoal leading-relaxed">
                      {project.description}
                      <span className="mt-3 block text-muted">Τα στοιχεία του πελάτη και η τοποθεσία δεν δημοσιεύονται.</span>
                    </dd>
                  </div>
                  {guides.length ? (
                    <div>
                      <dt className="text-muted">Δείτε επίσης</dt>
                      {guides.map((g) => (
                        <dd key={g.slug} className="mt-1 font-semibold text-charcoal">
                          <Link href={`/${g.slug}`} className={textLink}>{g.label}</Link>
                        </dd>
                      ))}
                    </div>
                  ) : null}
                </dl>

                <Button asChild className="mt-8 w-full">
                  <Link href={`/epikoinonia?service=${project.category}`}>
                    Ζητήστε Προσφορά
                  </Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="depth bg-[#f4f3f0]/[0.95] section-pad">
        <DepthArt kind="b" />
        <div className="container-site">
          <div data-g="heading"><SectionHeading title="Σχετικά έργα" className="mb-0" /></div>
          <RelatedProjects projects={related} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
