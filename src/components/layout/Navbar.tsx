"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { company, navLinks } from "@/data/company";
import { homeServices } from "@/data/services";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { MobileNavigation } from "./MobileNavigation";
import { cn, formatPhoneHref } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const solid = scrolled || pathname !== "/";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "bg-charcoal/95 backdrop-blur-md border-b border-white/10 shadow-soft"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-site items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo light size="default" />

          <nav className="hidden lg:flex items-center gap-1" aria-label="Κύρια πλοήγηση">
            {navLinks.map((link) => {
              if ("hasDropdown" in link && link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition",
                        pathname.startsWith("/ypiresies")
                          ? "text-gold-light"
                          : "text-white/85 hover:text-white",
                      )}
                      aria-expanded={servicesOpen}
                    >
                      {link.label}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </Link>
                    {servicesOpen ? (
                      <div className="absolute left-0 top-full pt-2">
                        <div className="w-[320px] rounded-xl border border-white/10 bg-graphite p-2 shadow-card">
                          {homeServices.slice(0, 8).map((service) => (
                            <Link
                              key={service.slug}
                              href={service.href}
                              className="block rounded-lg px-3 py-2.5 text-sm text-white/85 hover:bg-white/5 hover:text-gold-light"
                            >
                              {service.shortTitle}
                            </Link>
                          ))}
                          <Link
                            href="/ypiresies"
                            className="mt-1 block rounded-lg px-3 py-2.5 text-sm font-semibold text-gold"
                          >
                            Όλες οι υπηρεσίες →
                          </Link>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition",
                    pathname === link.href
                      ? "text-gold-light"
                      : "text-white/85 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden md:inline-flex border-gold/60 text-white hover:bg-gold hover:text-charcoal hover:border-gold"
            >
              <a href={formatPhoneHref(company.phone)}>
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
            </Button>
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href="/epikoinonia">Προσφορά</Link>
            </Button>
            <button
              type="button"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white"
              onClick={() => setMobileOpen(true)}
              aria-label="Άνοιγμα μενού"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
