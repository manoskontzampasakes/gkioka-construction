import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Link
      href={`/erga/${project.slug}`}
      className={cn(
        "group block overflow-hidden rounded-xl bg-white shadow-soft border border-charcoal/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-charcoal/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light backdrop-blur-sm">
          Demo
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
          {project.categoryLabel}
        </p>
        <h3 className="mt-2 text-lg font-bold text-charcoal leading-snug group-hover:text-gold transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted line-clamp-2">{project.summary}</p>
      </div>
    </Link>
  );
}
