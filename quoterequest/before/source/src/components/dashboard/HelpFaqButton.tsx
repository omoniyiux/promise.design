"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useActiveBusiness, computeActivationState, TOTAL_LISTING_STEPS } from "@/store/useVendorStore";
import Modal from "@/components/dashboard/Modal";
import QuestionIcon from "@/assets/icons/question_filled.svg";

function formatDeadline(iso: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
}

/**
 * "What do I do next?" helper — a "?" button that opens an FAQ modal driven
 * by the vendor's activation state. Shared between DashboardHeader (desktop)
 * and DashboardShell's mobile top bar so the two stay in sync.
 */
export default function HelpFaqButton({ className }: { className?: string }) {
  const biz = useActiveBusiness();
  const [faqOpen, setFaqOpen] = useState(false);

  const activation = computeActivationState(biz);
  const deadline = formatDeadline(biz.verificationDeadline);

  const faq: { q: string; a: string }[] = [
    {
      q: "What is available to me now?",
      a:
        activation === "active"
          ? "Your account is fully active. Browse matched requests in the Opportunities tab and respond to quote requests."
          : "Your account is active. You can browse matched requests, set up your business listing, and choose a plan when you're ready to go live.",
    },
    {
      q: "What is my next action?",
      a:
        activation === "active"
          ? "View matched requests — open the Request tab and respond to opportunities to win jobs."
          : activation === "verified_no_plan"
          ? "Choose a subscription plan on the Plans page to start receiving matched requests."
          : biz.completedSteps.length < TOTAL_LISTING_STEPS
          ? "Complete your business profile on the Business page so customers can find you."
          : "Confirm your business by uploading your CAC certificate to keep all features active.",
    },
    {
      q: "When is confirmation due?",
      a:
        biz.verificationStatus === "verified"
          ? "You're confirmed — nothing more to do here."
          : deadline
          ? `Your confirmation is due by ${deadline}. Uploading your CAC certificate before this date keeps all features active.`
          : "No deadline yet — confirming early builds customer trust and unlocks all features.",
    },
    {
      q: "What will I unlock by completing it?",
      a: "A confirmed, subscribed listing makes you eligible for matched requests — customer quote requests in your service category and area sent directly to you.",
    },
  ];

  return (
    <>
      <button
        type="button"
        aria-label="Help"
        onClick={() => setFaqOpen(true)}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full bg-white p-2.5 text-[#0a1429] transition-all hover:bg-[#f6f7fa] active:scale-95",
          className
        )}
      >
        <QuestionIcon className="h-6 w-6" />
      </button>

      <Modal open={faqOpen} onClose={() => setFaqOpen(false)} className="max-w-lg">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
          What do I do next?
        </h2>
        <div className="mt-4 flex flex-col divide-y divide-[#f4f4f4]">
          {faq.map((item) => (
            <div key={item.q} className="py-4 first:pt-0 last:pb-0">
              <p className="text-base font-semibold text-[#0a1429]">{item.q}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6c727f]">{item.a}</p>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
