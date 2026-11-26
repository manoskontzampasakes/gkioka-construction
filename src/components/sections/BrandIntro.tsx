"use client";

import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";

export function BrandIntro() {
  return (
    <section className="relative overflow-hidden bg-surface section-pad">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="container-site relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal direction="up">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                Η εταιρεία
              </p>
              <h2 className="mt-3 text-[clamp(1.65rem,6vw,3.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:mt-4">
                Κατασκευαστική ακρίβεια με αρχιτεκτονική αίσθηση.
              </h2>
            </Reveal>
            <Reveal delay={100} direction="up">
              <p className="mt-4 text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-lg">
                Η ΓΚΙΟΚΑ Ε. Construction εστιάζει σε ανακαινίσεις και συναφείς
                κατασκευαστικές εργασίες. Κάθε παρέμβαση σχεδιάζεται με μέτρο,
                καθαρή επικοινωνία, προσεγμένη εκτέλεση και σεβασμό στον χώρο.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80} direction="up">
              <div className="relative aspect-[16/11] overflow-hidden bg-graphite">
                <Image
                  src="https://images.unsplash.com/photo-1487958449943-2429e8be8624?auto=format&fit=crop&w=1800&q=80"
                  alt="Αρχιτεκτονική όψη σύγχρονου κτιρίου, ενδεικτική εικόνα"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-[1.4s] ease-premium hover:scale-[1.04]"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-charcoal/50 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
