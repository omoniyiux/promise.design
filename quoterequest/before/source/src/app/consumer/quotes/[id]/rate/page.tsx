"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Star } from "lucide-react";
import ConfettiBurst from "@/components/shared/ConfettiBurst";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { getInitials } from "@/data/vendors";
import { cn } from "@/lib/utils";

/** Rate your experience — stars, chips, review text → "Review submitted!". */

const RATING_LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent!"];
const WENT_WELL_CHIPS = [
  "Punctual",
  "Professional",
  "Good communication",
  "Quality work",
  "Fair price",
  "Clean",
  "Friendly",
  "Highly skilled",
];
const REVIEW_MAX = 300;

export default function RateVendorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const request = useConsumerRequestsStore((s) => s.requests.find((r) => r.id === id));
  const submitReview = useConsumerRequestsStore((s) => s.setReview);

  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [chips, setChips] = useState<string[]>([]);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);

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
  const vendorName = vendor?.vendorName ?? "Vendor";

  if (submitted) {
    return (
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-6 py-16 text-center">
        <ConfettiBurst />
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.4 }}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-[#86d845]"
        >
          <Star className="h-12 w-12 text-white" fill="white" />
        </motion.span>
        <h1 className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">
          Well done — job complete! 🎉
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-[#6c727f]">
          Thank you for rating {vendorName}. Your feedback helps others find great vendors.
        </p>
        <div className="flex w-full flex-col gap-3 pt-4">
          <button
            onClick={() => router.push("/consumer/quotes?tab=completed")}
            className="h-13 w-full rounded-2xl bg-[#86d845] px-6 py-3.5 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            View Completed Jobs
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

  const toggleChip = (chip: string) =>
    setChips((c) => (c.includes(chip) ? c.filter((x) => x !== chip) : [...c, chip]));

  const handleSubmit = () => {
    if (rating === 0) return;
    submitReview(request.id, rating, review.trim() || undefined);
    setSubmitted(true);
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
          Rate your experience
        </h1>
      </div>

      {/* Vendor */}
      <div className="flex items-center gap-4 rounded-2xl bg-[#f6f7fa] p-5">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-xl font-semibold text-white">
          {getInitials(vendorName)[0]}
        </span>
        <div>
          <p className="text-lg font-semibold text-[#0a1429]">{vendorName}</p>
          <p className="text-base text-[#6c727f]">{request.serviceName}</p>
        </div>
      </div>

      {/* Stars */}
      <section>
        <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
          How would you rate this vendor?
        </h2>
        <div className="mt-4 flex items-center justify-center gap-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              onClick={() => setRating(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(0)}
              aria-label={`${i} star${i > 1 ? "s" : ""}`}
              className="transition-transform hover:scale-110 active:scale-95"
            >
              <Star
                className="h-12 w-12"
                fill={i <= (hovered || rating) ? "#f5a623" : "transparent"}
                stroke={i <= (hovered || rating) ? "#f5a623" : "#d3d2d3"}
                strokeWidth={1.5}
              />
            </button>
          ))}
        </div>
        {rating > 0 && (
          <p className="mt-3 text-center text-lg font-semibold text-[#5da919]">
            {RATING_LABELS[rating]}
          </p>
        )}
      </section>

      {/* Chips */}
      <section>
        <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">What went well?</h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {WENT_WELL_CHIPS.map((chip) => (
            <button
              key={chip}
              onClick={() => toggleChip(chip)}
              className={cn(
                "rounded-full px-4 py-2.5 text-base font-medium transition-all active:scale-[0.97]",
                chips.includes(chip)
                  ? "bg-[#86d845] text-white"
                  : "border border-[#ebebeb] bg-white text-[#0a1429] hover:border-[#86d845]"
              )}
            >
              {chip}
            </button>
          ))}
        </div>
      </section>

      {/* Review */}
      <section>
        <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">Leave a review</h2>
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value.slice(0, REVIEW_MAX))}
          placeholder="Tell others about your experience with this vendor..."
          rows={4}
          className="mt-3 w-full resize-none rounded-2xl border border-[#ebebeb] bg-white p-4 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
        />
        <p className="mt-1 text-right text-sm text-[#a9aeb8]">
          {review.length}/{REVIEW_MAX}
        </p>
      </section>

      {/* Actions */}
      <div className="flex flex-col gap-3 border-t border-[#f4f4f4] pt-5">
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className={cn(
            "h-13 w-full rounded-2xl px-6 py-3.5 text-base font-medium transition-all",
            rating > 0
              ? "bg-[#86d845] text-white hover:opacity-90 active:scale-[0.99]"
              : "cursor-not-allowed bg-[#f0f1f5] text-[#a9aeb8]"
          )}
        >
          Submit review
        </button>
        <button
          onClick={() => router.push("/consumer/quotes")}
          className="py-2 text-base font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
