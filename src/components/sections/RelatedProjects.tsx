import Link from "@/components/shared/SiteLink";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

/** Links to projects as text cards. No photos here, so no picture repeats on the page. */
export function RelatedProjects({ projects }: { projects: Project[] }) {
  return (
    <ul data-g="stagger" className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
      {projects.map((p) => (
        <li key={p.slug} data-item>
          <Link
            href={`/erga/${p.slug}`}
            className="group flex h-full items-center gap-4 rounded-card border border-charcoal/10 bg-white p-5 transition duration-300 hover:border-brand/40 hover:shadow-card active:scale-[0.99] sm:p-6"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">{p.categoryLabel}</span>
              <span className="mt-1.5 block text-[1.05rem] font-semibold leading-snug text-charcoal">{p.title}</span>
              <span className="mt-1.5 block text-[14px] leading-relaxed text-muted">{p.scope.join(", ")}</span>
            </span>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
