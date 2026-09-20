"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, CheckCircle2, Flag } from "lucide-react";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { cn } from "@/lib/utils";

/** Confirm Job Complete — mobile "Was the job completed?" screen. */
export default function ConfirmJobCompletePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const request = useConsumerRequestsStore((s) => s.requests.find((r) => r.id === id));
  const confirmComplete = useConsumerRequestsStore((s) => s.confirmComplete);

  const [choice, setChoice] = useState<"done" | "issue" | null>(null);
  const [notes, setNotes] = useState("");
  const [issueReported, setIssueReported] = useState(false);

  if (!request) {
    return (
      <div className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-4 py-20 text-center">
        <p className="text-lg font-semibold text-[#0a1429]">Request not found</p>
        <Link href="/consumer/quotes" className="text-base font-medium text-[#5da919]">
          Back to My Requests
        </Link>
      </div>
    );
  }

  const vendor = request.responses.find((r) => r.status === "accepted");

  if (issueReported) {
    return (
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-6 py-16 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#fff7ed]">
          <AlertTriangle className="h-10 w-10 text-[#ef8c37]" />
        </span>
        <h1 className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">Issue reported</h1>
        <p className="max-w-md text-lg leading-relaxed text-[#6c727f]">
          We&apos;ve flagged this job. Our support team will review the case and reach out within
          24 hours to help resolve it.
        </p>
        <div className="flex w-full flex-col gap-3 pt-4">
          <button
            onClick={() => router.push(`/consumer/quotes/${request.id}`)}
            className="h-13 w-full rounded-2xl bg-[#86d845] px-6 py-3.5 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            Back to Request
          </button>
          <Link
            href="/consumer"
            className="py-2 text-base font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleConfirm = () => {
    if (!choice) return;
    if (choice === "done") {
      confirmComplete(request.id);
      router.push(`/consumer/quotes/${request.id}/rate`);
    } else {
      setIssueReported(true);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
          Confirm Job Complete
        </h1>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-[#f6f7fa] px-6 py-10 text-center">
        <Flag className="h-10 w-10 text-[#86d845]" fill="#86d845" />
        <h2 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
          Was the job completed?
        </h2>
        <p className="text-base text-[#6c727f]">
          {vendor?.vendorName ?? "Vendor"} · {request.serviceName}
        </p>
      </div>

      {/* Yes option */}
      <button
        onClick={() => setChoice("done")}
        className={cn(
          "rounded-2xl border p-5 text-left transition-all",
          choice === "done"
            ? "border-[#86d845] bg-[#fbfef5]"
            : "border-[#ebebeb] bg-white hover:border-[#c8ec9d]"
        )}
      >
        <span className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
              choice === "done" ? "border-[#86d845]" : "border-[#d3d2d3]"
            )}
          >
            {choice === "done" && <span className="h-3 w-3 rounded-full bg-[#86d845]" />}
          </span>
          <span className="flex-1">
            <span className="flex items-center gap-2 text-lg font-semibold text-[#0a1429]">
              <CheckCircle2 className="h-5 w-5 text-[#5da919]" fill="#f3fbe9" /> Yes, job is done
            </span>
            <span className="mt-1 block text-base leading-relaxed text-[#6c727f]">
              The vendor completed the work to my satisfaction
            </span>
          </span>
        </span>
      </button>

      {choice === "done" && (
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[#3f6212]">
            Any notes for the vendor? (optional)
          </span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share any feedback with the vendor..."
            rows={3}
            className="w-full resize-none rounded-2xl border border-[#ebebeb] bg-white p-4 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
          />
        </div>
      )}

      {/* Issue option */}
      <button
        onClick={() => setChoice("issue")}
        className={cn(
          "rounded-2xl border p-5 text-left transition-all",
          choice === "issue"
            ? "border-[#ef4444] bg-[#fef2f2]"
            : "border-[#ebebeb] bg-white hover:border-[#fca5a5]"
        )}
      >
        <span className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
              choice === "issue" ? "border-[#ef4444]" : "border-[#d3d2d3]"
            )}
          >
            {choice === "issue" && <span className="h-3 w-3 rounded-full bg-[#ef4444]" />}
          </span>
          <span className="flex-1">
            <span className="flex items-center gap-2 text-lg font-semibold text-[#0a1429]">
              <AlertTriangle className="h-5 w-5 text-[#ef4444]" /> There&apos;s an issue
            </span>
            <span className="mt-1 block text-base leading-relaxed text-[#6c727f]">
              The work wasn&apos;t done or there&apos;s a problem
            </span>
          </span>
        </span>
      </button>

      {choice === "issue" && (
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[#991b1b]">What went wrong?</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe the issue..."
            rows={3}
            className="w-full resize-none rounded-2xl border border-[#ebebeb] bg-white p-4 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#ef4444]"
          />
        </div>
      )}

      <div className="border-t border-[#f4f4f4] pt-5">
        <button
          onClick={handleConfirm}
          disabled={!choice}
          className={cn(
            "h-13 w-full rounded-2xl px-6 py-3.5 text-base font-medium transition-all",
            choice
              ? "bg-[#86d845] text-white hover:opacity-90 active:scale-[0.99]"
              : "cursor-not-allowed bg-[#f0f1f5] text-[#a9aeb8]"
          )}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}
