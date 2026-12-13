import Image from "next/image";
import { photo } from "@/data/photos";

export const BACKDROP = photo("house-sea-exterior");

/** The homepage's permanent background: one photo, fixed and still, seen through every section. */
export function HomeBackdrop() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0d0e0f]" aria-hidden="true">
      <Image
        src={BACKDROP.src}
        alt=""
        fill
        sizes="100vw"
        quality={82}
        loading="eager"
        fetchPriority="high"
        className="object-cover object-[60%_45%]"
      />
      <div className="absolute inset-0 bg-[#0d0e0f]/25" />
                </div>
  );
}
