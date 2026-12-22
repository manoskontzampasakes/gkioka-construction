"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { QuoteRequestForm, type ServiceOption } from "@/components/forms/QuoteRequestForm";

function FormInner({ options }: { options: ServiceOption[] }) {
  const params = useSearchParams();
  const service = params.get("service") ?? undefined;
  // Chosen in the homepage room. Only known services are written into the form.
  const works = (params.get("works") ?? "")
    .split(",")
    .map((slug) => options.find((o) => o.value === slug)?.label)
    .filter(Boolean);
  const description = works.length ? `Με ενδιαφέρουν: ${works.join(", ")}.` : undefined;
  return <QuoteRequestForm options={options} defaultService={service} defaultDescription={description} compact />;
}

/** The plain form is in the page's HTML; the preselected service is filled in once the address is known. */
export function ContactFormWithQuery({ options }: { options: ServiceOption[] }) {
  return (
    <Suspense fallback={<QuoteRequestForm options={options} compact />}>
      <FormInner options={options} />
    </Suspense>
  );
}
