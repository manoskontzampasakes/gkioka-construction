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
      <div className="relative mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal direction="up" className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            Επόμενο βήμα
          </p>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.25rem)] font-semibold tracking-[-0.025em] text-white text-balance">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            {description}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="min-w-[200px]">
              <Link href="/epikoinonia">
                Ζητήστε προσφορά
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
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
