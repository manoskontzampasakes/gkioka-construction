import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Native disclosure list: the answers are always in the page's HTML, so search engines and AI assistants read them. */
export function FAQAccordion({ items, className }: { items: { question: string; answer: string }[]; className?: string }) {
  if (!items.length) return null;

  return (
    <div data-g="stagger" className={cn("divide-y divide-charcoal/10 border-y border-charcoal/10", className)}>
      {items.map((item) => (
        <details key={item.question} data-item className="faq group">
          <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-5 text-left transition hover:text-brand">
            <h3 className="text-base font-semibold">{item.question}</h3>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="pb-5 leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
