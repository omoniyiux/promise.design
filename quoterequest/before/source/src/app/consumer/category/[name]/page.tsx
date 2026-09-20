"use client";

import { use } from "react";
import CategoryDetail from "@/components/request/CategoryDetail";

export default function ConsumerCategoryPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = use(params);
  return <CategoryDetail name={name} requestPath="/consumer/request" />;
}
