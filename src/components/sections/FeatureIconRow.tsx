import type { LucideIcon } from "lucide-react";

export function FeatureIconRow({
  items,
}: {
  items: { title: string; description?: string; icon: LucideIcon }[];
}) {
  return (
    <section className="bg-white border-y border-charcoal/5">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex gap-4 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand text-brand">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-charcoal">{item.title}</h3>
                  {item.description ? (
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
