"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { getBrowseCategory } from "@/lib/browseCategories";

export default function BrowseCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = use(params);
  const category = getBrowseCategory(slug);

  if (!category) notFound();

  const Icon = category.icon;

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title={category.label} />

      <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#ebebeb] bg-white px-4 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f6f7fa] text-[#6c727f]">
          <Icon className="h-7 w-7" strokeWidth={1.75} />
        </span>
        <p className="text-base font-semibold text-[#0a1429]">{category.heading}</p>
        <p className="max-w-sm text-sm leading-relaxed text-[#6c727f]">{category.description}</p>
      </div>
    </div>
  );
}
