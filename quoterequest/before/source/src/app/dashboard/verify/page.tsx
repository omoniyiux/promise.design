"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlarmClock, ArrowLeft, Check, Clock, ShieldCheck } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { useActiveBusiness, useVendorStore, getActiveBusiness } from "@/store/useVendorStore";
import { pickImageFiles } from "@/lib/pickImage";
import { cn } from "@/lib/utils";

const WHY = [
  "Confirmed badge shown on your listing",
  "Priority matching with customer requests",
  "Unlock subscription plans",
  "Build customer trust and credibility",
];

export default function DashboardVerifyPage() {
  const router = useRouter();
  const biz = useActiveBusiness();
  const setVerificationStatus = useVendorStore((s) => s.setVerificationStatus);
  const addBusiness = useVendorStore((s) => s.addBusiness);

  const [rcNumber, setRcNumber] = useState("");
  const [docs, setDocs] = useState<{ cac: boolean; id: boolean }>({ cac: false, id: false });

  const verified = biz.verificationStatus === "verified";
  const pending = biz.verificationStatus === "pending";

  const daysLeft = biz.verificationDeadline
    ? Math.max(0, Math.ceil((new Date(biz.verificationDeadline).getTime() - Date.now()) / 86_400_000))
    : 14;

  const submit = () => {
    // Verification needs a business record — create one for fresh accounts.
    const id = getActiveBusiness() ? undefined : addBusiness();
    setVerificationStatus("pending", undefined, id);
  };

  const upload = async (key: "cac" | "id") => {
    const uris = await pickImageFiles(false);
    if (uris.length > 0) setDocs((d) => ({ ...d, [key]: true }));
  };

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Verification" />

      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 self-start text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="mx-auto grid w-full max-w-3xl gap-5">
        {/* Status banner */}
        {verified ? (
          <div className="flex items-center gap-4 rounded-2xl border border-[#c8ec9d] bg-[#f9fdf4] p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#86d845]">
              <ShieldCheck className="h-6 w-6 text-white" />
            </span>
            <div>
              <p className="text-base font-semibold text-[#0a1429]">You&apos;re confirmed</p>
              <p className="mt-0.5 text-sm text-[#6c727f]">
                Your business is confirmed — the badge now shows on your listing.
              </p>
            </div>
          </div>
        ) : pending ? (
          <div className="flex items-center gap-4 rounded-2xl border border-[#93c5fd] bg-[#eff6ff] p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#3b82f6]">
              <Clock className="h-6 w-6 text-white" />
            </span>
            <div>
              <p className="text-base font-semibold text-[#0a1429]">Confirmation in review</p>
              <p className="mt-0.5 text-sm text-[#6c727f]">
                We&apos;re checking your documents — this usually takes less than a business day.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4 rounded-2xl border border-[#fcd34d] bg-[#fffbeb] p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ef8c37]">
              <AlarmClock className="h-6 w-6 text-white" />
            </span>
            <div>
              <p className="text-base font-semibold text-[#0a1429]">Confirm your business</p>
              <p className="mt-0.5 text-sm text-[#6c727f]">
                {daysLeft} days remaining to complete confirmation
              </p>
            </div>
          </div>
        )}

        {!verified && !pending && (
          <>
            {/* RC lookup */}
            <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
              <h2 className="text-base font-semibold text-[#0a1429]">Confirm with RC Number</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#6c727f]">
                We&apos;ll automatically look up your business in the CAC registry using your RC
                number.
              </p>
              <div className="mt-4 flex gap-3">
                <input
                  value={rcNumber}
                  onChange={(e) => setRcNumber(e.target.value)}
                  placeholder="e.g. RC-1234567"
                  className="h-12 min-w-0 flex-1 rounded-xl border border-[#ebebeb] px-4 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
                />
                <button
                  onClick={submit}
                  disabled={!rcNumber.trim()}
                  className={cn(
                    "h-12 shrink-0 rounded-xl px-6 text-sm font-medium text-white transition-all active:scale-[0.98]",
                    rcNumber.trim() ? "bg-[#86d845] hover:opacity-90" : "bg-[#c8ec9d]"
                  )}
                >
                  Look up
                </button>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#ebebeb]" />
                <span className="text-xs font-medium text-[#6c727f]">OR UPLOAD DOCUMENTS</span>
                <div className="h-px flex-1 bg-[#ebebeb]" />
              </div>
            </div>

            {/* Documents */}
            <h2 className="-mb-2 text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
              Required documents
            </h2>
            {(
              [
                { key: "cac", title: "CAC Certificate", desc: "Corporate Affairs Commission registration" },
                { key: "id", title: "Director's ID", desc: "Government-issued photo identification" },
              ] as const
            ).map((doc) => (
              <div
                key={doc.key}
                className="flex items-center gap-4 rounded-2xl border border-[#ebebeb] bg-white p-5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-base font-semibold text-[#0a1429]">{doc.title}</p>
                  <p className="mt-0.5 text-sm text-[#6c727f]">{doc.desc}</p>
                  {docs[doc.key] ? (
                    <p className="mt-1 flex items-center gap-1 text-sm font-medium text-[#5da919]">
                      <Check className="h-4 w-4" /> Uploaded
                    </p>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-[#e40000]">
                      Missing — upload required
                    </p>
                  )}
                </div>
                <button
                  onClick={() => upload(doc.key)}
                  className={cn(
                    "h-10 shrink-0 rounded-full border px-5 text-sm font-medium transition-all active:scale-[0.97]",
                    docs[doc.key]
                      ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                      : "border-[#86d845] text-[#5da919] hover:bg-[#f3fbe9]"
                  )}
                >
                  {docs[doc.key] ? "Replace" : "Upload"}
                </button>
              </div>
            ))}

            {docs.cac && docs.id && (
              <button
                onClick={submit}
                className="h-12 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
              >
                Submit for review
              </button>
            )}
          </>
        )}

        {/* Why it matters */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">Why confirmation matters</h2>
          <div className="mt-3 flex flex-col gap-2.5">
            {WHY.map((line) => (
              <span key={line} className="flex items-center gap-2.5 text-sm text-[#6c727f]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#86d845]" />
                {line}
              </span>
            ))}
          </div>
        </div>

        {/* Dev helper mirroring mobile: simulate approval while backend is mocked */}
        {pending && (
          <button
            onClick={() => setVerificationStatus("verified")}
            className="text-sm italic text-[#6c727f] transition-colors hover:text-[#0a1429]"
          >
            Simulate approval →
          </button>
        )}
      </div>
    </div>
  );
}
