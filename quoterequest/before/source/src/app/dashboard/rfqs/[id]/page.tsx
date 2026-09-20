"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, Clock, MapPin } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { TIMELINE_OPTIONS } from "@/data/rfqs";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { useActiveBusiness } from "@/store/useVendorStore";
import { useChatStore } from "@/store/useChatStore";
import { cn } from "@/lib/utils";

export default function RFQDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const rfq = useConsumerRequestsStore((s) => s.requests.find((r) => r.id === id));
  const addVendorResponse = useConsumerRequestsStore((s) => s.addVendorResponse);
  const biz = useActiveBusiness();
  const addConversation = useChatStore((s) => s.addConversation);

  const vendorName = biz.businessName || "Your business";

  const [amount, setAmount] = useState("");
  const [timeline, setTimeline] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!rfq) {
    return (
      <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
        <DashboardHeader title="Quote Request" />
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#ebebeb] bg-white px-6 py-24 text-center">
          <p className="text-sm text-[#6c727f]">This request is no longer available.</p>
          <Link href="/dashboard/rfqs" className="text-sm font-semibold text-[#5da919]">
            Back to Requests
          </Link>
        </div>
      </div>
    );
  }

  const handleAmountChange = (text: string) => {
    const digits = text.replace(/[^0-9]/g, "");
    setAmount(digits === "" ? "" : Number(digits).toLocaleString("en-NG"));
  };

  const handleSubmit = () => {
    if (!amount.trim() || !timeline || !message.trim()) {
      setError("Please add your quote amount, timeline, and a message");
      return;
    }
    setError("");
    addVendorResponse(rfq.id, {
      vendorName,
      quote: `₦${amount}`,
      timeline,
      message: message.trim(),
    });
    setSubmitted(true);
  };

  // Quick path: take the job at the customer's stated budget, no negotiation.
  const handleAcceptBudget = () => {
    const budgetFormatted = Number(rfq.budget.replace(/[^0-9]/g, "")).toLocaleString("en-NG");
    const acceptMessage = `Happy to take this on at your budget of ${rfq.budget}. When would you like me to start?`;
    setAmount(budgetFormatted);
    setTimeline("Flexible");
    setMessage(acceptMessage);
    setError("");
    addVendorResponse(rfq.id, {
      vendorName,
      quote: rfq.budget,
      timeline: "Flexible",
      message: acceptMessage,
    });
    setSubmitted(true);
  };

  const budgetValue = Number(rfq.budget.replace(/[^0-9]/g, ""));
  const amountValue = Number(amount.replace(/[^0-9]/g, ""));
  const negotiatingUp = amountValue > budgetValue && budgetValue > 0;

  const messageCustomer = () => {
    const convId = `rfq_${rfq.id}`;
    addConversation({
      id: convId,
      otherPersonId: rfq.id,
      otherPersonName: rfq.customerName,
      otherPersonInitials: rfq.customerName
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      serviceName: rfq.serviceName,
      lastMessage: "",
      lastMessageTime: "Now",
      unreadCount: 0,
    });
    router.push(`/dashboard/messages/${convId}`);
  };

  if (submitted) {
    return (
      <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
        <DashboardHeader title="Quote Request" />
        <div className="mx-auto flex w-full max-w-lg flex-col items-center py-10 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#86d845]">
            <Check className="h-10 w-10 text-white" strokeWidth={3} />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">Quote Sent!</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">
            Your quote of ₦{amount} has been sent to {rfq.customerName}. You&apos;ll be notified when
            they respond.
          </p>

          <div className="mt-8 w-full rounded-2xl border border-[#ebebeb] bg-white p-5 text-left">
            {(
              [
                ["Service", rfq.serviceName],
                ["Timeline", timeline ?? ""],
                ["Location", rfq.location],
              ] as [string, string][]
            ).map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between border-b border-[#f4f4f4] py-3 first:pt-0 last:border-0 last:pb-0"
              >
                <span className="text-sm text-[#6c727f]">{label}</span>
                <span className="text-sm font-semibold text-[#0a1429]">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex w-full flex-col gap-3">
            <button
              onClick={messageCustomer}
              className="h-12 rounded-xl border border-[#86d845] text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
            >
              Message {rfq.customerName}
            </button>
            <Link
              href="/dashboard/rfqs?tab=quotes"
              className="flex h-12 items-center justify-center rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              View My Quotes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Quote Request" />

      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 self-start text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to opportunities
      </button>

      <div className="grid gap-6 lg:grid-cols-[minmax(320px,420px)_1fr] lg:items-start">
        {/* Request summary */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6 lg:sticky lg:top-6">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
              {rfq.serviceName}
            </span>
            {rfq.urgent && (
              <span className="rounded-full bg-[#fdf3e9] px-2.5 py-1 text-xs font-medium text-[#ef8c37]">
                Urgent
              </span>
            )}
            {rfq.mine && (
              <span className="rounded-full bg-[#eff6ff] px-2.5 py-1 text-xs font-medium text-[#1e40af]">
                Your consumer request
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#86d845] text-sm font-semibold text-white">
              {rfq.customerName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
            </span>
            <span>
              <span className="block text-base font-semibold text-[#0a1429]">{rfq.customerName}</span>
              <span className="block text-xs text-[#6c727f]">Posted {rfq.submittedAt}</span>
            </span>
          </div>

          <div className="mt-5 border-t border-[#f4f4f4] pt-4">
            <p className="text-sm font-semibold text-[#0a1429]">Service requirements</p>
            <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">{rfq.description}</p>
          </div>

          <div className="mt-4 flex border-t border-[#f4f4f4] pt-4">
            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-[#6c727f]">Budget</p>
              <p className="mt-1.5 text-lg font-semibold text-[#5da919]">{rfq.budget}</p>
            </div>
            <div className="mx-4 w-px bg-[#ebebeb]" />
            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-[#6c727f]">Date / Time</p>
              <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#0a1429]">
                {rfq.dateTime}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4 border-t border-[#f4f4f4] pt-4 text-xs text-[#6c727f]">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {rfq.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              Posted {rfq.submittedAt}
            </span>
          </div>

          <button
            onClick={handleAcceptBudget}
            className="mt-5 h-12 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            ✓ Accept quote at {rfq.budget}
          </button>
          <p className="mt-2 text-center text-xs text-[#6c727f]">
            Sends your quote instantly at the customer&apos;s budget
          </p>
          <button
            onClick={messageCustomer}
            className="mt-3 h-11 w-full rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
          >
            Message customer first
          </button>
        </div>

        {/* Respond form */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
            Negotiate your own price
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[#6c727f]">
            The customer&apos;s budget is {rfq.budget}. If your fair price is different, propose it
            here — and use your message to pitch why you&apos;re still worth awarding the job.
          </p>

          {error && (
            <p className="mt-4 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm text-[#b91c1c]">
              {error}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">
                Your quote amount <span className="text-[#e40000]">*</span>
              </label>
              <div className="flex h-12 items-center gap-1.5 rounded-xl border border-[#ebebeb] bg-white px-4 focus-within:border-[#86d845]">
                <span className="text-sm font-semibold text-[#6c727f]">₦</span>
                <input
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder="0"
                  inputMode="numeric"
                  className="min-w-0 flex-1 bg-transparent text-sm text-[#0a1429] outline-none placeholder:text-[#d3d2d3]"
                />
              </div>
            </div>

            {negotiatingUp && (
              <p className="rounded-xl border border-[#fbe3c8] bg-[#fffdf8] px-4 py-3 text-sm leading-relaxed text-[#b45309]">
                You&apos;re quoting ₦{amount} — above the customer&apos;s {rfq.budget} budget. Make
                your pitch count: explain the quality, materials, or experience that justify the
                difference.
              </p>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Estimated timeline</label>
              <div className="flex flex-wrap gap-2">
                {TIMELINE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setTimeline(opt)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      timeline === opt
                        ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                        : "border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Your message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Introduce yourself, explain your approach, and highlight your experience..."
                rows={5}
                className="w-full resize-none rounded-xl border border-[#ebebeb] bg-white px-4 py-3.5 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
              />
            </div>

            <button
              onClick={handleSubmit}
              className={cn(
                "h-12 rounded-xl text-sm font-medium text-white transition-opacity",
                amount.trim() && timeline && message.trim()
                  ? "bg-[#86d845] hover:opacity-90"
                  : "bg-[#c8ec9d]"
              )}
            >
              Submit Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
