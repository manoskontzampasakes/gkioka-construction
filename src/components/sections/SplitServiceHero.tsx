import Link from "@/components/shared/SiteLink";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/shared/Breadcrumbs";
import { HeroReveal } from "@/components/sections/HeroReveal";

export function SplitServiceHero({
  breadcrumbs,
  title,
  description,
  ctaHref = "/epikoinonia",
  ctaLabel = "Ζητήστε Προσφορά",
}: {
  breadcrumbs: Crumb[];
  title: string;
  description: string;
  /** Kept for callers; the hero now shows the site-wide backdrop. */
  image?: string;
  imageAlt?: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="relative isolate min-h-[52vh] overflow-hidden pt-16 text-white sm:min-h-[60vh] sm:pt-[72px]">
      {/* The site-wide photo backdrop shows through; gradients keep the text readable. */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/40" />
      <div className="relative mx-auto flex min-h-[52vh] max-w-site flex-col justify-end px-4 pb-10 pt-16 sm:min-h-[60vh] sm:px-6 sm:pb-14 sm:pt-20 lg:px-8">
        <HeroReveal>
          <div className="mb-4 [&_a]:text-white/70 [&_span]:text-white/90">
            <Breadcrumbs items={breadcrumbs} light />
          </div>
          <h1 className="max-w-3xl text-[clamp(1.75rem,6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
          <Button asChild size="lg" className="mt-7 w-full sm:mt-8 sm:w-auto">
            <Link href={ctaHref}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </HeroReveal>
      </div>
    </section>
  );
}
