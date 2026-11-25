import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 group", className)}
      aria-label="ΓΚΙΩΚΑ CONSTRUCTION — Αρχική"
    >
      <span className="relative flex h-10 w-10 items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10"
          aria-hidden
        >
          <rect x="2" y="22" width="12" height="14" fill="#C99B50" />
          <rect x="14" y="12" width="12" height="24" fill="#E2BC78" />
          <path d="M26 8L36 18V36H26V8Z" fill="#C99B50" />
          <path d="M2 22L14 12V22H2Z" fill="#E2BC78" opacity="0.85" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "text-[13px] sm:text-sm font-bold tracking-[0.08em]",
            light ? "text-white" : "text-charcoal",
          )}
        >
          ΓΚΙΩΚΑ
        </span>
        <span
          className={cn(
            "text-[10px] sm:text-[11px] font-semibold tracking-[0.22em]",
            light ? "text-gold-light" : "text-gold",
          )}
        >
          CONSTRUCTION
        </span>
      </span>
    </Link>
  );
}
