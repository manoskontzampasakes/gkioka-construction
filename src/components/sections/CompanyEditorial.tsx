"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { Reveal } from "@/components/shared/Reveal";

export function CompanyEditorial() {
  return (
    <section className="bg-surface section-pad">
      <div className="container-site">
        <div className="grid items-stretch gap-0 overflow-hidden bg-white lg:grid-cols-2">
          <Reveal direction="left" className="relative min-h-[320px] lg:min-h-full">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
                alt="Κατασκευαστική λεπτομέρεια — ενδεικτική εικόνα"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80} direction="up">
            <div className="flex h-full flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
              <Image
                src={company.logoSrc}
                alt={company.name}
                width={220}
                height={74}
                className="h-12 w-auto object-contain object-left"
              />
              <h2 className="mt-8 text-[clamp(1.7rem,3vw,2.5rem)] font-semibold tracking-[-0.02em] text-charcoal">
                Επαγγελματική ανακαίνιση με σαφή λόγο.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                {company.aboutShort}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {company.philosophy}
              </p>
              <Link
                href="/etaireia"
                className="mt-8 inline-flex w-fit items-center gap-2 border-b border-charcoal/20 pb-1 text-sm font-semibold text-charcoal transition hover:border-brand hover:text-brand"
              >
                Γνωρίστε την εταιρεία
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
