"use client";

import { Suspense } from "react";
import RequestWizard from "@/components/request/RequestWizard";

export default function ConsumerRequestPage() {
  return (
    <Suspense>
      <RequestWizard homeHref="/consumer" requestsHref="/consumer/quotes" />
    </Suspense>
  );
}
