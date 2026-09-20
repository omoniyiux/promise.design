"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin, Star, User } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { useConsumerRequestsStore, MY_VENDOR_ID } from "@/store/useConsumerRequestsStore";
import { useChatStore } from "@/store/useChatStore";
import { cn } from "@/lib/utils";

const STATUS_INFO: { [k in "pending" | "accepted" | "declined"]: { chip: string; title?: string; note: string } } = {
  pending: {
    chip: "bg-[#fdf3e9] text-[#ef8c37]",
    note: "Your quote is under review. The customer will accept or decline soon. You'll be notified either way.",
  },
  accepted: {
    chip: "bg-[#f3fbe9] text-[#5da919]",
    note: "Customer accepted your quote! Follow up to confirm logistics, then mark the job done when complete.",
  },
  declined: {
    chip: "bg-[#fef2f2] text-[#e40000]",
    title: "Quote not selected",
    note: "Customer chose a different vendor. Browse more opportunities in the Request tab to submit new quotes.",
  },
};

export default function QuoteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const request = useConsumerRequestsStore((s) => s.requests.find((r) => r.id === id));
  const addConversation = useChatStore((s) => s.addConversation);

  const quote = request?.responses.find((resp) => resp.vendorId === MY_VENDOR_ID);

  if (!request || !quote) {
    return (
      <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
        <DashboardHeader title="Quote Detail" />
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#ebebeb] bg-white px-6 py-24 text-center">
          <p className="text-sm text-[#6c727f]">Quote not found.</p>
          <Link href="/dashboard/rfqs?tab=quotes" className="text-sm font-semibold text-[#5da919]">
            Back to My Quotes
          </Link>
        </div>
      </div>
    );
  }

  const completed = request.jobStatus === "completed" && quote.status === "accepted";
  const statusInfo = STATUS_INFO[quote.status];

  const messageCustomer = () => {
    const convId = `rfq_${request.id}`;
    addConversation({
      id: convId,
      otherPersonId: request.id,
      otherPersonName: request.customerName,
      otherPersonInitials: request.customerName
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      serviceName: request.serviceName,
      lastMessage: "",
      lastMessageTime: "Now",
      unreadCount: 0,
    });
    router.push(`/dashboard/messages/${convId}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Quote Detail" />

      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <span
          className={cn(
            "rounded-full px-3 py-1.5 text-sm font-medium capitalize",
            completed ? STATUS_INFO.accepted.chip : statusInfo.chip
          )}
        >
          {completed ? "Completed" : quote.status}
        </span>
      </div>

      <div className="mx-auto grid w-full max-w-3xl gap-5">
        {/* Price card */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <span className="rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
            {request.serviceName}
          </span>
          <p className="mt-3 text-4xl font-semibold tracking-[-0.4px] text-[#5da919]">{quote.quote}</p>
          <p className="mt-1 text-sm text-[#6c727f]">Your quoted price</p>
          <div className="mt-4 flex flex-col gap-1.5 border-t border-[#f4f4f4] pt-4 text-sm text-[#6c727f]">
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" /> Timeline: {quote.timeline}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" /> Submitted {quote.respondedAt}
            </span>
          </div>
        </div>

        {/* Message */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">Your Message to Customer</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">{quote.message}</p>
        </div>

        {/* Customer */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">Customer</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[#6c727f]">
            <span className="flex items-center gap-2">
              <User className="h-4 w-4" /> {request.customerName}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {request.location}
            </span>
          </div>
        </div>

        {/* Original request */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">Original Request</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">{request.description}</p>
          <div className="mt-3 flex items-center justify-between border-t border-[#f4f4f4] pt-3">
            <span className="text-sm text-[#6c727f]">Customer&apos;s budget</span>
            <span className="text-sm font-semibold text-[#0a1429]">{request.budget}</span>
          </div>
        </div>

        {/* Review (completed jobs) */}
        {completed && request.reviewRating && (
          <div className="rounded-2xl border border-[#c8ec9d] bg-[#f9fdf4] p-6">
            <h2 className="text-base font-semibold text-[#0a1429]">Customer review</h2>
            <span className="mt-2 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="h-5 w-5"
                  fill={i <= (request.reviewRating ?? 0) ? "#f5a623" : "#d3d2d3"}
                  strokeWidth={0}
                />
              ))}
            </span>
            {request.reviewComment && (
              <p className="mt-2 text-sm italic leading-relaxed text-[#6c727f]">
                “{request.reviewComment}”
              </p>
            )}
          </div>
        )}

        {/* Status note + actions */}
        <div
          className={cn(
            "rounded-2xl border p-5",
            quote.status === "accepted"
              ? "border-[#c8ec9d] bg-[#f9fdf4]"
              : quote.status === "declined"
              ? "border-[#fecaca] bg-[#fffbfb]"
              : "border-[#fbe3c8] bg-[#fffdf8]"
          )}
        >
          {statusInfo.title && !completed && (
            <p
              className={cn(
                "mb-1 text-sm font-semibold",
                quote.status === "declined" ? "text-[#e40000]" : "text-[#0a1429]"
              )}
            >
              {statusInfo.title}
            </p>
          )}
          <p className="text-sm leading-relaxed text-[#6c727f]">
            {completed
              ? `Job completed${request.completedAt ? ` ${request.completedAt}` : ""}. ${quote.quote} earned — great work!`
              : statusInfo.note}
          </p>

          {quote.status === "accepted" && !completed && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={messageCustomer}
                className="h-11 flex-1 rounded-xl border border-[#86d845] bg-[#f3fbe9] text-sm font-medium text-[#5da919] transition-colors hover:bg-[#e9f7d8]"
              >
                Contact Customer
              </button>
              <Link
                href={`/dashboard/jobs/${request.id}`}
                className="flex h-11 flex-1 items-center justify-center rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                🔧 Manage job
              </Link>
            </div>
          )}

          {quote.status !== "accepted" && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={messageCustomer}
                className="h-11 flex-1 rounded-xl border border-[#ebebeb] bg-white text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
              >
                Message {request.customerName}
              </button>
              {quote.status === "declined" && (
                <Link
                  href="/dashboard/rfqs"
                  className="flex h-11 flex-1 items-center justify-center rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  Browse opportunities
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
