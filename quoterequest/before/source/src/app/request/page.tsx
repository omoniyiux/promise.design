"use client";

import { Suspense } from "react";
import RequestWizard from "@/components/request/RequestWizard";
import PublicFlowShell from "@/components/request/PublicFlowShell";

/** Public request wizard reached from the landing page — no dashboard needed. */
export default function PublicRequestPage() {
  return (
    <PublicFlowShell>
      <Suspense>
        <RequestWizard homeHref="/" requestsHref="/consumer/quotes" />
      </Suspense>
    </PublicFlowShell>
  );
}
