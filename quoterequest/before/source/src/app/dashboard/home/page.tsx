"use client";

import Link from "next/link";
import { Briefcase, ChevronRight, Plus } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import ExploreProducts from "@/components/dashboard/ExploreProducts";
import { useVendorStore } from "@/store/useVendorStore";
import { cn } from "@/lib/utils";

/**
 * Top-level "Dashboard" nav item — the ConnectNigeria umbrella home, distinct
 * from the Quote Request product's own dashboard at /dashboard. Stats below
 * are real (derived from the vendor's businesses); "Pending" and "Listings"
 * read 0 honestly since there's no listings-review workflow in this app yet.
 */
export default function VendorHomePage() {
  const businesses = useVendorStore((s) => s.businesses);
  const activeCount = businesses.filter((b) => b.isListingComplete).length;

  const stats = [
    { label: "Total", value: businesses.length, sub: "Listings/Businesses" },
    { label: "Active", value: activeCount, sub: "Published" },
    { label: "Pending", value: 0, sub: "Review" },
    { label: "Businesses", value: businesses.length, sub: "Total" },
    { label: "Listings", value: 0, sub: "Total" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Dashboard" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
          My Business Overview
        </h2>
        <Link
          href="/dashboard/listings/edit"
          className="flex h-11 items-center gap-2 rounded-2xl bg-[#86d845] px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Add New Business
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-[#ebebeb] bg-white p-5">
            <p className="text-sm text-[#6c727f]">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-[#a9aeb8]">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Business Listings */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3fbe9] text-[#5da919]">
              <Briefcase className="h-[18px] w-[18px]" />
            </span>
            <h3 className="text-base font-semibold text-[#0a1429]">Business Listings</h3>
          </span>
          <span className="rounded-full bg-[#f3fbe9] px-2.5 py-1 text-xs font-medium text-[#5da919]">
            {businesses.length} listing{businesses.length === 1 ? "" : "s"}
          </span>
        </div>

        {businesses.length === 0 ? (
          <div className="mt-4 flex flex-col items-center gap-3 py-8 text-center">
            <p className="text-sm text-[#6c727f]">
              You haven&apos;t added a business yet.
            </p>
            <Link
              href="/dashboard/listings/edit"
              className="text-sm font-semibold text-[#5da919] hover:opacity-80"
            >
              Add your first business →
            </Link>
          </div>
        ) : (
          <div className="mt-4 flex flex-col divide-y divide-[#f4f4f4]">
            {businesses.map((b) => (
              <div key={b.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
                    b.isListingComplete
                      ? "bg-[#f3fbe9] text-[#5da919]"
                      : "bg-[#fdf3e9] text-[#ef8c37]"
                  )}
                >
                  {b.isListingComplete ? "Active" : "Draft"}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#0a1429]">
                  {b.businessName || "Unnamed business"}
                </span>
              </div>
            ))}
          </div>
        )}

        <Link
          href="/dashboard/business"
          className="mt-4 flex items-center justify-end gap-1 text-sm font-semibold text-[#5da919] hover:opacity-80"
        >
          View All
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#0a1429]">Recent Activity</h3>
        </div>
        <p className="py-8 text-center text-sm text-[#6c727f]">No recent activity yet.</p>
      </div>

      <ExploreProducts />
    </div>
  );
}
