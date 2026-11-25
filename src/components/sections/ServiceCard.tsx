import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <Link
      href={service.href}
      className={cn(
        "group relative block overflow-hidden rounded-lg min-h-[240px] shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        className,
      )}
    >
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/10" />
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <h3 className="text-lg font-bold text-white leading-snug pr-10">
          {service.shortTitle}
        </h3>
      </div>
      <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition group-hover:bg-brand group-hover:border-brand">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
