"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  BadgeCheck,
  Bell,
  Briefcase,
  Camera,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Eye,
  LayoutGrid,
  Lock,
  LogOut,
  MapPin,
  MessageCircleQuestion,
  Pencil,
  Receipt,
  Search,
  SlidersHorizontal,
  Star,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BusinessSwitcher from "@/components/dashboard/BusinessSwitcher";
import Modal from "@/components/dashboard/Modal";
import { useActiveBusiness, useVendorStore } from "@/store/useVendorStore";
import { useAuthStore } from "@/store/useAuthStore";
import {
  useConsumerRequestsStore,
  selectMyQuotes,
} from "@/store/useConsumerRequestsStore";
import { getPlanQuoteLimit } from "@/components/plans/PlanCards";
import { formatNaira } from "@/store/useCartStore";
import { pickImageFiles } from "@/lib/pickImage";
import { cn } from "@/lib/utils";

export default function DashboardProfilePage() {
  const router = useRouter();
  const biz = useActiveBusiness();
  const firstName = useVendorStore((s) => s.firstName);
  const setProfilePhoto = useVendorStore((s) => s.setProfilePhoto);
  const businesses = useVendorStore((s) => s.businesses);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  // Change password modal state (demo flow — no backend).
  const [pwdOpen, setPwdOpen] = useState(false);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdError, setPwdError] = useState("");
  const [pwdSaved, setPwdSaved] = useState(false);

  // Help & support modal state.
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSent, setSupportSent] = useState(false);

  const displayName = firstName || "Promise";
  const verified = biz.verificationStatus === "verified";
  const quoteLimit = getPlanQuoteLimit(biz.planId);
  const unlimitedPlan = quoteLimit === Infinity;
  const paymentHistory = biz.paymentHistory ?? [];

  // Live stats from the shared request store.
  const requests = useConsumerRequestsStore((s) => s.requests);
  const myQuotes = selectMyQuotes(requests);
  const quotesLeft = unlimitedPlan ? null : Math.max(quoteLimit - myQuotes.length, 0);
  const completedJobs = myQuotes.filter(
    ({ request, response }) => response.status === "accepted" && request.jobStatus === "completed"
  );
  const reviewedJobs = completedJobs.filter(({ request }) => request.reviewRating);
  const avgRating =
    reviewedJobs.length > 0
      ? (
          reviewedJobs.reduce((sum, { request }) => sum + (request.reviewRating ?? 0), 0) /
          reviewedJobs.length
        ).toFixed(1)
      : "—";

  const submitPassword = () => {
    if (newPwd.length < 8) {
      setPwdError("New password must be at least 8 characters.");
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdError("New passwords don't match.");
      return;
    }
    if (!currentPwd) {
      setPwdError("Enter your current password.");
      return;
    }
    setPwdError("");
    setPwdSaved(true);
  };

  const openPwd = () => {
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");
    setPwdError("");
    setPwdSaved(false);
    setPwdOpen(true);
  };

  const changePhoto = async () => {
    const uris = await pickImageFiles(false);
    if (uris.length > 0) setProfilePhoto(uris[0]!);
  };

  const account: {
    label: string;
    Icon: typeof Briefcase;
    onClick?: () => void;
  }[] = [
    { label: "Manage businesses", Icon: Briefcase, onClick: () => setSwitcherOpen(true) },
    { label: "Edit business profile", Icon: Pencil, onClick: () => router.push("/dashboard/listings/edit") },
    { label: "Confirm business (CAC / RC)", Icon: BadgeCheck, onClick: () => router.push("/dashboard/verify") },
    { label: "Earnings", Icon: Wallet, onClick: () => router.push("/dashboard/earnings") },
    { label: "My reviews", Icon: Star, onClick: () => router.push("/dashboard/reviews") },
    { label: "Portfolio", Icon: Briefcase, onClick: () => router.push("/dashboard/portfolio") },
    { label: "Performance analytics", Icon: TrendingUp, onClick: () => router.push("/dashboard/analytics") },
    { label: "Manage subscription", Icon: CreditCard, onClick: () => router.push("/dashboard/plans") },
    { label: "Quote preferences", Icon: SlidersHorizontal, onClick: () => router.push("/dashboard/rfqs?prefs=1") },
    { label: "Referral Program", Icon: Users, onClick: () => router.push("/dashboard/referral") },
    { label: "Notification settings", Icon: Bell, onClick: () => router.push("/dashboard/notifications") },
    { label: "Change password", Icon: Lock, onClick: openPwd },
    { label: "Help & support", Icon: MessageCircleQuestion, onClick: () => { setSupportMessage(""); setSupportSent(false); setSupportOpen(true); } },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Profile" />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(320px,420px)_1fr]">
        {/* Left: identity + stats */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-center rounded-2xl border border-[#ebebeb] bg-white p-8 text-center">
            <div className="relative">
              {biz.profilePhotoUri ? (
                <Image
                  src={biz.profilePhotoUri}
                  alt=""
                  width={112}
                  height={112}
                  unoptimized
                  className="h-28 w-28 rounded-full border-4 border-[#c8ec9d] object-cover"
                />
              ) : (
                <span className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#c8ec9d] bg-[#86d845] text-4xl text-white">
                  {displayName[0]?.toUpperCase()}
                </span>
              )}
              <button
                onClick={changePhoto}
                aria-label="Change photo"
                className="absolute -bottom-0.5 -right-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#86d845] text-white ring-2 ring-white transition-transform hover:scale-105 active:scale-95"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>

            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
              {displayName}
            </h2>

            <button
              onClick={() => setSwitcherOpen(true)}
              className="mt-1 flex items-center gap-1 text-base text-[#6c727f] transition-colors hover:text-[#0a1429]"
            >
              {biz.businessName || (businesses.length > 0 ? "Unnamed business" : "Set up your business")}
              <ChevronDown className="h-4 w-4" />
            </button>

            <div className="mt-3 flex flex-col items-center gap-2">
              <span
                className={cn(
                  "rounded-full border px-3 py-1 text-sm font-medium",
                  verified
                    ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                    : "border-[#fecaca] bg-[#fef2f2] text-[#e40000]"
                )}
              >
                {verified ? "✓ Confirmed" : "Not confirmed"}
              </span>

              <button
                type="button"
                onClick={() => router.push("/dashboard/plans")}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors",
                  biz.planId
                    ? "border-[#c8ec9d] bg-[#f3fbe9] text-[#5da919] hover:bg-[#e9f7d8]"
                    : "border-[#fcd34d] bg-[#fffbeb] text-[#b45309] hover:bg-[#fff3d1]"
                )}
              >
                <Zap className="h-3.5 w-3.5 shrink-0" />
                {biz.planId
                  ? `${biz.planName} · ${unlimitedPlan ? "Unlimited" : `${quotesLeft}/${quoteLimit}`} quotes left`
                  : "No active plan"}
              </button>
            </div>

            <button
              onClick={() => router.push("/consumer")}
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#86d845] text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9] active:scale-[0.98]"
            >
              <Search className="h-4 w-4" />
              Switch to Consumer
            </button>
            <button
              onClick={() => router.push("/dashboard/listings")}
              className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa] active:scale-[0.98]"
            >
              <Eye className="h-4 w-4" />
              Preview public profile
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 divide-x divide-[#f4f4f4] rounded-2xl border border-[#ebebeb] bg-white">
            {[
              { value: String(completedJobs.length), label: "Jobs done" },
              { value: String(avgRating), label: "Avg rating" },
              { value: String(myQuotes.length), label: "Quotes sent" },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-5 text-center">
                <p className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">{stat.value}</p>
                <p className="mt-1 text-sm text-[#6c727f]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Payment history */}
          <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#0a1429]">Payment history</h3>
              <button
                onClick={() => router.push("/dashboard/plans")}
                className="text-sm font-medium text-[#5da919] hover:opacity-80"
              >
                Manage plan
              </button>
            </div>
            {paymentHistory.length === 0 ? (
              <div className="mt-4 flex flex-col items-center gap-2 py-8 text-center">
                <Receipt className="h-7 w-7 text-[#d3d2d3]" />
                <p className="text-sm text-[#6c727f]">No payments yet.</p>
              </div>
            ) : (
              <div className="mt-3 flex flex-col divide-y divide-[#f4f4f4]">
                {paymentHistory.map((p) => (
                  <div key={p.id} className="flex items-center gap-3.5 py-4 first:pt-0 last:pb-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3fbe9] text-[#5da919]">
                      <Receipt className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#0a1429]">
                        {p.planName} Plan{p.qty > 1 ? ` × ${p.qty}` : ""}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#6c727f]">
                        {new Date(p.paidAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}{" "}
                        · {p.method === "card" ? "Card" : "Bank transfer"}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-[#0a1429]">
                      {formatNaira(p.amount)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Business info */}
          {(biz.categoryId || biz.description || biz.serviceArea.length > 0) && (
            <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
              <h3 className="text-base font-semibold text-[#0a1429]">Business Info</h3>
              <div className="mt-3 flex flex-col gap-2 text-sm text-[#6c727f]">
                {biz.categoryId && (
                  <span className="flex items-center gap-2">
                    <LayoutGrid className="h-4 w-4" />
                    {biz.categoryId}
                  </span>
                )}
                {biz.serviceArea.length > 0 && (
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {biz.serviceArea.join(", ")}
                  </span>
                )}
                {biz.description && <p className="mt-1 leading-relaxed">{biz.description}</p>}
              </div>
            </div>
          )}

          {/* Rating */}
          <button
            onClick={() => router.push("/dashboard/reviews")}
            className="rounded-2xl border border-[#ebebeb] bg-white p-6 text-left transition-colors hover:border-[#86d845]"
          >
            <h3 className="text-base font-semibold text-[#0a1429]">Rating</h3>
            <div className="mt-3 flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={cn(
                    "h-6 w-6",
                    s <= Math.round(Number(avgRating) || 0)
                      ? "fill-[#f59e0b] text-[#f59e0b]"
                      : "fill-[#d3d2d3] text-[#d3d2d3]"
                  )}
                />
              ))}
              <span className="ml-2 text-lg font-semibold text-[#0a1429]">{avgRating}</span>
              <span className="text-sm text-[#6c727f]">
                ({reviewedJobs.length} review{reviewedJobs.length === 1 ? "" : "s"})
              </span>
            </div>
          </button>
        </div>

        {/* Right: account menu */}
        <div className="flex flex-col gap-5">
          <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <h3 className="text-base font-semibold text-[#0a1429]">Account</h3>
            <div className="mt-3 flex flex-col divide-y divide-[#f4f4f4]">
              {account.map((item) => (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className={cn(
                    "group flex w-full items-center gap-3.5 py-4 text-left transition-colors",
                    item.onClick ? "hover:bg-[#fdfdfd]" : "cursor-default"
                  )}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f6f7fa] text-[#6c727f] transition-colors group-hover:bg-[#f3fbe9] group-hover:text-[#5da919]">
                    <item.Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1 text-base font-medium text-[#0a1429]">{item.label}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#d3d2d3]" />
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              useAuthStore.getState().signOut();
              router.push("/login");
            }}
            className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#fecaca] text-sm font-medium text-[#e40000] transition-colors hover:bg-[#fef2f2] active:scale-[0.99]"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      </div>

      <BusinessSwitcher open={switcherOpen} onClose={() => setSwitcherOpen(false)} />

      {/* Change password */}
      <Modal open={pwdOpen} onClose={() => setPwdOpen(false)}>
        {pwdSaved ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3fbe9] text-2xl">✓</span>
            <h2 className="text-xl font-semibold text-[#0a1429]">Password updated</h2>
            <p className="text-sm text-[#6c727f]">Use your new password the next time you sign in.</p>
            <button
              onClick={() => setPwdOpen(false)}
              className="mt-2 h-11 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-[#0a1429]">Change password</h2>
            <div className="mt-5 flex flex-col gap-4">
              {[
                { label: "Current password", value: currentPwd, set: setCurrentPwd },
                { label: "New password", value: newPwd, set: setNewPwd },
                { label: "Confirm new password", value: confirmPwd, set: setConfirmPwd },
              ].map((field) => (
                <div key={field.label} className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#0a1429]">{field.label}</label>
                  <input
                    type="password"
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#ebebeb] px-4 text-sm text-[#0a1429] outline-none focus:border-[#86d845]"
                  />
                </div>
              ))}
              {pwdError && <p className="text-sm text-[#e40000]">{pwdError}</p>}
              <button
                onClick={submitPassword}
                className="h-12 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Update password
              </button>
            </div>
          </>
        )}
      </Modal>

      {/* Help & support */}
      <Modal open={supportOpen} onClose={() => setSupportOpen(false)}>
        {supportSent ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3fbe9] text-2xl">✓</span>
            <h2 className="text-xl font-semibold text-[#0a1429]">Message sent</h2>
            <p className="text-sm leading-relaxed text-[#6c727f]">
              Our support team will get back to you within 24 hours.
            </p>
            <button
              onClick={() => setSupportOpen(false)}
              className="mt-2 h-11 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-[#0a1429]">Help &amp; support</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#6c727f]">
              Tell us what you need help with and we&apos;ll get back to you.
            </p>
            <textarea
              value={supportMessage}
              onChange={(e) => setSupportMessage(e.target.value)}
              rows={5}
              placeholder="Describe your issue or question..."
              className="mt-4 w-full resize-none rounded-xl border border-[#ebebeb] px-4 py-3 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
            />
            <button
              onClick={() => supportMessage.trim() && setSupportSent(true)}
              disabled={!supportMessage.trim()}
              className={cn(
                "mt-4 h-12 w-full rounded-xl text-sm font-medium text-white transition-opacity",
                supportMessage.trim() ? "bg-[#86d845] hover:opacity-90" : "bg-[#c8ec9d]"
              )}
            >
              Send message
            </button>
            <p className="mt-3 text-center text-xs text-[#6c727f]">
              Or email us at{" "}
              <a href="mailto:support@quoterequest.ng" className="font-medium text-[#5da919]">
                support@quoterequest.ng
              </a>
            </p>
          </>
        )}
      </Modal>
    </div>
  );
}
