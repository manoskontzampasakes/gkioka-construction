import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light = false,
  size = "default",
}: {
  className?: string;
  /** true = used on dark backgrounds → light logo variant */
  light?: boolean;
  size?: "default" | "lg" | "sm";
}) {
  const heights = { sm: 32, default: 42, lg: 64 } as const;
  const height = heights[size];
  const src = light ? "/images/logo-light.png" : "/images/logo.png";

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center shrink-0", className)}
      aria-label="ΓΚΙΟΚΑ Ε. Construction — Αρχική"
    >
      <Image
        src={src}
        alt="ΓΚΙΟΚΑ Ε. Construction"
        width={Math.round(height * (1400 / 356))}
        height={height}
        className="h-auto w-auto object-contain object-left"
        style={{ height, width: "auto", maxWidth: size === "lg" ? 280 : 200 }}
        priority
      />
    </Link>
  );
}
