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
    <section className="bg-white pt-[76px]">
      <div className="grid lg:grid-cols-2 min-h-[440px] lg:min-h-[560px]">
        <div className="flex flex-col justify-center bg-surface px-6 sm:px-10 lg:px-16 xl:px-20 py-14 lg:py-20">
          <Reveal direction="right" className="max-w-xl">
            <div className="mb-6 [&_ol]:text-muted [&_span]:text-charcoal">
              <Breadcrumbs items={breadcrumbs} />
            </div>
            <div className="hairline mb-5" />
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-charcoal leading-[1.1] text-balance">
              {title}
            </h1>
            <p className="mt-5 text-muted leading-relaxed text-base sm:text-lg">
              {description}
            </p>
            <Button asChild size="lg" className="mt-9">
              <Link href={ctaHref}>
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <Reveal direction="fade" delay={120} className="relative min-h-[300px] h-full lg:min-h-full overflow-hidden">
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
