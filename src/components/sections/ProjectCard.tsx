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
        "group relative block overflow-hidden rounded-lg aspect-[4/3] shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        className,
      )}
    >
      <Image
        src={project.coverImage}
        alt={project.coverAlt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
      <div className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
        Demo
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
          {project.categoryLabel}
        </p>
        <h3 className="mt-1 text-base sm:text-lg font-bold text-white leading-snug">
          {project.title}
        </h3>
      </div>
    </Link>
  );
}
