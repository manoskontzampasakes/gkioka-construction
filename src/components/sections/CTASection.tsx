import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { company } from "@/data/company";
import { formatPhoneHref } from "@/lib/utils";

export function CTASection({
  title = "Έχετε ένα έργο στο μυαλό σας;",
  description = "Ας συζητήσουμε πώς μπορούμε να το υλοποιήσουμε.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,35,50,0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-site px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Reveal
          direction="up"
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.5rem,4vw,2.35rem)] font-semibold tracking-[-0.02em] text-white text-balance">
              {title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/70 sm:text-base">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/epikoinonia">
                Ζητήστε Προσφορά
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <a href={formatPhoneHref(company.phone)}>
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
