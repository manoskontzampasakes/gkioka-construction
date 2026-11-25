import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/shared/Breadcrumbs";

export function SplitServiceHero({
  breadcrumbs,
  title,
  description,
  image,
  imageAlt,
  ctaHref = "/epikoinonia",
  ctaLabel = "Ζητήστε Προσφορά",
}: {
  breadcrumbs: Crumb[];
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="bg-white pt-[72px]">
      <div className="grid lg:grid-cols-2 min-h-[420px] lg:min-h-[520px]">
        <div className="flex flex-col justify-center bg-surface px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
          <div className="max-w-xl">
            <div className="mb-6 [&_ol]:text-muted [&_span]:text-charcoal">
              <Breadcrumbs items={breadcrumbs} />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-charcoal leading-tight">
              {title}
            </h1>
            <p className="mt-5 text-muted leading-relaxed text-base sm:text-lg">
              {description}
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
        <div className="relative min-h-[280px] lg:min-h-full">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
