import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/shared/Breadcrumbs";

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
    if (!titleAccent || !title.includes(titleAccent)) {
      return title;
    }
    const [before, after] = title.split(titleAccent);
    return (
      <>
        {before}
        <span className="text-gold">{titleAccent}</span>
        {after}
      </>
    );
  };

  return (
    <section
      className={`relative isolate overflow-hidden bg-charcoal ${compact ? "min-h-[52vh]" : "min-h-[88vh]"} flex items-end`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/30" />

      <div
        className={`relative z-10 mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8 ${compact ? "pb-16 pt-32" : "pb-20 pt-36 lg:pb-28"}`}
      >
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        {eyebrow ? (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={`max-w-3xl font-bold tracking-tight text-white ${compact ? "text-3xl sm:text-4xl lg:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl"} leading-[1.08]`}
        >
          {renderTitle()}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            {description}
          </p>
        ) : null}
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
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
        )}
      </div>
    </section>
  );
}
