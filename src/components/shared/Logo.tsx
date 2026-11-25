import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light = false,
  size = "default",
}: {
  className?: string;
  /** When true, logo sits on a dark background — use a light plate for contrast */
  light?: boolean;
  size?: "default" | "lg";
}) {
  const height = size === "lg" ? 52 : 40;
  const width = Math.round(height * (305 / 132));

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center group shrink-0", className)}
      aria-label="ΓΚΙΟΚΑ Ε. Construction — Αρχική"
    >
      <span
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden",
          light
            ? "rounded-md bg-white px-2.5 py-1.5 shadow-soft"
            : "rounded-md",
        )}
      >
        <Image
          src="/images/logo-gkioka.png"
          alt="ΓΚΙΟΚΑ Ε. Construction"
          width={width}
          height={height}
          className="h-auto w-auto object-contain"
          style={{ height, width: "auto" }}
          priority
        />
      </span>
    </Link>
  );
}
