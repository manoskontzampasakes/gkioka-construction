import { company } from "@/data/company";
import type { Landing } from "@/data/landing";
import type { Service } from "@/data/services";

/** Structured data (schema.org) so search engines and AI assistants can read the business and its services. */

export const businessId = `${company.siteUrl}/#business`;
export const websiteId = `${company.siteUrl}/#website`;

/** Based in Athens; work elsewhere in Greece is taken on per project (see /perioches). */
export const areaServed = [
  { "@type": "City", name: "Αθήνα" },
  { "@type": "AdministrativeArea", name: "Αττική" },
  { "@type": "Country", name: "Ελλάδα" },
];

export function landingSchema(page: Landing) {
  const url = `${company.siteUrl}/${page.slug}`;
  return [
    {
      "@type": "WebPage",
      "@id": `${url}#page`,
      url,
      name: page.title,
      description: page.seoDescription,
      inLanguage: "el",
      isPartOf: { "@id": websiteId },
      about: { "@id": `${url}#service` },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.title,
      serviceType: page.serviceType,
      description: page.answer,
      url,
      provider: { "@id": businessId },
      areaServed,
    },
    { ...faqSchema(page.faqs), "@id": `${url}#faq` },
  ];
}

export function serviceSchema(service: Service, path = service.href.split("#")[0]) {
  const url = `${company.siteUrl}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#${service.slug}`,
      name: service.title,
      serviceType: service.shortTitle,
      description: service.overview ?? service.description,
      url,
      image: `${company.siteUrl}${service.image}`,
      provider: { "@id": businessId },
      areaServed,
    },
  ];
  if (service.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq-${service.slug}`,
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  return graph;
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${company.siteUrl}${it.path}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const payload = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }} />;
}
