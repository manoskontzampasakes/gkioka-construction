"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { QuoteRequestForm, type ServiceOption } from "@/components/forms/QuoteRequestForm";

function FormInner({ options }: { options: ServiceOption[] }) {
  const service = useSearchParams().get("service") ?? undefined;
  return <QuoteRequestForm options={options} defaultService={service} compact />;
}

/** The plain form is in the page's HTML; the preselected service is filled in once the address is known. */
export function ContactFormWithQuery({ options }: { options: ServiceOption[] }) {
  return (
    <Suspense fallback={<QuoteRequestForm options={options} compact />}>
      <FormInner options={options} />
    </Suspense>
  );
}
