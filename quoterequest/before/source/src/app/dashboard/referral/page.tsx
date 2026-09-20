"use client";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import ReferralProgram from "@/components/shared/ReferralProgram";
import BackLink from "@/components/shared/BackLink";

/** Referral Program — vendor role. */
export default function VendorReferralPage() {
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6">
      <DashboardHeader title="Referral" />
      <BackLink href="/dashboard/profile" />
      <ReferralProgram role="vendor" />
    </div>
  );
}
