import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, navLinks } from "@/data/company";
import { homeServices } from "@/data/services";
import { landingNav } from "@/data/landing";
import { MadeBy } from "./MadeBy";
import { Logo } from "@/components/shared/Logo";
import { formatPhoneHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-site px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-3">
            <Logo light />
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-white/70 sm:mt-4 sm:text-sm">
              {company.tagline}. Ανακαινίσεις κατοικιών και επαγγελματικών χώρων
              στην Αθήνα.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-light">
              Πλοήγηση
            </h3>
            <ul className="mt-3 space-y-1.5 sm:mt-3.5 sm:space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-white/80 transition hover:text-white sm:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-light">
              Υπηρεσίες
            </h3>
            <ul className="mt-3 space-y-1.5 sm:mt-3.5 sm:space-y-2">
              {homeServices.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-[13px] text-white/80 transition hover:text-white sm:text-sm"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/ypiresies"
                  className="text-[13px] font-medium text-brand-light transition hover:text-white sm:text-sm"
                >
                  Όλες οι υπηρεσίες
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-light">Ανακαινίσεις</h3>
            <ul className="mt-3 space-y-1.5 sm:mt-3.5 sm:space-y-2">
              {landingNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[13px] text-white/80 transition hover:text-white sm:text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-light">
              Επικοινωνία
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-white/80 sm:mt-3.5 sm:text-sm">
              <li>
                <a
                  href={formatPhoneHref(company.phone)}
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-light" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex min-w-0 items-center gap-2 break-all transition hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brand-light" />
                  {company.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-light" />
                <span>{company.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-1.5 border-t border-white/10 pt-4 text-[12px] text-white/70 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-5 sm:text-xs">
          <p>
            © {new Date().getFullYear()} {company.name}. Με επιφύλαξη παντός
            δικαιώματος.
          </p>
          <div className="flex flex-wrap gap-x-6">
            <Link
              href="/politiki-aporritou"
              className="py-2 text-white/75 underline-offset-4 transition hover:text-white hover:underline"
            >
              Πολιτική Απορρήτου
            </Link>
            <Link
              href="/chartis-istotopou"
              className="py-2 text-white/75 underline-offset-4 transition hover:text-white hover:underline"
            >
              Χάρτης ιστότοπου
            </Link>
          </div>
          <MadeBy />
        </div>
      </div>
    </footer>
  );
}
