"use client";

import { use } from "react";
import CategoryDetail from "@/components/request/CategoryDetail";
import PublicFlowShell from "@/components/request/PublicFlowShell";

/** Public category page reached from the landing page — no dashboard needed. */
export default function PublicCategoryPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = use(params);
  return (
    <PublicFlowShell>
      <CategoryDetail name={name} requestPath="/request" />
    </PublicFlowShell>
  );
}
