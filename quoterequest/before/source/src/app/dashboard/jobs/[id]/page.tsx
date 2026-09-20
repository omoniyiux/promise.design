"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Check, MapPin, PartyPopper, Star, User, Wrench } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import Modal from "@/components/dashboard/Modal";
import ConfettiBurst from "@/components/shared/ConfettiBurst";
import {
  useConsumerRequestsStore,
  MY_VENDOR_ID,
  type QuoteProgress,
} from "@/store/useConsumerRequestsStore";
import { useChatStore } from "@/store/useChatStore";
import { cn } from "@/lib/utils";

const STEPS: { key: QuoteProgress | "done"; label: string; desc: string }[] = [
  { key: "not_started", label: "Job confirmed", desc: "Customer accepted your quote" },
  { key: "en_route", label: "En route", desc: "You're on your way to the customer" },
  { key: "in_progress", label: "Work in progress", desc: "You've started the job" },
  { key: "done", label: "Marked done", desc: "Waiting for customer confirmation" },
];

export default function DashboardJobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const request = useConsumerRequestsStore((s) => s.requests.find((r) => r.id === id));
  const setResponseProgress = useConsumerRequestsStore((s) => s.setResponseProgress);
  const markJobDone = useConsumerRequestsStore((s) => s.markJobDone);
  const confirmComplete = useConsumerRequestsStore((s) => s.confirmComplete);
  const addConversation = useChatStore((s) => s.addConversation);
  const [confirmDone, setConfirmDone] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const response = request?.responses.find(
    (resp) => resp.vendorId === MY_VENDOR_ID && resp.status === "accepted"
  );

  if (!request || !response) {
    return (
      <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
        <DashboardHeader title="Job Detail" />
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#ebebeb] bg-white px-6 py-24 text-center">
          <p className="text-sm text-[#6c727f]">Job not found.</p>
          <Link href="/dashboard/rfqs?tab=jobs" className="text-sm font-semibold text-[#5da919]">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const progress: QuoteProgress = response.progress ?? "not_started";
  const markedDone =
    request.jobStatus === "vendor_marked_done" || request.jobStatus === "completed";
  const confirmed = request.jobStatus === "completed";

  const currentStepIndex = markedDone
    ? 3
    : progress === "in_progress"
    ? 2
    : progress === "en_route"
    ? 1
    : 0;

  const statusChip = confirmed
    ? { label: "Completed", cls: "bg-[#f3fbe9] text-[#5da919]" }
    : markedDone
    ? { label: "Awaiting confirmation", cls: "bg-[#f3fbe9] text-[#5da919]" }
    : progress === "not_started"
    ? { label: "Confirmed – Upcoming", cls: "bg-[#fdf3e9] text-[#ef8c37]" }
    : { label: "In Progress", cls: "bg-[#eff6ff] text-[#1d4ed8]" };

  const messageCustomer = () => {
    const convId = `job_${request.id}`;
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
      relatedJobId: request.id,
    });
    router.push(`/dashboard/messages/${convId}`);
  };

  const invoiceHref = `/dashboard/invoices?ref=${request.id}&service=${encodeURIComponent(request.serviceName)}&customer=${encodeURIComponent(request.customerName)}&amount=${encodeURIComponent(response.quote)}`;

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Job Detail" />

      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to jobs
        </button>
        <span className={cn("rounded-full px-3 py-1.5 text-sm font-medium", statusChip.cls)}>
          {statusChip.label}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_minmax(300px,380px)] lg:items-start">
        <div className="flex flex-col gap-5">
          {/* Value */}
          <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <span className="rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
              {request.serviceName}
            </span>
            <p className="mt-3 text-4xl font-semibold tracking-[-0.4px] text-[#5da919]">
              {response.quote}
            </p>
            <p className="mt-1 text-sm text-[#6c727f]">Job value</p>
          </div>

          {/* Details */}
          <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <h2 className="text-base font-semibold text-[#0a1429]">Job Details</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <span className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-[#6c727f]" />
                <span className="w-24 shrink-0 text-[#6c727f]">Date</span>
                <span className="font-medium text-[#0a1429]">{request.dateTime}</span>
              </span>
              <span className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#6c727f]" />
                <span className="w-24 shrink-0 text-[#6c727f]">Location</span>
                <span className="font-medium text-[#0a1429]">{request.location}</span>
              </span>
              <span className="flex items-center gap-3">
                <Wrench className="h-4 w-4 text-[#6c727f]" />
                <span className="w-24 shrink-0 text-[#6c727f]">Timeline</span>
                <span className="font-medium text-[#0a1429]">{response.timeline}</span>
              </span>
            </div>
            <div className="mt-4 border-t border-[#f4f4f4] pt-4">
              <p className="text-sm text-[#6c727f]">Request</p>
              <p className="mt-1 text-sm italic leading-relaxed text-[#0a1429]">
                {request.description}
              </p>
            </div>
          </div>

          {/* Customer */}
          <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <h2 className="text-base font-semibold text-[#0a1429]">Customer</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <span className="flex items-center gap-3">
                <User className="h-4 w-4 text-[#6c727f]" />
                <span className="w-24 shrink-0 text-[#6c727f]">Name</span>
                <span className="font-medium text-[#0a1429]">{request.customerName}</span>
              </span>
            </div>
            <button
              onClick={messageCustomer}
              className="mt-5 h-11 w-full rounded-xl border border-[#86d845] bg-[#f3fbe9] text-sm font-medium text-[#5da919] transition-colors hover:bg-[#e9f7d8]"
            >
              Message {request.customerName.split(" ")[0]}
            </button>
          </div>

          {/* Review (once confirmed) */}
          {confirmed && request.reviewRating && (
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

          {/* Primary actions */}
          <div className="flex flex-col gap-3">
            {!markedDone && progress === "not_started" && (
              <button
                onClick={() => setResponseProgress(request.id, response.id, "in_progress")}
                className="h-12 rounded-xl bg-[#3b82f6] text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                🔧 Mark In Progress
              </button>
            )}
            {!markedDone && progress !== "not_started" && (
              <button
                onClick={() => setConfirmDone(true)}
                className="h-12 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                ✓ Mark Job Done
              </button>
            )}
            <Link
              href={invoiceHref}
              className="flex h-12 items-center justify-center rounded-xl border border-[#ebebeb] bg-white text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
            >
              📄 View / Create Invoice
            </Link>
          </div>
        </div>

        {/* Progress stepper */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">Job progress</h2>
          <div className="mt-5 flex flex-col">
            {STEPS.map((step, i) => {
              const reached = i <= currentStepIndex;
              const isNext = !markedDone && i === currentStepIndex + 1;
              const isLast = i === STEPS.length - 1;
              // The step right after the current one is actionable so the
              // vendor can advance the job directly from the timeline.
              const advance =
                step.key === "en_route"
                  ? () => setResponseProgress(request.id, response.id, "en_route")
                  : step.key === "in_progress"
                  ? () => setResponseProgress(request.id, response.id, "in_progress")
                  : step.key === "done"
                  ? () => setConfirmDone(true)
                  : undefined;
              const advanceLabel =
                step.key === "en_route"
                  ? "I'm on my way"
                  : step.key === "in_progress"
                  ? "Start work"
                  : "Mark done";
              return (
                <div key={step.key} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                        reached
                          ? "bg-[#86d845]"
                          : isNext
                          ? "border-2 border-[#86d845] bg-white"
                          : "border-2 border-[#ebebeb] bg-white"
                      )}
                    >
                      {reached && <Check className="h-4 w-4 text-white" strokeWidth={3} />}
                    </span>
                    {!isLast && (
                      <span
                        className={cn("w-0.5 flex-1", i < currentStepIndex ? "bg-[#86d845]" : "bg-[#ebebeb]")}
                      />
                    )}
                  </div>
                  <div className={cn("pb-6", isLast && "pb-0")}>
                    <p className={cn("text-sm font-semibold", reached ? "text-[#0a1429]" : "text-[#a9aeb8]")}>
                      {step.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6c727f]">{step.desc}</p>
                    {isNext && advance && (
                      <button
                        onClick={advance}
                        className="mt-2 rounded-full border border-[#86d845] bg-[#f3fbe9] px-3.5 py-1.5 text-xs font-semibold text-[#5da919] transition-colors hover:bg-[#e9f7d8]"
                      >
                        {advanceLabel} →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {markedDone && !confirmed && (
            <>
              <p className="mt-6 rounded-xl border border-[#fbe3c8] bg-[#fffdf8] px-4 py-3 text-xs leading-relaxed text-[#ef8c37]">
                ⏳ Waiting for {request.customerName} to confirm completion. You&apos;ll be notified
                once they do.
              </p>
              {request.mine ? (
                <p className="mt-3 text-xs italic text-[#6c727f]">
                  This is your own request — switch to your consumer side to confirm and review.
                </p>
              ) : (
                <button
                  onClick={() => {
                    confirmComplete(request.id);
                    setCelebrating(true);
                  }}
                  className="mt-3 text-xs italic text-[#6c727f] hover:text-[#0a1429]"
                >
                  Simulate customer confirmation →
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Job confirmed — celebrate the win */}
      {celebrating && <ConfettiBurst />}
      <Modal open={celebrating} onClose={() => setCelebrating(false)}>
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <PartyPopper className="h-12 w-12 animate-pop text-[#ef8c37]" />
          <h2 className="text-2xl font-semibold text-[#0a1429]">Well done! 🎉</h2>
          <p className="text-2xl font-semibold text-[#5da919]">{response.quote} earned</p>
          <p className="text-sm text-[#6c727f]">
            {request.customerName} confirmed the job. Another happy customer!
          </p>
          <Link
            href={invoiceHref}
            className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
          >
            Share Invoice
          </Link>
          <button
            onClick={() => setCelebrating(false)}
            className="h-11 w-full rounded-xl bg-[#f6f7fa] text-sm font-medium text-[#0a1429] hover:bg-[#ebebeb]"
          >
            Done
          </button>
        </div>
      </Modal>

      {/* Confirm mark-done */}
      <Modal open={confirmDone} onClose={() => setConfirmDone(false)}>
        <h2 className="text-xl font-semibold text-[#0a1429]">Mark Job Done</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">
          Confirm the job for {request.customerName} is complete? The customer will be asked to
          confirm and leave a review.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => setConfirmDone(false)}
            className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] hover:bg-[#f6f7fa]"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              markJobDone(request.id);
              setConfirmDone(false);
            }}
            className="h-11 flex-1 rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
          >
            Confirm
          </button>
        </div>
      </Modal>
    </div>
  );
}
