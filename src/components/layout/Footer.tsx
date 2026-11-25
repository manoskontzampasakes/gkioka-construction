import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, navLinks } from "@/data/company";
import { homeServices } from "@/data/services";
import { Logo } from "@/components/shared/Logo";
import { formatPhoneHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {company.aboutShort}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Πλοήγηση
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Υπηρεσίες
            </h3>
            <ul className="mt-4 space-y-2.5">
              {homeServices.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/70 hover:text-white transition"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Επικοινωνία
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={formatPhoneHref(company.phone)}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-brand" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand" />
                  {company.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-brand shrink-0" />
                <span>{company.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} {company.name}. Με επιφύλαξη παντός
            δικαιώματος.
          </p>
          <p>Τα στοιχεία επικοινωνίας είναι ρυθμιζόμενα.</p>
        </div>
      </div>
    </footer>
  );
}
