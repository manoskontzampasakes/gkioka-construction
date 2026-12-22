const art = {
  a: { src: "/depth/steel", w: 1406 },
  b: { src: "/depth/home", w: 996 },
  c: { src: "/depth/floor", w: 996 },
  d: { src: "/depth/floor", w: 996 },
} as const;

/** Realistic 3D render behind a light section. Decorative, loaded only when the section comes near. */
export function DepthArt({ kind, strong }: { kind: keyof typeof art; strong?: boolean }) {
  const { src, w } = art[kind];
  return (
    <div className={`depth-art depth-art-${kind}${strong ? " depth-art-strong" : ""}`} aria-hidden="true">
      {/* Already compressed in two sizes, so it skips the image optimizer and shows at once. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${src}.webp`}
        srcSet={`${src}-640.webp 640w, ${src}.webp ${w}w`}
        sizes="(min-width: 1024px) 62vw, 320px"
        alt=""
        width={w}
        height={864}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
