import { getImageProps } from "next/image";

/**
 * Site-wide background, supplied by the owner: two people going over floor plans outside a house
 * under construction. Decorative (empty alt), not listed as a project.
 * Fixed layer, with a phone version that keeps the hand on the plans above the headline.
 */
export function HomeBackdrop() {
  const common = { alt: "", sizes: "100vw", quality: 60, loading: "eager", fetchPriority: "high" } as const;
  const wide = getImageProps({ ...common, src: "/backdrop/site-plans-wide.jpg", width: 2304, height: 1536 }).props;
  const tall = getImageProps({ ...common, src: "/backdrop/site-plans-phone.jpg", width: 1080, height: 2160 }).props;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh] overflow-hidden bg-[#0d0e0f]"
      aria-hidden="true"
    >
      <div data-g="backdrop" className="absolute inset-0 lg:will-change-transform">
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet={tall.srcSet} sizes="100vw" />
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img {...wide} className="backdrop-in absolute inset-0 h-full w-full object-cover object-[50%_55%] portrait:object-[50%_0%]" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-[#0d0e0f]/35" />
    </div>
  );
}
