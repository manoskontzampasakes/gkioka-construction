import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { company } from "@/data/company";
import { formatPhoneHref } from "@/lib/utils";

export function CTASection({
  title = "Θέλετε προσφορά για την ανακαίνισή σας;",
  description = "Περιγράψτε συνοπτικά τι θέλετε να αλλάξει και θα επικοινωνήσουμε μαζί σας.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,35,50,0.2),transparent_55%)]" />
      <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-brand/60 to-transparent" />
      <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal direction="up" className="max-w-2xl py-2">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
            Αίτημα προσφοράς
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">
            {description}
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg">
              <Link href="/epikoinonia">
                Ζητήστε Προσφορά
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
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
