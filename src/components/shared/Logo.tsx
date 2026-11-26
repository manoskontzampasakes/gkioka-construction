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
  const heights = { sm: 28, default: 36, lg: 56 } as const;
  const height = heights[size];
  const src = light ? "/images/logo-light.png" : "/images/logo.png";
  const maxWidths = { sm: 150, default: 168, lg: 280 } as const;

  return (
    <Link
      href="/"
      className={cn("inline-flex max-w-[58vw] items-center shrink-0 sm:max-w-none", className)}
      aria-label="ΓΚΙΟΚΑ Ε. Construction, Αρχική"
    >
      <Image
        src={src}
        alt="ΓΚΙΟΚΑ Ε. Construction"
        width={Math.round(height * (1400 / 469))}
        height={height}
        className="h-auto w-auto max-w-full object-contain object-left"
        style={{ height, width: "auto", maxWidth: maxWidths[size] }}
        priority
      />
    </Link>
  );
}
