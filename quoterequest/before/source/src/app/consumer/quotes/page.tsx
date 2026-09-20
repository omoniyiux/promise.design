"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, Check, PartyPopper, Plus, Star } from "lucide-react";
import ConsumerHeader from "@/components/consumer/ConsumerHeader";
import {
  useConsumerRequestsStore,
  isRequestExpired,
  type ConsumerRequest,
} from "@/store/useConsumerRequestsStore";
import { getInitials } from "@/data/vendors";
import { cn } from "@/lib/utils";

/** My Requests — the mobile "Quotes" tab: every request with its live status. */

type Tab = "all" | "active" | "completed";

function StatusChip({ req }: { req: ConsumerRequest }) {
  if (req.status === "cancelled") {
    return (
      <span className="rounded-full bg-[#fef2f2] px-3 py-1 text-sm font-medium text-[#e40000]">
        Cancelled
      </span>
    );
  }
  if (isRequestExpired(req)) {
    return (
      <span className="rounded-full bg-[#f4f4f4] px-3 py-1 text-sm font-medium text-[#6c727f]">
        Expired
      </span>
    );
  }
  if (req.jobStatus === "vendor_marked_done") {
    return (
      <span className="flex items-center gap-1 rounded-full border border-[#fdba74] bg-[#fff7ed] px-3 py-1 text-sm font-semibold text-[#c2410c]">
        <AlertTriangle className="h-3.5 w-3.5" /> Confirm needed
      </span>
    );
  }
  if (req.jobStatus === "completed") {
    return (
      <span className="flex items-center gap-1 rounded-full bg-[#f4f4f4] px-3 py-1 text-sm font-medium text-[#6c727f]">
        <Check className="h-3.5 w-3.5" /> Completed
      </span>
    );
  }
  if (req.jobStatus === "in_progress") {
    return (
      <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-sm font-semibold text-[#1e40af]">
        In Progress
      </span>
    );
  }
  return (
    <span className="rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-semibold text-[#5da919]">
      Active
    </span>
  );
}

function RequestsContent() {
  const router = useRouter();
  const params = useSearchParams();
  const initialTab = (params.get("tab") as Tab) || "all";
  const [tab, setTab] = useState<Tab>(
    ["all", "active", "completed"].includes(initialTab) ? initialTab : "all"
  );

  const allRequests = useConsumerRequestsStore((s) => s.requests);
  const requests = allRequests.filter((r) => r.mine);
  const active = requests.filter((r) => r.status === "active");
  const completed = requests.filter((r) => r.status === "completed");
  const needAttention = requests.filter((r) => r.jobStatus === "vendor_marked_done").length;

  const visible = tab === "active" ? active : tab === "completed" ? completed : requests;

  const tabs: { key: Tab; label: string }[] = [
    { key: "all", label: "All" },
    { key: "active", label: `Active (${active.length})` },
    { key: "completed", label: `Completed (${completed.length})` },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <ConsumerHeader title="Quotes" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">My Requests</h2>
          {needAttention > 0 && (
            <span className="rounded-full border border-[#fdba74] bg-[#fff7ed] px-3 py-1 text-sm font-semibold text-[#c2410c]">
              {needAttention} need attention
            </span>
          )}
        </div>
        <button
          onClick={() => router.push("/consumer")}
          className="flex h-11 items-center gap-1.5 rounded-full bg-[#86d845] px-5 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" /> New
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "rounded-full px-5 py-2.5 text-base font-medium transition-all",
              tab === t.key
                ? "bg-[#86d845] text-white"
                : "border border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-[#ebebeb] bg-white py-16 text-center">
          <p className="text-base font-semibold text-[#0a1429]">No requests here yet</p>
          <p className="mt-1 text-sm text-[#6c727f]">
            Post a request from the Home tab and vendor quotes will land here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          {visible.map((req) => {
            const acceptedResp = req.responses.find((r) => r.status === "accepted");
            const pendingCount = req.responses.filter((r) => r.status === "pending").length;
            const confirmNeeded = req.jobStatus === "vendor_marked_done";
            return (
              <button
                key={req.id}
                onClick={() => router.push(`/consumer/quotes/${req.id}`)}
                className={cn(
                  "flex flex-col gap-3 rounded-2xl border bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
                  confirmNeeded
                    ? "border-[#ef8c37] hover:shadow-[#ef8c37]/10"
                    : "border-[#ebebeb] hover:border-[#86d845] hover:shadow-[#86d845]/10"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-semibold text-[#5da919]">
                    {req.serviceName}
                  </span>
                  <StatusChip req={req} />
                </div>

                <p className="truncate text-base text-[#0a1429]">{req.description}</p>

                {pendingCount > 0 && req.jobStatus === "waiting" && (
                  <p className="text-sm font-semibold text-[#ef8c37]">
                    💬 {pendingCount} vendor{pendingCount > 1 ? "s" : ""} responded — tap to view
                  </p>
                )}

                {acceptedResp && (
                  <div className="flex items-center gap-3 rounded-xl bg-[#f6f7fa] p-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-base font-semibold text-white">
                      {getInitials(acceptedResp.vendorName)[0]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[#0a1429]">
                        {acceptedResp.vendorName}
                      </span>
                      <span className="block text-sm text-[#6c727f]">
                        Accepted quote: {acceptedResp.quote}
                      </span>
                    </span>
                    {req.reviewRating && (
                      <span className="flex shrink-0 items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            className="h-4 w-4"
                            fill={i <= (req.reviewRating ?? 0) ? "#f5a623" : "#e5e7eb"}
                            strokeWidth={0}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-[#0a1429]">{req.budget}</span>
                  <span className="text-sm text-[#a9aeb8]">
                    {req.jobStatus === "completed" && req.completedAt
                      ? `Done ${req.completedAt}`
                      : req.submittedAt}
                  </span>
                </div>

                {confirmNeeded && acceptedResp && (
                  <div className="rounded-xl border border-[#fdba74] bg-[#fff7ed] p-4">
                    <p className="flex items-start gap-2 text-sm leading-relaxed text-[#c2410c]">
                      <PartyPopper className="mt-0.5 h-4 w-4 shrink-0" />
                      {acceptedResp.vendorName} marked this job complete. Please confirm and leave
                      a review.
                    </p>
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/consumer/quotes/${req.id}/confirm`);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.stopPropagation();
                          router.push(`/consumer/quotes/${req.id}/confirm`);
                        }
                      }}
                      className="mt-3 flex h-12 w-full items-center justify-center rounded-full bg-[#86d845] text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
                    >
                      Confirm &amp; Rate Vendor
                    </span>
                  </div>
                )}

                {req.jobStatus === "completed" && (
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(
                        `/consumer/request?service=${encodeURIComponent(req.serviceName)}`
                      );
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.stopPropagation();
                        router.push(
                          `/consumer/request?service=${encodeURIComponent(req.serviceName)}`
                        );
                      }
                    }}
                    className="mt-1 inline-flex h-11 w-fit items-center justify-center rounded-full border border-[#86d845] px-5 text-base font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
                  >
                    Rebook vendor
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ConsumerQuotesPage() {
  return (
    <Suspense>
      <RequestsContent />
    </Suspense>
  );
}
