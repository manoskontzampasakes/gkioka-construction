import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/shared/Breadcrumbs";
import { HeroReveal } from "@/components/sections/HeroReveal";

export function HeroSection({
  eyebrow,
  title,
  titleAccent,
  description,
  image,
  imageAlt,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  image: string;
  imageAlt: string;
  breadcrumbs?: Crumb[];
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  compact?: boolean;
}) {
  const renderTitle = () => {
    if (!titleAccent || !title.includes(titleAccent)) return title;
    const [before, after] = title.split(titleAccent);
    return (
      <>
        {before}
        <span className="text-brand">{titleAccent}</span>
        {after}
      </>
    );
  };

  return (
    <section
      className={`relative isolate flex items-end overflow-hidden bg-charcoal ${compact ? "min-h-[48vh]" : "min-h-[86vh]"}`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/75 to-charcoal/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/35" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-brand via-brand/50 to-transparent" />

      <div
        className={`relative z-10 mx-auto w-full max-w-cinematic px-4 sm:px-6 lg:px-10 ${compact ? "pb-14 pt-28" : "pb-20 pt-36 lg:pb-28"}`}
      >
        {breadcrumbs ? (
          <HeroReveal>
            <Breadcrumbs items={breadcrumbs} light />
          </HeroReveal>
        ) : null}
        {eyebrow ? (
          <HeroReveal delay={60}>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              {eyebrow}
            </p>
          </HeroReveal>
        ) : null}
        <HeroReveal delay={120}>
          <h1
            className={`max-w-3xl font-semibold tracking-[-0.03em] text-white text-balance ${compact ? "text-3xl sm:text-4xl lg:text-5xl" : "text-4xl sm:text-5xl lg:text-[3.6rem]"} leading-[1.08]`}
          >
            {renderTitle()}
          </h1>
        </HeroReveal>
        {description ? (
          <HeroReveal delay={200}>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">
              {description}
            </p>
          </HeroReveal>
        ) : null}
        {(primaryCta || secondaryCta) && (
          <HeroReveal delay={280}>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              {primaryCta ? (
                <Button asChild size="lg">
                  <Link href={primaryCta.href}>
                    {primaryCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : null}
              {secondaryCta ? (
                <Button asChild variant="outline" size="lg">
                  <Link href={secondaryCta.href}>
                    <ClipboardList className="h-4 w-4" />
                    {secondaryCta.label}
                  </Link>
                </Button>
              ) : null}
            </div>
          </HeroReveal>
        )}
      </div>
    </section>
  );
}
