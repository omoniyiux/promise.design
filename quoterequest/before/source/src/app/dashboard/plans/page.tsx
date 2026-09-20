"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import Modal from "@/components/dashboard/Modal";
import PlanCards from "@/components/plans/PlanCards";
import BackLink from "@/components/shared/BackLink";
import { useActiveBusiness, useVendorStore } from "@/store/useVendorStore";

export default function DashboardPlansPage() {
  const biz = useActiveBusiness();
  const renewSubscription = useVendorStore((s) => s.renewSubscription);
  const cancelSubscription = useVendorStore((s) => s.cancelSubscription);

  const [cancelOpen, setCancelOpen] = useState(false);
  const [renewed, setRenewed] = useState(false);

  const renews = biz.subscriptionExpiresAt
    ? new Date(biz.subscriptionExpiresAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Plans" />
      <BackLink href="/dashboard/profile" />

      <p className="-mt-2 text-sm text-[#6c727f]">
        Unlock matched quote requests from customers in your area.
      </p>

      {/* Current plan banner */}
      {biz.planId && (
        <div className="flex items-center gap-4 rounded-2xl border border-[#c8ec9d] bg-[#f9fdf4] p-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3fbe9]">
            <ShieldCheck className="h-5 w-5 text-[#5da919]" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#0a1429]">
              You&apos;re on the {biz.planName} plan
            </p>
            <p className="mt-0.5 text-sm text-[#6c727f]">
              {renews ? `Renews ${renews}. ` : ""}Matched requests from customers appear in your Request
              tab.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center">
            <button
              onClick={() => {
                renewSubscription();
                setRenewed(true);
              }}
              className="h-10 rounded-xl bg-[#86d845] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Renew now
            </button>
            <button
              onClick={() => setCancelOpen(true)}
              className="h-10 rounded-xl border border-[#fecaca] px-4 text-sm font-medium text-[#e40000] transition-colors hover:bg-[#fef2f2]"
            >
              Cancel plan
            </button>
          </div>
        </div>
      )}

      {/* Plan cards — choosing one adds it to the cart in the header */}
      <PlanCards />

      {/* Cancel subscription */}
      <Modal open={cancelOpen} onClose={() => setCancelOpen(false)}>
        <h2 className="text-xl font-semibold text-[#0a1429]">Cancel {biz.planName} plan?</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">
          You&apos;ll stop receiving matched quote requests immediately and your listing will no
          longer be prioritised. You can re-subscribe anytime.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => setCancelOpen(false)}
            className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] hover:bg-[#f6f7fa]"
          >
            Keep plan
          </button>
          <button
            onClick={() => {
              cancelSubscription();
              setCancelOpen(false);
            }}
            className="h-11 flex-1 rounded-xl bg-[#e40000] text-sm font-medium text-white hover:opacity-90"
          >
            Cancel subscription
          </button>
        </div>
      </Modal>

      {/* Renewed */}
      <Modal open={renewed} onClose={() => setRenewed(false)}>
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3fbe9] text-2xl">✓</span>
          <h2 className="text-xl font-semibold text-[#0a1429]">Subscription renewed</h2>
          <p className="text-sm leading-relaxed text-[#6c727f]">
            Your {biz.planName} plan has been extended by one month.
          </p>
          <button
            onClick={() => setRenewed(false)}
            className="mt-2 h-11 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
          >
            Done
          </button>
        </div>
      </Modal>
    </div>
  );
}
