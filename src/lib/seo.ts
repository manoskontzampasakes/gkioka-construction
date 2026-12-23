import type { Metadata } from "next";
import { company } from "@/data/company";

/** Shown by chat and social apps when any page is shared: always the logo, as the owner asked, never a photo. */
const shareImage = { url: `${company.siteUrl}/og-logo.png`, width: 1200, height: 630, alt: company.name };

export function createMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${company.siteUrl}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      locale: "el_GR",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
