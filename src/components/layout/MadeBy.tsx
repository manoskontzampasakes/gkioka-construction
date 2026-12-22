/** Site credit. Change the name or the address here. */
const maker: { name: string; href?: string } = { name: "Qasran", href: "https://qasranweb.com" };

export function MadeBy() {
  const content = (
    <>
      <span className="text-white/75">Made by</span>{" "}
      <span className="made-by-name" aria-label={maker.name}>
        {maker.name.split("").map((c, i) => (
          <span key={i} aria-hidden="true" style={{ "--i": i } as React.CSSProperties}>
            {c}
          </span>
        ))}
      </span>
    </>
  );
  const className = "made-by inline-flex min-h-11 items-center gap-1.5 text-[13px]";

  return maker.href ? (
    <a href={maker.href} target="_blank" rel="noopener" className={className}>
      {content}
    </a>
  ) : (
    <span className={className} tabIndex={-1}>
      {content}
    </span>
  );
}
