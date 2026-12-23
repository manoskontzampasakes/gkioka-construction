import { Fragment } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

const CTA_IMAGE = "/photos/commercial-hall-progress.jpg";

export function CTASection({
  title = "Σχεδιάζετε ανακαίνιση ή κατασκευή;",
  description = "Περιγράψτε μας το έργο σας και θα επικοινωνήσουμε μαζί σας για τα επόμενα βήματα.",
  overBackdrop = true,
}: {
  title?: string;
  description?: string;
  /** Homepage: no own photo, the fixed background shows through. */
  overBackdrop?: boolean;
}) {
  return (
    <section className={`relative isolate overflow-clip ${overBackdrop ? "bg-charcoal/60" : "bg-charcoal"}`}>
      {overBackdrop ? null : (
        <Image
        data-g="bgzoom"
        src={CTA_IMAGE}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />
      )}
      {overBackdrop ? null : <div className="absolute inset-0 bg-charcoal/70" />}
      <div className="relative mx-auto max-w-site px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal
          direction="up"
          className="flex flex-col items-stretch justify-between gap-6 sm:items-start sm:gap-8 lg:flex-row lg:items-center lg:gap-16"
        >
          <div className="max-w-2xl">
            <h2 data-g="letters" className="text-[1.5rem] font-semibold tracking-[-0.025em] text-white text-balance sm:text-[clamp(1.85rem,3vw,2.75rem)]">
              {title.split(" ").map((w, i) => (
                <Fragment key={i}>
                  {i ? " " : null}
                  <span className="inline-block overflow-hidden pb-[0.2em] -mb-[0.08em] align-top">
                    <span data-letter className="inline-block">
                      {w}
                    </span>
                  </span>
                </Fragment>
              ))}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-white/70 sm:mt-3 sm:text-[15px]">
              {description}
            </p>
          </div>
          <Button asChild size="lg" className="w-full shrink-0 sm:w-auto">
            <Link href="/epikoinonia">
              Ζητήστε Προσφορά
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
