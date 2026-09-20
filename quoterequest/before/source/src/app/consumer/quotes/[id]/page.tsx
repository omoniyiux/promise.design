"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Handshake, Hourglass, MapPin, PartyPopper, Pencil, RefreshCw, Star, Timer, XCircle } from "lucide-react";
import VendorSheet, { type VendorSheetTarget } from "@/components/consumer/VendorSheet";
import Modal from "@/components/dashboard/Modal";
import {
  useConsumerRequestsStore,
  isRequestExpired,
  type VendorResponse,
} from "@/store/useConsumerRequestsStore";
import { getInitials } from "@/data/vendors";
import { cn } from "@/lib/utils";

/** Request detail — description, budget, vendor responses and the accept → job → confirm flow. */
export default function ConsumerRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const request = useConsumerRequestsStore((s) => s.requests.find((r) => r.id === id));
  const acceptResponse = useConsumerRequestsStore((s) => s.acceptResponse);
  const declineResponse = useConsumerRequestsStore((s) => s.declineResponse);
  const updateRequest = useConsumerRequestsStore((s) => s.updateRequest);
  const cancelRequest = useConsumerRequestsStore((s) => s.cancelRequest);
  const repostRequest = useConsumerRequestsStore((s) => s.repostRequest);

  const [sheetTarget, setSheetTarget] = useState<VendorSheetTarget | null>(null);
  const [acceptedVendor, setAcceptedVendor] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [editDescription, setEditDescription] = useState("");
  const [editBudget, setEditBudget] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editDateTime, setEditDateTime] = useState("");

  if (!request) {
    return (
      <div className="mx-auto flex w-full max-w-[860px] flex-col items-center gap-4 py-20 text-center">
        <p className="text-lg font-semibold text-[#0a1429]">Request not found</p>
        <Link href="/consumer/quotes" className="text-base font-medium text-[#5da919]">
          Back to My Requests
        </Link>
      </div>
    );
  }

  /* ── "Quote Accepted!" success (mobile screen) ── */
  if (acceptedVendor) {
    return (
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-6 py-16 text-center">
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.4 }}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-[#86d845]"
        >
          <Handshake className="h-12 w-12 text-white" />
        </motion.span>
        <h1 className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">Quote Accepted!</h1>
        <p className="max-w-md text-lg leading-relaxed text-[#6c727f]">
          {acceptedVendor} has been notified. Pay them in cash once the job is done to your
          satisfaction.
        </p>
        <div className="flex w-full flex-col gap-3 pt-4">
          <button
            onClick={() => router.push("/consumer/quotes")}
            className="h-13 w-full rounded-2xl bg-[#86d845] px-6 py-3.5 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            View My Requests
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

  const visibleResponses = request.responses.filter((r) => r.status !== "declined");
  const hasAccepted = request.responses.some((r) => r.status === "accepted");
  const expired = isRequestExpired(request);
  const cancelled = request.status === "cancelled";
  // The request can be changed or withdrawn as long as no vendor has been hired.
  const editable = request.status === "active" && !hasAccepted && !expired;

  const handleAccept = (resp: VendorResponse) => {
    acceptResponse(request.id, resp.id);
    setAcceptedVendor(resp.vendorName);
  };

  const openEdit = () => {
    setEditDescription(request.description);
    setEditBudget(String(Number(request.budget.replace(/[^0-9]/g, "")) || ""));
    setEditLocation(request.location);
    setEditDateTime(request.dateTime);
    setEditOpen(true);
  };

  const saveEdit = () => {
    if (!editDescription.trim() || !editBudget.trim() || !editLocation.trim()) return;
    updateRequest(request.id, {
      description: editDescription.trim(),
      budget: `₦${Number(editBudget.replace(/[^0-9]/g, "")).toLocaleString("en-NG")}`,
      location: editLocation.trim(),
      dateTime: editDateTime.trim() || "Flexible",
    });
    setEditOpen(false);
  };

  const handleRepost = () => {
    const newId = repostRequest(request.id);
    if (newId) router.push(`/consumer/quotes/${newId}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">Request Detail</h1>
      </div>

      {/* Summary card */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#a8e063] px-4 py-1.5 text-base font-semibold text-[#2d4a0e]">
            {request.serviceName}
          </span>
          <span
            className={cn(
              "rounded-full px-3.5 py-1.5 text-base font-semibold",
              request.status === "completed"
                ? "bg-[#f4f4f4] text-[#6c727f]"
                : cancelled
                ? "bg-[#fef2f2] text-[#e40000]"
                : expired
                ? "bg-[#f4f4f4] text-[#6c727f]"
                : "bg-[#fffbeb] text-[#b45309]"
            )}
          >
            {request.status === "completed"
              ? "Completed"
              : cancelled
              ? "Cancelled"
              : expired
              ? "Expired"
              : "Active"}
          </span>
        </div>
        <p className="mt-3 text-sm text-[#a9aeb8]">Submitted {request.submittedAt}</p>

        {/* Manage the request while it's still open */}
        {editable && (
          <div className="mt-4 flex gap-3 border-t border-[#f4f4f4] pt-4">
            <button
              onClick={openEdit}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:border-[#86d845]"
            >
              <Pencil className="h-4 w-4" /> Edit request
            </button>
            <button
              onClick={() => setCancelOpen(true)}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#fecaca] text-sm font-medium text-[#e40000] transition-colors hover:bg-[#fef2f2]"
            >
              <XCircle className="h-4 w-4" /> Cancel request
            </button>
          </div>
        )}

        {/* Cancelled or expired → offer a fresh repost */}
        {(cancelled || expired) && (
          <div className="mt-4 border-t border-[#f4f4f4] pt-4">
            <p className="text-sm leading-relaxed text-[#6c727f]">
              {cancelled
                ? "This request was cancelled — vendors can no longer see it."
                : "This request expired without a hire — vendors can no longer see it."}
            </p>
            <button
              onClick={handleRepost}
              className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#86d845] text-sm font-medium text-white transition-all hover:opacity-90"
            >
              <RefreshCw className="h-4 w-4" /> Repost request
            </button>
          </div>
        )}
      </div>

      {/* Description */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#a9aeb8]">Description</p>
        <p className="mt-2 text-base leading-relaxed text-[#0a1429]">{request.description}</p>
      </div>

      {/* Budget + date/time */}
      <div className="grid grid-cols-2 divide-x divide-[#ebebeb] rounded-2xl border border-[#ebebeb] bg-white">
        <div className="p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#a9aeb8]">Budget</p>
          <p className="mt-2 text-xl font-semibold text-[#5da919]">{request.budget}</p>
        </div>
        <div className="p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#a9aeb8]">
            Date / Time
          </p>
          <p className="mt-2 text-base font-semibold leading-relaxed text-[#0a1429]">
            {request.dateTime}
          </p>
        </div>
      </div>

      {/* Location */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#a9aeb8]">Location</p>
        <p className="mt-2 flex items-center gap-1.5 text-base font-semibold text-[#0a1429]">
          <MapPin className="h-4 w-4 text-[#6c727f]" /> {request.location}
        </p>
      </div>

      {/* Responses */}
      <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
        {visibleResponses.length} Vendor Response{visibleResponses.length === 1 ? "" : "s"}
      </h2>

      {visibleResponses.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#ebebeb] bg-white px-6 py-14 text-center">
          <Clock className="h-9 w-9 text-[#d3d2d3]" />
          <p className="max-w-sm text-base leading-relaxed text-[#6c727f]">
            Waiting for vendors to respond. You&apos;ll be notified when quotes arrive.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {visibleResponses.map((resp) => {
            const isAccepted = resp.status === "accepted";
            return (
              <div
                key={resp.id}
                className={cn(
                  "rounded-2xl border p-5",
                  isAccepted ? "border-[#c8ec9d] bg-[#fbfef5]" : "border-[#ebebeb] bg-white"
                )}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-lg font-semibold text-white">
                    {getInitials(resp.vendorName)[0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-semibold text-[#0a1429]">
                      {resp.vendorName}
                    </p>
                    <button
                      onClick={() =>
                        setSheetTarget({
                          vendorId: resp.vendorId,
                          vendorName: resp.vendorName,
                          rating: resp.rating,
                          serviceName: request.serviceName,
                        })
                      }
                      className="mt-0.5 flex items-center gap-1 text-sm font-medium text-[#f5a623] hover:opacity-80"
                    >
                      <span className="flex items-center gap-0.5">
                        {[1, 2, 3, 4].map((i) => (
                          <Star key={i} className="h-3.5 w-3.5" fill="#f5a623" strokeWidth={0} />
                        ))}
                      </span>
                      {resp.rating} · tap to view profile
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-2xl font-semibold tracking-[-0.24px] text-[#5da919]">
                  {resp.quote}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#6c727f]">{resp.message}</p>
                <div className="mt-3 flex items-center justify-between text-sm text-[#a9aeb8]">
                  <span className="flex items-center gap-1.5">
                    <Timer className="h-4 w-4" /> {resp.timeline}
                  </span>
                  <span>{resp.respondedAt}</span>
                </div>

                {/* Pending → accept/decline */}
                {resp.status === "pending" && !hasAccepted && (
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => handleAccept(resp)}
                      className="h-12 flex-1 rounded-full bg-[#86d845] text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => declineResponse(request.id, resp.id)}
                      className="h-12 flex-1 rounded-full border border-[#ebebeb] text-base font-medium text-[#6c727f] transition-colors hover:bg-[#f6f7fa]"
                    >
                      Decline
                    </button>
                  </div>
                )}

                {/* Accepted → job status banners */}
                {isAccepted && request.jobStatus === "waiting" && (
                  <div className="mt-4 rounded-xl border border-[#ebebeb] bg-[#f6f7fa] p-4">
                    <p className="flex items-start gap-2 text-sm leading-relaxed text-[#6c727f]">
                      <Hourglass className="mt-0.5 h-4 w-4 shrink-0" />
                      Waiting for {resp.vendorName} to start the job.
                    </p>
                    <button
                      onClick={() => router.push(`/consumer/quotes/${request.id}/confirm`)}
                      className="mt-3 h-11 w-full rounded-full border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#ebebeb]"
                    >
                      Mark job as done
                    </button>
                  </div>
                )}
                {isAccepted && request.jobStatus === "in_progress" && (
                  <div className="mt-4 rounded-xl border border-[#fcd34d] bg-[#fffbeb] p-4">
                    <p className="flex items-start gap-2 text-sm leading-relaxed text-[#b45309]">
                      <Hourglass className="mt-0.5 h-4 w-4 shrink-0" />
                      Job in progress — waiting for vendor to mark complete
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#b45309]">
                      Already done? You can mark it complete yourself.
                    </p>
                    <button
                      onClick={() => router.push(`/consumer/quotes/${request.id}/confirm`)}
                      className="mt-3 h-11 w-full rounded-full border border-[#b45309] text-sm font-medium text-[#b45309] transition-colors hover:bg-[#fef3c7]"
                    >
                      Mark job as done
                    </button>
                  </div>
                )}
                {isAccepted && request.jobStatus === "vendor_marked_done" && (
                  <div className="mt-4 rounded-xl border border-[#c8ec9d] bg-[#f3fbe9] p-4">
                    <p className="flex items-center gap-2 text-base font-semibold text-[#0a1429]">
                      <PartyPopper className="h-4 w-4 shrink-0 text-[#5da919]" />
                      Vendor marked this job complete
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6c727f]">
                      Please confirm the job was completed to your satisfaction before releasing
                      any payment and leaving a review.
                    </p>
                    <button
                      onClick={() => router.push(`/consumer/quotes/${request.id}/confirm`)}
                      className="mt-3 h-12 w-full rounded-full bg-[#86d845] text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
                    >
                      Confirm &amp; Rate Vendor
                    </button>
                  </div>
                )}
                {isAccepted && request.jobStatus === "completed" && (
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f4f4f4] p-4">
                    <p className="text-sm font-medium text-[#6c727f]">
                      Job completed {request.completedAt ? `· ${request.completedAt}` : ""}
                    </p>
                    {request.reviewRating && (
                      <span className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            className="h-4 w-4"
                            fill={i <= (request.reviewRating ?? 0) ? "#f5a623" : "#d3d2d3"}
                            strokeWidth={0}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <VendorSheet target={sheetTarget} onClose={() => setSheetTarget(null)} />

      {/* Edit request */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)}>
        <h2 className="text-xl font-semibold text-[#0a1429]">Edit request</h2>
        <p className="mt-1 text-sm text-[#6c727f]">
          Vendors will see the updated details on your open request.
        </p>
        <label className="mt-5 block text-sm font-medium text-[#0a1429]">Description</label>
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          rows={4}
          className="mt-2 w-full resize-none rounded-xl border border-[#ebebeb] px-4 py-3 text-sm text-[#0a1429] outline-none focus:border-[#86d845]"
        />
        <label className="mt-4 block text-sm font-medium text-[#0a1429]">Budget (₦)</label>
        <input
          value={editBudget}
          onChange={(e) => setEditBudget(e.target.value.replace(/[^0-9]/g, ""))}
          inputMode="numeric"
          className="mt-2 h-12 w-full rounded-xl border border-[#ebebeb] px-4 text-sm text-[#0a1429] outline-none focus:border-[#86d845]"
        />
        <label className="mt-4 block text-sm font-medium text-[#0a1429]">Location</label>
        <input
          value={editLocation}
          onChange={(e) => setEditLocation(e.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-[#ebebeb] px-4 text-sm text-[#0a1429] outline-none focus:border-[#86d845]"
        />
        <label className="mt-4 block text-sm font-medium text-[#0a1429]">Date / time</label>
        <input
          value={editDateTime}
          onChange={(e) => setEditDateTime(e.target.value)}
          placeholder="e.g. Saturday 3PM, or Flexible"
          className="mt-2 h-12 w-full rounded-xl border border-[#ebebeb] px-4 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
        />
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => setEditOpen(false)}
            className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] hover:bg-[#f6f7fa]"
          >
            Cancel
          </button>
          <button
            onClick={saveEdit}
            disabled={!editDescription.trim() || !editBudget.trim() || !editLocation.trim()}
            className={cn(
              "h-11 flex-1 rounded-xl text-sm font-medium text-white transition-opacity",
              editDescription.trim() && editBudget.trim() && editLocation.trim()
                ? "bg-[#86d845] hover:opacity-90"
                : "bg-[#c8ec9d]"
            )}
          >
            Save changes
          </button>
        </div>
      </Modal>

      {/* Cancel request */}
      <Modal open={cancelOpen} onClose={() => setCancelOpen(false)}>
        <h2 className="text-xl font-semibold text-[#0a1429]">Cancel this request?</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">
          Vendors will no longer see it and any pending quotes will be closed. You can repost it
          later if you change your mind.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => setCancelOpen(false)}
            className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] hover:bg-[#f6f7fa]"
          >
            Keep request
          </button>
          <button
            onClick={() => {
              cancelRequest(request.id);
              setCancelOpen(false);
            }}
            className="h-11 flex-1 rounded-xl bg-[#e40000] text-sm font-medium text-white hover:opacity-90"
          >
            Cancel request
          </button>
        </div>
      </Modal>
    </div>
  );
}
