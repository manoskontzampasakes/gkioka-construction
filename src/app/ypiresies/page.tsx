import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/shared/Reveal";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { homeServices } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Υπηρεσίες",
  description:
    "Ανακαινίσεις και συναφείς εργασίες: εσωτερικές διαμορφώσεις, όψεις, χρωματισμοί, επενδύσεις και εγκαταστάσεις.",
  path: "/ypiresies",
});

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate min-h-[44vh] overflow-hidden bg-charcoal pt-16 text-white sm:min-h-[52vh] sm:pt-[76px]">
        <Image
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
          alt="Εργασίες ανακαίνισης, ενδεικτική εικόνα"
          fill
          priority
          className="object-cover opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/40" />
        <div className="relative mx-auto flex min-h-[44vh] max-w-site flex-col justify-end px-4 pb-10 pt-16 sm:min-h-[52vh] sm:px-6 sm:pb-14 sm:pt-20 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: "Αρχική", href: "/" },
              { label: "Υπηρεσίες" },
            ]}
            className="mb-4 sm:mb-6"
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Υπηρεσίες
          </p>
          <h1 className="mt-3 max-w-3xl text-[clamp(1.75rem,7vw,3.75rem)] font-semibold tracking-[-0.03em]">
            Οι υπηρεσίες μας
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75 sm:mt-4 sm:text-lg">
            Κυρίως ανακαινίσεις, και οι εργασίες που συνήθως χρειάζονται για να
            ολοκληρωθεί κάθε παρέμβαση.
          </p>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="space-y-0 border-t border-charcoal/10">
            {homeServices.map((service, i) => (
              <Reveal key={service.slug} delay={Math.min(i * 40, 200)} direction="up">
                <Link
                  href={service.href}
                  className="group grid gap-6 border-b border-charcoal/10 py-8 transition md:grid-cols-12 md:items-center md:py-10"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface md:col-span-4 lg:col-span-3">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="md:col-span-6 lg:col-span-7">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-charcoal transition group-hover:text-brand sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                      {service.summary}
                    </p>
                  </div>
                  <div className="hidden md:col-span-2 md:flex md:justify-end lg:col-span-2">
                    <span className="inline-flex h-12 w-12 items-center justify-center border border-charcoal/15 text-charcoal transition group-hover:border-brand group-hover:text-brand">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
