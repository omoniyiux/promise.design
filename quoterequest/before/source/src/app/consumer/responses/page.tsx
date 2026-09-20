"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import ConsumerHeader from "@/components/consumer/ConsumerHeader";
import VendorSheet, { type VendorSheetTarget } from "@/components/consumer/VendorSheet";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { cn } from "@/lib/utils";

/** Responses — every vendor quote across the user's requests (mobile "Responses" tab). */

type Tab = "all" | "pending" | "accepted";

export default function ConsumerResponsesPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [sheetTarget, setSheetTarget] = useState<VendorSheetTarget | null>(null);

  const requests = useConsumerRequestsStore((s) => s.requests);
  const acceptResponse = useConsumerRequestsStore((s) => s.acceptResponse);
  const declineResponse = useConsumerRequestsStore((s) => s.declineResponse);

  const allResponses = requests
    .filter((req) => req.mine)
    .flatMap((req) =>
      req.responses
        .filter((r) => r.status !== "declined")
        .map((r) => ({ response: r, request: req }))
    );

  const visible =
    tab === "all"
      ? allResponses
      : allResponses.filter(({ response }) => response.status === tab);

  const tabs: { key: Tab; label: string }[] = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "accepted", label: "Accepted" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <ConsumerHeader title="Responses" />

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

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-[#ebebeb] bg-white py-16 text-center">
          <p className="text-base font-semibold text-[#0a1429]">No responses here yet</p>
          <p className="mt-1 text-sm text-[#6c727f]">
            When vendors respond to your requests, their quotes will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          {visible.map(({ response, request }) => {
            const otherAccepted = request.responses.some(
              (r) => r.status === "accepted" && r.id !== response.id
            );
            return (
              <div
                key={response.id}
                className="rounded-2xl border border-[#ebebeb] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#86d845] hover:shadow-md hover:shadow-[#86d845]/10"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-lg font-semibold text-[#0a1429]">
                      {response.vendorName}
                    </p>
                    <button
                      onClick={() =>
                        setSheetTarget({
                          vendorId: response.vendorId,
                          vendorName: response.vendorName,
                          rating: response.rating,
                          serviceName: request.serviceName,
                        })
                      }
                      className="mt-0.5 flex items-center gap-1 text-sm font-medium text-[#f5a623] hover:opacity-80"
                    >
                      <Star className="h-3.5 w-3.5" fill="#f5a623" strokeWidth={0} />
                      {response.rating} · tap to view profile
                    </button>
                  </div>
                  {response.status === "accepted" && (
                    <span className="shrink-0 rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
                      Accepted
                    </span>
                  )}
                </div>

                <span className="mt-3 inline-block rounded-full bg-[#f6f7fa] px-3 py-1 text-sm font-medium text-[#6c727f]">
                  {request.serviceName}
                </span>

                <p className="mt-3 text-2xl font-semibold tracking-[-0.24px] text-[#5da919]">
                  {response.quote}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#6c727f]">{response.message}</p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-[#a9aeb8]">{response.respondedAt}</span>
                  {response.status === "pending" && !otherAccepted && (
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => declineResponse(request.id, response.id)}
                        className="h-11 rounded-full border border-[#ebebeb] px-5 text-base font-medium text-[#6c727f] transition-colors hover:bg-[#f6f7fa]"
                      >
                        Decline
                      </button>
                      <button
                        onClick={() => acceptResponse(request.id, response.id)}
                        className="h-11 rounded-full bg-[#86d845] px-6 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.98]"
                      >
                        Accept
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <VendorSheet target={sheetTarget} onClose={() => setSheetTarget(null)} />
    </div>
  );
}
