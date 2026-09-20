"use client";

import ConsumerHeader from "@/components/consumer/ConsumerHeader";
import ReferralProgram from "@/components/shared/ReferralProgram";
import BackLink from "@/components/shared/BackLink";

/** Referral Program — consumer role. */
export default function ConsumerReferralPage() {
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6">
      <ConsumerHeader title="Referral" />
      <BackLink href="/consumer/profile" />
      <ReferralProgram role="consumer" />
    </div>
  );
}
