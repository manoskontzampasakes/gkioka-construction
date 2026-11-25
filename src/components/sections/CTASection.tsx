import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { formatPhoneHref } from "@/lib/utils";

export function CTASection({
  title = "Θέλετε προσφορά για το έργο σας;",
  description = "Περιγράψτε τις ανάγκες σας και θα επικοινωνήσουμε μαζί σας για εξατομικευμένη πρόταση.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,155,80,0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Αίτημα προσφοράς
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-4 text-white/70 text-lg leading-relaxed">
            {description}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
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
        </div>
      </div>
    </section>
  );
}
