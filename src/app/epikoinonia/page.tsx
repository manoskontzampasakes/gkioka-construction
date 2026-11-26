import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { company } from "@/data/company";
import { createMetadata } from "@/lib/seo";
import { formatPhoneHref } from "@/lib/utils";
import { ContactFormWithQuery } from "./ContactFormWithQuery";

export const metadata = createMetadata({
  title: "Επικοινωνία & Αίτημα Προσφοράς",
  description:
    "Επικοινωνήστε με τη ΓΚΙΟΚΑ Ε. Construction ή υποβάλετε αίτημα προσφοράς για την ανακαίνισή σας.",
  path: "/epikoinonia",
});

export default function ContactPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Επικοινωνία"
        title="Ας μιλήσουμε για τον χώρο σας."
        description="Καλέστε μας ή συμπληρώστε τη φόρμα — θα σας απαντήσουμε για τα επόμενα βήματα."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Εσωτερικός χώρος — ενδεικτική εικόνα"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Επικοινωνία" },
        ]}
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="space-y-8 lg:col-span-4">
              <SectionHeading
                title="Στοιχεία επικοινωνίας"
                description="Επιλέξτε τον τρόπο που σας βολεύει."
              />

              <ul className="space-y-5">
                <li>
                  <a
                    href={formatPhoneHref(company.phone)}
                    className="group flex gap-3"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-btn border border-brand/35 text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-muted">
                        Τηλέφωνο
                      </span>
                      <span className="font-semibold text-charcoal transition group-hover:text-brand">
                        {company.phone}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${company.email}`}
                    className="group flex gap-3"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-btn border border-brand/35 text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-muted">
                        Email
                      </span>
                      <span className="font-semibold text-charcoal transition group-hover:text-brand">
                        {company.email}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-btn border border-brand/35 text-brand">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted">
                      Διεύθυνση
                    </span>
                    <span className="font-semibold text-charcoal">
                      {company.address}
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-btn border border-brand/35 text-brand">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted">
                      Ώρες λειτουργίας
                    </span>
                    <ul className="mt-1 space-y-1 text-sm text-charcoal">
                      {company.hours.map((h) => (
                        <li key={h.days}>
                          <span className="font-medium">{h.days}:</span>{" "}
                          {h.time}
                        </li>
                      ))}
                    </ul>
                  </span>
                </li>
              </ul>

              <div className="overflow-hidden rounded-btn border border-charcoal/10">
                <iframe
                  title="Χάρτης τοποθεσίας"
                  src={company.mapEmbedUrl}
                  className="h-56 w-full"
                  loading="lazy"
                />
                <a
                  href={company.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-surface px-4 py-2.5 text-xs text-muted transition hover:text-brand"
                >
                  Άνοιγμα στο OpenStreetMap →
                </a>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-8">
              <ContactFormWithQuery />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
