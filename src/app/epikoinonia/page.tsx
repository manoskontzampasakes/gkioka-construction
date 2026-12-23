import { DepthArt } from "@/components/shared/DepthArt";
import { JsonLd, breadcrumbSchema, businessId } from "@/lib/schema";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { serviceSelectOptions } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { formatPhoneHref } from "@/lib/utils";
import { ContactFormWithQuery } from "./ContactFormWithQuery";
import { HomeMotion } from "@/components/home/HomeMotion";

export const metadata = createMetadata({
  title: "Προσφορά για Ανακαίνιση & Επικοινωνία",
  description:
    `Ζητήστε προσφορά για ανακαίνιση στην Αθήνα. Καλέστε τη Gjoka Construction στο ${company.phone} ή συμπληρώστε τη φόρμα με την περιοχή και τις εργασίες.`,
  path: "/epikoinonia",
});

export default function ContactPage() {
  return (
    <section className="min-h-[calc(100svh-4rem)] pt-16 sm:pt-[72px]">
      <HomeMotion />
      <JsonLd data={{ "@type": "ContactPage", name: "Επικοινωνία & Αίτημα Προσφοράς", url: `${company.siteUrl}/epikoinonia`, about: { "@id": businessId }, inLanguage: "el" }} />
      <JsonLd data={breadcrumbSchema([{ name: "Αρχική", path: "/" }, { name: "Επικοινωνία", path: "/epikoinonia" }])} />
      <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
        <div className="relative flex flex-col justify-center overflow-hidden bg-charcoal/55 px-5 py-14 text-white sm:px-10 lg:px-14 lg:py-20">
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" aria-hidden />
          <div className="hero-in relative z-10 max-w-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-light">
              Επικοινωνία
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.75rem)] font-extrabold uppercase leading-[1]">
              Επικοινωνήστε μαζί μας
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75">
              Καλέστε μας ή συμπληρώστε τη φόρμα. Θα σας απαντήσουμε για τα
              επόμενα βήματα της ανακαίνισής σας.
            </p>

            <ul className="mt-10 space-y-5">
              <li data-item className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/70">
                    Τηλέφωνο
                  </span>
                  <a
                    href={formatPhoneHref(company.phone)}
                    className="block text-lg font-semibold transition hover:text-brand-light"
                  >
                    {company.phone}
                  </a>
                  <a
                    href={formatPhoneHref(company.landline)}
                    className="mt-0.5 inline-block py-1 text-[15px] text-white/80 transition hover:text-brand-light"
                  >
                    Σταθερό: <span className="font-semibold">{company.landline}</span>
                  </a>
                </span>
              </li>
              <li data-item>
                <a
                  href={`mailto:${company.email}`}
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-white/70">
                      Email
                    </span>
                    <span className="break-all text-lg font-semibold transition group-hover:text-brand-light">
                      {company.email}
                    </span>
                  </span>
                </a>
              </li>
              <li data-item className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/70">
                    Διεύθυνση
                  </span>
                  <span className="text-lg font-semibold">{company.address}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div id="aitima" className="depth flex scroll-mt-16 items-center bg-white/[0.96] px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
          <DepthArt kind="c" />
          <div className="mx-auto w-full max-w-lg">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-charcoal">
              Ζήτηση Προσφοράς
            </h2>
            <p className="mt-2 text-sm text-muted">
              Συμπληρώστε τα στοιχεία σας και θα επικοινωνήσουμε μαζί σας.
            </p>
            <div className="mt-8">
              <ContactFormWithQuery options={serviceSelectOptions} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
