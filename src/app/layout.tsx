import type { Metadata } from "next";
import { Commissioner, Manrope } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { company } from "@/data/company";
import { homeServices, services } from "@/data/services";
import { landings } from "@/data/landing";
import { areaServed, businessId, websiteId } from "@/lib/schema";
import { RevealRoot } from "@/components/shared/RevealRoot";
import { HomeBackdrop } from "@/components/home/HomeBackdrop";
import "./globals.css";
import "./scroll-motion.css";

const commissioner = Commissioner({
  variable: "--font-display",
  subsets: ["latin", "greek"],
  display: "swap",
  // Only a few headings use it, so it must not compete with the main font and the first photo.
  preload: false,
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "greek"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: `Ανακαινίσεις Σπιτιών & Γραφείων στην Αθήνα | ${company.name}`,
    template: `%s | ${company.name}`,
  },
  description: company.aboutShort,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "el_GR",
    siteName: company.name,
  },
  icons: {
    icon: [{ url: "/icon.png?v=2", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/apple-touch-icon.png?v=2" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const business = {
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": businessId,
    name: company.name,
    alternateName: "ΓΚΙΟΚΑ Ε. Construction",
    legalName: company.registeredName,
    description: company.aboutShort,
    slogan: company.tagline,
    url: company.siteUrl,
    logo: `${company.siteUrl}${company.logoSrc}`,
    image: `${company.siteUrl}/photos/house-sea-exterior.jpg`,
    telephone: [company.phone, company.landline].map((p) => `+30${p.replace(/\s+/g, "")}`),
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.postal.street,
      addressLocality: company.postal.city,
      postalCode: company.postal.zip,
      addressRegion: company.postal.region,
      addressCountry: "GR",
    },
    geo: { "@type": "GeoCoordinates", ...company.google.geo },
    hasMap: company.google.map,
    areaServed,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    knowsAbout: [...landings.map((l) => l.serviceType), ...services.map((s) => s.title)],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Υπηρεσίες",
      itemListElement: [
        ...landings.filter((l) => l.slug !== "perioches").map((l) => ({ name: l.serviceType, description: l.seoDescription, href: `/${l.slug}` })),
        ...services.map((s) => ({ name: s.title, description: s.summary, href: s.href })),
      ].map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description, url: `${company.siteUrl}${s.href}` },
      })),
    },
  };
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: company.siteUrl,
    name: company.name,
    alternateName: ["ΓΚΙΟΚΑ Ε. Construction", "gjokaconstruction.gr"],
    inLanguage: "el",
    publisher: { "@id": businessId },
  };
  const jsonLd = { "@context": "https://schema.org", "@graph": [business, website] };

  return (
    <html lang="el" suppressHydrationWarning>
      <head>
        {/* Scroll reveals are opt-in: content stays visible if scripts never run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body
        className={`${manrope.variable} ${commissioner.variable} font-sans antialiased bg-white text-charcoal`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main" className="skip-link">
          Μετάβαση στο περιεχόμενο
        </a>
        <HomeBackdrop />
        <Navbar services={homeServices.slice(0, 8).map((s) => ({ href: s.href, label: s.shortTitle }))} />
        <main id="main" className="min-h-screen">{children}</main>
        <Footer />
        <RevealRoot />
      </body>
    </html>
  );
}
