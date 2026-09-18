"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlarmClock,
  Check,
  ChevronRight,
  CircleCheck,
  Eye,
  LayoutGrid,
  MapPin,
  MessageCircle,
  MonitorPlay,
  Pencil,
  Star,
  Zap,
} from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import {
  useConsumerRequestsStore,
  selectMyQuotes,
  selectOpportunities,
} from "@/store/useConsumerRequestsStore";
import {
  useActiveBusiness,
  useVendorStore,
  computeActivationState,
  TOTAL_LISTING_STEPS,
} from "@/store/useVendorStore";
import { getPlanQuoteLimit } from "@/components/plans/PlanCards";
import { cn } from "@/lib/utils";

const QUOTE_STATUS_STYLES: Record<string, string> = {
  pending: "bg-[#fdf3e9] text-[#ef8c37]",
  accepted: "bg-[#f3fbe9] text-[#5da919]",
  declined: "bg-[#f4f4f4] text-[#6c727f]",
};

const ACTIVITY_SEED = [
  { icon: LayoutGrid, tint: "bg-[#f3fbe9] text-[#5da919]", text: "New request matched — Catering in Lekki, Lagos", time: "2h ago", unread: true },
  { icon: Eye, tint: "bg-[#f4f4f4] text-[#6c727f]", text: "Adaeze O. viewed your profile", time: "4h ago", unread: false },
  { icon: Star, tint: "bg-[#fdf3e9] text-[#ef8c37]", text: "You received a 5-star review from Tunde B.", time: "Yesterday", unread: false },
  { icon: CircleCheck, tint: "bg-[#f3fbe9] text-[#5da919]", text: "Payment of ₦140,000 confirmed by Adaeze O.", time: "2d ago", unread: false },
  { icon: MessageCircle, tint: "bg-[#f3e9fd] text-[#8b5cf6]", text: "Fatima A. sent you a message", time: "3d ago", unread: false },
];

function parseNaira(value: string) {
  return Number(value.replace(/[^0-9]/g, "")) || 0;
}

export default function VendorDashboardPage() {
  const router = useRouter();
  const biz = useActiveBusiness();
  const setVerificationDeadline = useVendorStore((s) => s.setVerificationDeadline);

  // Mirror mobile: a fresh unverified business gets a 14-day verification window.
  useEffect(() => {
    if (biz.id && biz.verificationStatus === "unverified" && !biz.verificationDeadline) {
      const d = new Date();
      d.setDate(d.getDate() + 14);
      setVerificationDeadline(d.toISOString());
    }
  }, [biz.id, biz.verificationStatus, biz.verificationDeadline, setVerificationDeadline]);

  const activation = computeActivationState(biz);
  const verified = biz.verificationStatus === "verified";
  const listingDone = biz.isListingComplete || biz.completedSteps.length >= TOTAL_LISTING_STEPS;

  // Shared request store: my quotes and open opportunities.
  const requests = useConsumerRequestsStore((s) => s.requests);
  const myQuotes = selectMyQuotes(requests);
  const openRfqs = selectOpportunities(requests);

  // Performance: completed jobs = my accepted quotes on completed requests.
  const completedJobs = myQuotes.filter(
    ({ request, response }) => response.status === "accepted" && request.jobStatus === "completed"
  );
  const totalEarned = completedJobs.reduce(
    (sum, { response }) => sum + parseNaira(response.quote),
    0
  );
  const hasActivity = completedJobs.length > 0 || myQuotes.length > 0;
  const monthChip = new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" });

  // Verification banner countdown.
  const daysLeft = biz.verificationDeadline
    ? Math.max(0, Math.ceil((new Date(biz.verificationDeadline).getTime() - Date.now()) / 86_400_000))
    : null;
  const deadlineLabel = biz.verificationDeadline
    ? new Date(biz.verificationDeadline).toLocaleDateString("en-GB", { day: "numeric", month: "long" })
    : null;

  // Listing completeness — same six sections as the Listings page.
  const sections = [
    Boolean(biz.businessName),
    Boolean(biz.description),
    biz.tags.length > 0,
    biz.workPhotos.length > 0,
    biz.serviceArea.length > 0,
    Boolean(biz.website) || biz.noWebsite,
  ];
  const completePct = Math.round((sections.filter(Boolean).length / 6) * 100);
  const stillNeeded = [
    ...(!biz.businessName || !biz.description
      ? [{ label: "Business name & description", cta: "Add info" }]
      : []),
    ...(biz.serviceArea.length === 0 ? [{ label: "Service areas", cta: "Add areas" }] : []),
    ...(biz.workPhotos.length < 3 ? [{ label: "Work photos (min. 3)", cta: "Add photos" }] : []),
  ];

  const setupDone = [true, listingDone, verified].filter(Boolean).length;
  const isLive = activation === "active";

  const planTotal = getPlanQuoteLimit(biz.planId);
  const planUnlimited = planTotal === Infinity;

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Dashboard" />

      {/* Status hero — mirrors the mobile app's activation card */}
      <div
        className={cn(
          "rounded-2xl border border-[#ebebeb] border-l-4 bg-white p-6 sm:p-8",
          isLive ? "border-l-[#86d845]" : "border-l-[#ef8c37]"
        )}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <span
              className={cn(
                "rounded-full px-3 py-1 text-sm font-semibold",
                isLive ? "bg-[#f3fbe9] text-[#5da919]" : "bg-[#fdf3e9] text-[#b45309]"
              )}
            >
              {isLive ? "Active" : "Account Active"}
            </span>
            <span className="mt-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f6f7fa]">
              {isLive ? (
                <MonitorPlay className="h-8 w-8 text-[#86d845]" />
              ) : (
                <Zap className="h-8 w-8 text-[#ef8c37]" />
              )}
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.24px] text-[#0a1429] sm:text-3xl">
              {isLive ? "You're live on Quote Request" : "Welcome! Let's get you set up"}
            </h2>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-[#6c727f]">
              {isLive
                ? "Your business is confirmed and subscribed. Matched quote requests from customers in your service area appear in your Request tab."
                : "Set up your profile and choose a subscription plan to start receiving quote requests from customers in your area."}
            </p>
            <button
              onClick={() => router.push(isLive ? "/dashboard/rfqs" : "/dashboard/plans")}
              className="mt-5 h-12 rounded-2xl bg-[#86d845] px-8 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.98]"
            >
              {isLive ? "View matched requests" : "View plans"}
            </button>
          </div>
        </div>
      </div>

      {/* Verification banner */}
      {!verified && (
        <button
          onClick={() => router.push("/dashboard/verify")}
          className="flex items-start gap-3 rounded-2xl border border-[#fcd34d] bg-[#fffbeb] p-5 text-left transition-transform active:scale-[0.995]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ef8c37]">
            <AlarmClock className="h-5 w-5 text-white" />
          </span>
          <span className="flex-1">
            <span className="block text-base font-semibold text-[#b45309]">
              {daysLeft !== null ? `${daysLeft} days left to confirm` : "Confirm your business"}
            </span>
            <span className="mt-0.5 block text-sm text-[#6c727f]">
              {deadlineLabel
                ? `Confirm your business by ${deadlineLabel} to keep all features active.`
                : "Upload your CAC certificate or enter your RC number to keep all features active."}
            </span>
          </span>
          <ChevronRight className="mt-2 h-5 w-5 shrink-0 text-[#b45309]" />
        </button>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[2fr_1fr]">
        {/* Main column */}
        <div className="flex min-w-0 flex-col gap-6">
          {/* Performance */}
          <section className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">Performance</h2>
              <span className="rounded-full bg-[#f6f7fa] px-3 py-1 text-xs font-medium text-[#6c727f]">
                {monthChip}
              </span>
            </div>

            {!hasActivity ? (
              <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
                <LayoutGrid className="h-8 w-8 text-[#d3d2d3]" />
                <p className="text-base font-semibold text-[#0a1429]">No activity yet</p>
                <p className="max-w-md text-sm leading-relaxed text-[#6c727f]">
                  Respond to matched requests in the Request tab. Once you complete your first job, your
                  performance stats will appear here.
                </p>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-2 divide-x divide-y divide-[#f4f4f4] border-t border-[#f4f4f4]">
                {[
                  { value: String(completedJobs.length), label: "Jobs completed", sub: "all time" },
                  { value: String(myQuotes.length), label: "Quotes sent", sub: "all time" },
                  { value: "—", label: "Avg rating", sub: "after first review" },
                  { value: `₦${totalEarned.toLocaleString("en-NG")}`, label: "Total earned", sub: "via platform" },
                ].map((stat, i) => (
                  <div key={stat.label} className={cn("px-5 py-5", i % 2 === 0 && "!border-l-0")}>
                    <p className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#6c727f]">{stat.label}</p>
                    <p className="mt-0.5 text-xs text-[#a9aeb8]">{stat.sub}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* New RFQ opportunities */}
          <section className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
                New Request Opportunities
              </h2>
              <Link href="/dashboard/rfqs" className="text-sm font-medium text-[#5da919] hover:opacity-80">
                View all
              </Link>
            </div>

            {openRfqs.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#6c727f]">
                You&apos;ve responded to every matched request — new ones will appear here.
              </p>
            ) : (
              <div className="mt-2 flex flex-col divide-y divide-[#f4f4f4]">
                {openRfqs.map((rfq) => (
                  <div key={rfq.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4 last:pb-0">
                    <div className="min-w-0 flex-1 basis-52">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-base font-medium text-[#0a1429]">{rfq.serviceName}</p>
                        {rfq.urgent && (
                          <span className="rounded-full bg-[#fdf3e9] px-2 py-0.5 text-xs font-medium text-[#ef8c37]">
                            Urgent
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-sm text-[#6c727f]">{rfq.description}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#6c727f]">
                        {rfq.customerName}
                        <span aria-hidden>·</span>
                        <MapPin className="h-3 w-3" />
                        {rfq.location}
                        <span aria-hidden>·</span>
                        {rfq.submittedAt}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-[#5da919]">{rfq.budget}</p>
                    <button
                      onClick={() => router.push(`/dashboard/rfqs/${rfq.id}`)}
                      className="flex h-9 shrink-0 items-center justify-center rounded-xl bg-[#86d845] px-3.5 text-sm font-medium text-white transition-all hover:opacity-90 active:scale-[0.97]"
                    >
                      Send Quote
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent activity */}
          <section className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
                Recent Activity
              </h2>
              <Link href="/dashboard/rfqs" className="text-sm font-medium text-[#5da919] hover:opacity-80">
                See Requests →
              </Link>
            </div>
            <div className="mt-2 flex flex-col divide-y divide-[#f4f4f4]">
              {ACTIVITY_SEED.map((item) => (
                <div key={item.text} className="flex items-center gap-3.5 py-4 last:pb-0">
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", item.tint)}>
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-[#0a1429]">{item.text}</span>
                    <span className="mt-0.5 block text-xs text-[#6c727f]">{item.time}</span>
                  </span>
                  {item.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-[#86d845]" />}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right rail */}
        <div className="flex min-w-0 flex-col gap-6">
          {/* Getting started */}
          {!(listingDone && verified) && (
            <section className="rounded-2xl border border-[#ebebeb] bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
                  Getting started
                </h2>
                <span className="rounded-full bg-[#f3fbe9] px-2.5 py-1 text-xs font-medium text-[#5da919]">
                  {setupDone} of 3 complete
                </span>
              </div>
              <div className="mt-4 flex flex-col gap-5">
                {[
                  { done: true, title: "Account created", desc: "You're signed up and ready to go" },
                  { done: listingDone, title: "Set up your business profile", desc: "Add your services, photos, and business details", cta: "Set up business", href: "/dashboard/listings/edit" },
                  { done: verified, title: "Confirm your business", desc: "Upload CAC certificate or enter your RC number", cta: "Confirm now", href: "/dashboard/verify" },
                ].map((step, i) => (
                  <div key={step.title} className="flex items-start gap-3">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                        step.done ? "bg-[#86d845] text-white" : "bg-[#f4f4f4] text-[#6c727f]"
                      )}
                    >
                      {step.done ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-sm font-semibold",
                          step.done ? "text-[#5da919]" : "text-[#0a1429]"
                        )}
                      >
                        {step.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-[#6c727f]">
                        {step.desc}
                      </span>
                      {!step.done && step.cta && (
                        <Link
                          href={step.href!}
                          className="mt-1.5 inline-block text-sm font-semibold text-[#5da919] hover:opacity-80"
                        >
                          {step.cta} →
                        </Link>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* My Business Profile */}
          <section className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
                My Business Profile
              </h2>
              <span className="rounded-full bg-[#f3fbe9] px-2.5 py-1 text-xs font-medium text-[#5da919]">
                {completePct}% complete
              </span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#f4f4f4]">
              <div
                className="h-full rounded-full bg-[#86d845] transition-all duration-500"
                style={{ width: `${completePct}%` }}
              />
            </div>

            {stillNeeded.length > 0 && (
              <div className="mt-4 rounded-xl border border-[#fcd34d] bg-[#fffbeb] p-4">
                <p className="text-sm font-semibold text-[#b45309]">Still needed:</p>
                <div className="mt-2 flex flex-col gap-2">
                  {stillNeeded.map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-2">
                      <span className="text-sm text-[#b45309]">· {item.label}</span>
                      <Link
                        href="/dashboard/listings/edit"
                        className="shrink-0 rounded-full bg-[#fcd34d] px-3 py-1 text-xs font-semibold text-[#78350f] transition-transform hover:scale-[1.03]"
                      >
                        {item.cta} →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 flex gap-3">
              <Link
                href="/dashboard/listings"
                className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <Eye className="h-4 w-4" />
                Preview
              </Link>
              <Link
                href="/dashboard/listings/edit"
                className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
              >
                <Pencil className="h-4 w-4" />
                Edit profile
              </Link>
            </div>
          </section>

          {/* Recent quotes */}
          <section className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">Recent Quotes</h2>
              <Link
                href="/dashboard/rfqs?tab=quotes"
                className="text-sm font-medium text-[#5da919] hover:opacity-80"
              >
                View all
              </Link>
            </div>
            <div className="mt-2 flex flex-col divide-y divide-[#f4f4f4]">
              {myQuotes.slice(0, 4).map(({ request, response }) => (
                <Link
                  key={response.id}
                  href={`/dashboard/quotes/${request.id}`}
                  className="flex items-center gap-3 py-4 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#0a1429]">
                      {request.serviceName}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#6c727f]">
                      {request.customerName} · {response.respondedAt}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-[#0a1429]">{response.quote}</p>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium capitalize",
                      QUOTE_STATUS_STYLES[response.status] ?? QUOTE_STATUS_STYLES.pending
                    )}
                  >
                    {response.status}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Plan usage / tips */}
          <section className="rounded-2xl border border-[#c8ec9d] bg-white p-6">
            <div className="flex items-center justify-between">
              {biz.planName ? (
                <span className="rounded-full border border-[#c8ec9d] bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
                  Your plan: {biz.planName}
                </span>
              ) : (
                <span className="rounded-full bg-[#fdf3e9] px-3 py-1 text-sm font-medium text-[#ef8c37]">
                  No plan yet
                </span>
              )}
            </div>
            <h2 className="mt-3 text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
              Start getting matched
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6c727f]">
              Quote requests from customers in your service area are matched to your profile. Make
              sure you&apos;re set up to win.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              {[
                { Icon: Pencil, tint: "text-[#6c727f]", text: "Keep your profile and services up to date" },
                { Icon: Zap, tint: "text-[#ef8c37]", text: "Respond to quote requests within 24 hours" },
                { Icon: Star, tint: "text-[#ef8c37]", text: "Ask satisfied customers for reviews" },
              ].map((tip) => (
                <span key={tip.text} className="flex items-center gap-2.5 text-sm text-[#6c727f]">
                  <tip.Icon className={cn("h-4 w-4 shrink-0", tip.tint)} />
                  {tip.text}
                </span>
              ))}
            </div>

            {biz.planId && (
              <>
                <p className="mt-5 border-t border-[#f4f4f4] pt-4 text-sm text-[#6c727f]">
                  {planUnlimited ? (
                    "Unlimited quote requests on your plan"
                  ) : (
                    <>
                      <span className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
                        {Math.max(planTotal - myQuotes.length, 0)}
                      </span>{" "}
                      of {planTotal} quotes left this cycle
                    </>
                  )}
                </p>
                {!planUnlimited && (
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f4f4f4]">
                    <div
                      className="h-full rounded-full bg-[#86d845] transition-all duration-500"
                      style={{ width: `${Math.min((myQuotes.length / planTotal) * 100, 100)}%` }}
                    />
                  </div>
                )}
              </>
            )}
            <Link
              href="/dashboard/plans"
              className="mt-4 flex w-full items-center justify-between rounded-xl border border-[#ebebeb] px-4 py-3 text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
            >
              {biz.planId ? "Manage plan" : "Choose a plan"}
              <ChevronRight className="h-4 w-4 text-[#6c727f]" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
