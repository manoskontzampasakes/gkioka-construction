import { ArrowUpRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

/**
 * Invites past clients to review the business on Google. The stars are an outline on purpose: they are an
 * invitation, not a rating. The wording asks everyone, as Google does not allow asking only for positive reviews.
 */
export function HomeReviews() {
  return (
    <section id="kritikes" className="scroll-mt-16 bg-white/[0.96] py-10 sm:py-14" aria-labelledby="home-reviews-title">
      <div className="container-site">
        <div
          data-g="panel"
          className="group flex flex-col gap-6 rounded-card border border-charcoal/10 bg-[#f4f3f0] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-10"
        >
          <div className="max-w-2xl">
            <div className="flex gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-transparent text-[#e0a100] transition-[fill,transform] duration-300 group-focus-within:fill-[#f5b301] group-hover:-translate-y-0.5 group-hover:fill-[#f5b301] motion-reduce:transition-none"
                  style={{ transitionDelay: `${i * 60}ms` }}
                />
              ))}
            </div>
            <h2 id="home-reviews-title" className="mt-4 text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-charcoal sm:text-[1.7rem]">
              Δουλέψαμε μαζί; Πείτε τη γνώμη σας στο Google.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              Μια κριτική σας στηρίζει τη δουλειά μας και βοηθά όποιον ψάχνει συνεργείο για τον χώρο του. Λίγα λόγια αρκούν.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-5 lg:flex-col lg:gap-2">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={company.google.writeReview} target="_blank" rel="noopener noreferrer">
                Γράψτε κριτική
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">στο Google, ανοίγει σε νέα καρτέλα</span>
              </a>
            </Button>
            <a
              href={company.google.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-charcoal underline decoration-charcoal/25 underline-offset-4 transition hover:text-brand hover:decoration-brand"
            >
              Δείτε τις κριτικές μας
              <span className="sr-only"> στο Google, ανοίγει σε νέα καρτέλα</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
