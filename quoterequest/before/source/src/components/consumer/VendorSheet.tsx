"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, BadgeCheck, Heart, Star } from "lucide-react";
import Modal from "@/components/dashboard/Modal";
import { MOCK_VENDORS, getInitials } from "@/data/vendors";
import { useChatStore } from "@/store/useChatStore";
import { useConsumerStore } from "@/store/useConsumerStore";
import { cn } from "@/lib/utils";

export interface VendorSheetTarget {
  vendorId: string;
  vendorName: string;
  rating: number;
  serviceName: string;
}

/**
 * Vendor mini-profile sheet (mobile bottom sheet → centered modal on web).
 * Falls back to a minimal profile for vendors without a full catalog entry.
 */
export default function VendorSheet({
  target,
  onClose,
}: {
  target: VendorSheetTarget | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const addConversation = useChatStore((s) => s.addConversation);
  const conversations = useChatStore((s) => s.conversations);
  const savedVendorIds = useConsumerStore((s) => s.savedVendorIds);
  const toggleSavedVendor = useConsumerStore((s) => s.toggleSavedVendor);

  const full = target ? MOCK_VENDORS[target.vendorId] : undefined;
  const saved = target ? savedVendorIds.includes(target.vendorId) : false;

  const openChat = () => {
    if (!target) return;
    const id = `vendor_${target.vendorId}`;
    if (!conversations.some((c) => c.id === id)) {
      addConversation({
        id,
        otherPersonId: target.vendorId,
        otherPersonName: target.vendorName,
        otherPersonInitials: getInitials(target.vendorName),
        serviceName: target.serviceName,
        lastMessage: "Start the conversation",
        lastMessageTime: "Just now",
        unreadCount: 0,
      });
    }
    onClose();
    router.push(`/consumer/messages/${id}`);
  };

  return (
    <Modal open={Boolean(target)} onClose={onClose} className="max-w-lg">
      {target && (
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-xl font-semibold text-white">
              {getInitials(target.vendorName)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
                  {target.vendorName}
                </h2>
                {full?.verified && (
                  <span className="flex items-center gap-1 rounded-full border border-[#c8ec9d] bg-[#f3fbe9] px-2 py-0.5 text-xs font-medium text-[#5da919]">
                    <BadgeCheck className="h-3.5 w-3.5" /> Verified
                  </span>
                )}
              </div>
              <span className="mt-1.5 inline-block rounded-full bg-[#f6f7fa] px-2.5 py-1 text-xs font-medium text-[#6c727f]">
                {full?.category ?? target.serviceName}
              </span>
              <div className="mt-1.5 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-4 w-4"
                    fill={i <= Math.round(target.rating) ? "#f5a623" : "#e5e7eb"}
                    strokeWidth={0}
                  />
                ))}
                <span className="text-sm font-medium text-[#6c727f]">{target.rating}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#ebebeb] rounded-2xl bg-[#f6f7fa] py-4">
            {[
              { value: String(full?.completedJobs ?? 0), label: "Jobs done" },
              { value: `${target.rating}★`, label: "Rating" },
              { value: full?.responseTime ?? "N/A", label: "Response" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-2 text-center">
                <span className="text-lg font-semibold text-[#0a1429]">{stat.value}</span>
                <span className="text-sm text-[#6c727f]">{stat.label}</span>
              </div>
            ))}
          </div>

          <p className="text-base leading-relaxed text-[#6c727f]">
            {full?.description ?? "Service provider on Quote Request."}
          </p>

          {/* Recent reviews — visible before accepting a quote */}
          {full && full.reviews.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-[#0a1429]">
                Recent reviews ({full.reviewCount})
              </p>
              {full.reviews.slice(0, 2).map((review) => (
                <div key={review.id} className="rounded-xl bg-[#f6f7fa] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0a1429]">
                      {review.customerName}
                    </span>
                    <span className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5"
                          fill={i <= review.rating ? "#f5a623" : "#d3d2d3"}
                          strokeWidth={0}
                        />
                      ))}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6c727f]">
                    “{review.comment}”
                  </p>
                  <p className="mt-1 text-xs text-[#a9aeb8]">
                    {review.jobType} · {review.date}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => toggleSavedVendor(target.vendorId)}
              aria-label={saved ? "Remove from saved vendors" : "Save vendor"}
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors",
                saved
                  ? "border-[#fda4af] bg-[#fef2f2] text-[#e11d48]"
                  : "border-[#ebebeb] text-[#6c727f] hover:border-[#fda4af] hover:text-[#e11d48]"
              )}
            >
              <Heart className="h-5 w-5" fill={saved ? "currentColor" : "none"} />
            </button>
            <button
              onClick={openChat}
              className="h-12 rounded-full border border-[#ebebeb] px-6 text-base font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
            >
              Chat
            </button>
            <button
              onClick={() => {
                onClose();
                router.push(`/consumer/vendors/${target.vendorId}`);
              }}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#86d845] text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
            >
              View Full Profile <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
