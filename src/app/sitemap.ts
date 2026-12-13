import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const u = company.siteUrl;
const abs = (src: string) => (src.startsWith("http") ? src : `${u}${src}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const servicePages = Array.from(new Set(services.map((s) => s.href.split("#")[0]))).filter((h) => h !== "/ypiresies");

  const pages: MetadataRoute.Sitemap = [
    { url: `${u}/`, lastModified: now, changeFrequency: "weekly", priority: 1, images: [abs("/photos/house-sea-exterior.jpg")] },
    { url: `${u}/ypiresies`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...servicePages.map((path) => {
      const svc = services.filter((s) => s.href.startsWith(path));
      return {
        url: `${u}${path}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
        images: svc.flatMap((s) => (s.gallery ?? []).map((g) => abs(g.src))).slice(0, 10),
      };
    }),
    { url: `${u}/erga`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${u}/etaireia`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${u}/epikoinonia`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];

  for (const p of projects) {
    pages.push({
      url: `${u}/erga/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
      images: [p.coverImage, ...p.gallery.map((g) => g.src)].map(abs).slice(0, 10),
    });
  }
  return pages;
}
