import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { siteIndex } from "@/data/site-index";

/** Change this when page content really changes; search engines ignore dates that move on every build. */
const LAST_CONTENT_CHANGE = "2026-12-22";

const abs = (path: string) => `${company.siteUrl}${path === "/" ? "/" : path}`;

function imagesOf(path: string): string[] {
  if (path.startsWith("/erga/")) {
    return projects.find((p) => path === `/erga/${p.slug}`)?.gallery.map((g) => g.src) ?? [];
  }
  if (path.startsWith("/ypiresies/")) {
    return services.filter((s) => s.href.split("#")[0] === path).flatMap((s) => (s.gallery ?? []).map((g) => g.src));
  }
  return [];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...siteIndex.flatMap((group) => group.pages), { path: "/chartis-istotopou" }].map(({ path }) => {
    const images = Array.from(new Set(imagesOf(path))).map(abs);
    return { url: abs(path), lastModified: LAST_CONTENT_CHANGE, ...(images.length ? { images } : {}) };
  });
}
