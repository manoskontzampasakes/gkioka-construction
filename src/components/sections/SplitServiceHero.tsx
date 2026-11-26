import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/shared/Breadcrumbs";
import { Reveal } from "@/components/shared/Reveal";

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
    <section className="bg-white pt-16 sm:pt-[76px]">
      <div className="grid min-h-0 lg:min-h-[560px] lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-surface px-4 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-20 xl:px-20">
          <Reveal direction="right" className="max-w-xl">
            <div className="mb-4 [&_ol]:text-muted [&_span]:text-charcoal sm:mb-6">
              <Breadcrumbs items={breadcrumbs} />
            </div>
            <div className="hairline mb-4 sm:mb-5" />
            <h1 className="text-[1.75rem] font-bold leading-[1.1] tracking-tight text-charcoal text-balance sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:mt-5 sm:text-lg">
              {description}
            </p>
            <Button asChild size="lg" className="mt-7 w-full sm:mt-9 sm:w-auto">
              <Link href={ctaHref}>
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <Reveal direction="fade" delay={120} className="relative aspect-[16/11] h-full overflow-hidden sm:aspect-auto sm:min-h-[300px] lg:min-h-full">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-premium hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-ink/10" />
        </Reveal>
      </div>
    </section>
  );
}
