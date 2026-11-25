"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { company, navLinks } from "@/data/company";
import { homeServices } from "@/data/services";
import { Button } from "@/components/ui/button";
import { formatPhoneHref, cn } from "@/lib/utils";

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
        aria-label="Κλείσιμο μενού"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 right-0 w-full max-w-sm bg-charcoal text-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <p className="text-sm font-semibold tracking-[0.16em] text-gold-light">
            ΜΕΝΟΥ
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 hover:bg-white/10"
            aria-label="Κλείσιμο"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-md px-3 py-3 text-base font-medium transition",
                    pathname === link.href
                      ? "bg-white/10 text-gold-light"
                      : "text-white hover:bg-white/5",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Υπηρεσίες
            </p>
            <ul className="mt-3 space-y-1">
              {homeServices.slice(0, 8).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    onClick={onClose}
                    className="block rounded-md px-3 py-2.5 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="border-t border-white/10 p-5 space-y-3">
          <Button asChild className="w-full" variant="outline">
            <a href={formatPhoneHref(company.phone)}>
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
          </Button>
          <Button asChild className="w-full">
            <Link href="/epikoinonia" onClick={onClose}>
              Ζητήστε Προσφορά
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
