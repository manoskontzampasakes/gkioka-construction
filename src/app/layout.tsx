import type { Metadata } from "next";
import { Commissioner, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { businessId } from "@/lib/schema";
import { RevealRoot } from "@/components/shared/RevealRoot";
import { HomeBackdrop } from "@/components/home/HomeBackdrop";
import "./globals.css";

const commissioner = Commissioner({
  variable: "--font-display",
  subsets: ["latin", "greek"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "greek"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: `Ανακαινίσεις & Κατασκευαστικές Εργασίες στην Αθήνα | ${company.name}`,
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
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": businessId,
    name: company.name,
    alternateName: "ΓΚΙΟΚΑ Ε. Construction",
    description: company.aboutShort,
    slogan: company.tagline,
    url: company.siteUrl,
    logo: `${company.siteUrl}${company.logoSrc}`,
    image: `${company.siteUrl}/photos/house-sea-exterior.jpg`,
    telephone: company.phone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.address,
      addressCountry: "GR",
    },
    areaServed: { "@type": "City", name: "Αθήνα" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    knowsAbout: services.map((s) => s.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Υπηρεσίες",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          url: `${company.siteUrl}${s.href}`,
        },
      })),
    },
  };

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
        <Navbar />
        <main id="main" className="min-h-screen">{children}</main>
        <Footer />
        <Toaster richColors position="top-center" />
        <RevealRoot />
      </body>
    </html>
  );
}
