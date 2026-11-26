import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";

export function StudyIntro() {
  return (
    <section className="bg-white section-pad">
      <div className="container-site">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6" direction="up">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface shadow-soft sm:aspect-[16/11]">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80"
                alt="Εργασίες ανακαίνισης, ενδεικτική εικόνα"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={80} direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              02
            </p>
            <h2 className="mt-3 text-[clamp(1.65rem,5vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-charcoal">
              Από τη μελέτη στην υλοποίηση
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:mt-5 sm:text-base">
              Κάθε ανακαίνιση ξεκινά με σαφή καταγραφή αναγκών και καταλήγει σε
              προσεγμένη εκτέλεση. Σχεδιάζουμε τη διαδρομή μαζί σας, με μέτρο,
              καθαρή επικοινωνία και σεβασμό στον χώρο.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">
              Από εσωτερικές διαμορφώσεις έως εργασίες όψης και εγκαταστάσεις,
              οργανώνουμε τα στάδια ώστε το αποτέλεσμα να είναι λειτουργικό και
              συνεπές.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
