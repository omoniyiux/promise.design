"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, Clock, Inbox, PartyPopper, SlidersHorizontal, Star, X } from "lucide-react";
import ConfettiBurst from "@/components/shared/ConfettiBurst";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import Modal from "@/components/dashboard/Modal";
import {
  useConsumerRequestsStore,
  selectMyQuotes,
  selectOpportunities,
  type ConsumerRequest,
  type VendorResponse,
  type QuoteProgress,
} from "@/store/useConsumerRequestsStore";
import { useActiveBusiness, useVendorStore } from "@/store/useVendorStore";
import { useChatStore } from "@/store/useChatStore";
import { cn } from "@/lib/utils";

type HubTab = "opportunities" | "quotes" | "jobs";

const TABS: { key: HubTab; label: string }[] = [
  { key: "opportunities", label: "Opportunities" },
  { key: "quotes", label: "My Quotes" },
  { key: "jobs", label: "Jobs" },
];

const BUDGET_FILTERS = [
  { key: "all", label: "All" },
  { key: "lt50", label: "<₦50k" },
  { key: "50to200", label: "₦50k–₦200k" },
  { key: "gt200", label: "₦200k+" },
] as const;

/** Quick-pick minimum budgets for the quote-preferences sheet (0 = no minimum). */
const MIN_BUDGET_OPTIONS = [
  { value: 0, label: "No minimum" },
  { value: 50_000, label: "₦50,000" },
  { value: 100_000, label: "₦100,000" },
  { value: 250_000, label: "₦250,000" },
  { value: 500_000, label: "₦500,000" },
];

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

const QUOTE_FILTERS = ["All", "Pending", "Accepted", "Declined"] as const;
const JOB_FILTERS = ["All", "Upcoming", "In Progress", "Completed"] as const;

const STATUS_CHIP: Record<string, string> = {
  pending: "bg-[#fdf3e9] text-[#ef8c37]",
  accepted: "bg-[#f3fbe9] text-[#5da919]",
  declined: "bg-[#fef2f2] text-[#e40000]",
};

function parseNaira(value: string) {
  return Number(value.replace(/[^0-9]/g, "")) || 0;
}

function CategoryChip({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
      {label}
    </span>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="col-span-full flex flex-col items-center gap-3 rounded-2xl border border-[#ebebeb] bg-white px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f6f7fa]">
        <Inbox className="h-6 w-6 text-[#d3d2d3]" />
      </span>
      <p className="text-sm font-semibold text-[#0a1429]">{title}</p>
      <p className="max-w-sm text-sm leading-relaxed text-[#6c727f]">{body}</p>
    </div>
  );
}

/** How a job derived from an accepted quote should read on the vendor side. */
function jobPhase(request: ConsumerRequest, response: VendorResponse) {
  const progress: QuoteProgress = response.progress ?? "not_started";
  if (request.jobStatus === "completed") return "completed" as const;
  if (request.jobStatus === "vendor_marked_done") return "awaiting" as const;
  if (progress === "not_started") return "upcoming" as const;
  return "in_progress" as const;
}

function RFQHubContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as HubTab) || "opportunities";
  const [tab, setTab] = useState<HubTab>(
    TABS.some((t) => t.key === initialTab) ? initialTab : "opportunities"
  );
  const [budgetFilter, setBudgetFilter] = useState<(typeof BUDGET_FILTERS)[number]["key"]>("all");
  const [quoteFilter, setQuoteFilter] = useState<(typeof QUOTE_FILTERS)[number]>("All");
  const [jobFilter, setJobFilter] = useState<(typeof JOB_FILTERS)[number]>("All");

  const biz = useActiveBusiness();
  const requests = useConsumerRequestsStore((s) => s.requests);
  const updateVendorResponse = useConsumerRequestsStore((s) => s.updateVendorResponse);
  const setResponseProgress = useConsumerRequestsStore((s) => s.setResponseProgress);
  const markJobDone = useConsumerRequestsStore((s) => s.markJobDone);
  const confirmComplete = useConsumerRequestsStore((s) => s.confirmComplete);
  const addConversation = useChatStore((s) => s.addConversation);

  type QuoteRow = { request: ConsumerRequest; response: VendorResponse };

  // Revise-offer modal state (declined quotes).
  const [revising, setRevising] = useState<QuoteRow | null>(null);
  const [revisePrice, setRevisePrice] = useState("");
  const [reviseMessage, setReviseMessage] = useState("");
  const [reviseSent, setReviseSent] = useState(false);

  // Job-complete celebration (accepted quote confirmed by customer).
  const [celebrating, setCelebrating] = useState<QuoteRow | null>(null);

  // Quote preferences: hide opportunities below the vendor's minimum budget.
  const minBudget = biz.minBudget ?? 0;
  const setMinBudget = useVendorStore((s) => s.setMinBudget);
  const [prefsOpen, setPrefsOpen] = useState(() => searchParams.get("prefs") === "1");
  const [draftMin, setDraftMin] = useState(minBudget);
  const [prefsSaved, setPrefsSaved] = useState(false);

  const openPrefs = () => {
    setDraftMin(minBudget);
    setPrefsSaved(false);
    setPrefsOpen(true);
  };
  const savePrefs = () => {
    setMinBudget(draftMin);
    setPrefsSaved(true);
  };

  const dismissedIds = biz.dismissedRfqIds ?? [];
  const dismissRfq = useVendorStore((s) => s.dismissRfq);
  const restoreDismissedRfqs = useVendorStore((s) => s.restoreDismissedRfqs);

  const myQuotes = selectMyQuotes(requests);
  const myJobs = myQuotes.filter(({ response }) => response.status === "accepted");

  const allOpen = selectOpportunities(requests).filter((r) => !dismissedIds.includes(r.id));
  const dismissedCount = selectOpportunities(requests).length - allOpen.length;
  const matchedOpen = allOpen.filter((r) => parseNaira(r.budget) >= minBudget);
  const hiddenByMin = allOpen.length - matchedOpen.length;
  const draftMatchCount = allOpen.filter((r) => parseNaira(r.budget) >= draftMin).length;

  const openRfqs = matchedOpen.filter((r) => {
    const n = parseNaira(r.budget);
    if (budgetFilter === "lt50") return n < 50_000;
    if (budgetFilter === "50to200") return n >= 50_000 && n <= 200_000;
    if (budgetFilter === "gt200") return n > 200_000;
    return true;
  });

  const visibleQuotes = myQuotes.filter(
    ({ response }) => quoteFilter === "All" || response.status === quoteFilter.toLowerCase()
  );

  const visibleJobs = myJobs.filter(({ request, response }) => {
    const phase = jobPhase(request, response);
    if (jobFilter === "Completed") return phase === "completed" || phase === "awaiting";
    if (jobFilter === "In Progress") return phase === "in_progress";
    if (jobFilter === "Upcoming") return phase === "upcoming";
    return true;
  });

  const counts: Record<HubTab, number> = {
    opportunities: openRfqs.length,
    quotes: myQuotes.length,
    jobs: myJobs.length,
  };

  const submitRevision = () => {
    if (!revising || !revisePrice.trim()) return;
    updateVendorResponse(revising.request.id, revising.response.id, {
      quote: `₦${Number(revisePrice.replace(/[^0-9]/g, "")).toLocaleString("en-NG")}`,
      message: reviseMessage.trim() || revising.response.message,
      status: "pending",
      respondedAt: "Just now",
    });
    setReviseSent(true);
  };

  const messageCustomer = (name: string, service: string, refId: string) => {
    const convId = `rfq_${refId}`;
    addConversation({
      id: convId,
      otherPersonId: refId,
      otherPersonName: name,
      otherPersonInitials: name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase(),
      serviceName: service,
      lastMessage: "",
      lastMessageTime: "Now",
      unreadCount: 0,
    });
    router.push(`/dashboard/messages/${convId}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Request" />

      <p className="-mt-2 text-sm text-[#6c727f]">
        Matched customer requests, your quotes, and confirmed jobs — all in one place.
      </p>

      {/* Tabs */}
      <div className="flex gap-1 rounded-2xl border border-[#ebebeb] bg-[#f6f7fa] p-1 sm:max-w-md">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex-1 rounded-xl py-2.5 text-sm font-medium transition-colors",
              tab === t.key ? "bg-white font-semibold text-[#0a1429] shadow-sm" : "text-[#6c727f]"
            )}
          >
            {t.label}
            <span className={cn("ml-1.5 text-xs", tab === t.key ? "text-[#5da919]" : "text-[#6c727f]")}>
              {counts[t.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap items-center gap-2">
        {tab === "opportunities" &&
          BUDGET_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setBudgetFilter(f.key)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                budgetFilter === f.key
                  ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                  : "border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
              )}
            >
              {f.label}
            </button>
          ))}
        {tab === "opportunities" && (
          <button
            onClick={openPrefs}
            className={cn(
              "ml-auto flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              minBudget > 0
                ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                : "border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {minBudget > 0 ? `Min budget: ${formatNaira(minBudget)}` : "Quote preferences"}
          </button>
        )}
        {tab === "quotes" &&
          QUOTE_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setQuoteFilter(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                quoteFilter === f
                  ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                  : "border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
              )}
            >
              {f}
            </button>
          ))}
        {tab === "jobs" &&
          JOB_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setJobFilter(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                jobFilter === f
                  ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                  : "border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
              )}
            >
              {f}
            </button>
          ))}
      </div>

      {/* Requests filtered out by the vendor's minimum budget or dismissed */}
      {tab === "opportunities" && (hiddenByMin > 0 || dismissedCount > 0) && (
        <p className="-mt-2 text-xs text-[#6c727f]">
          {hiddenByMin > 0 && (
            <>
              {hiddenByMin} request{hiddenByMin === 1 ? "" : "s"} below your{" "}
              {formatNaira(minBudget)} minimum {hiddenByMin === 1 ? "is" : "are"} hidden.{" "}
              <button onClick={openPrefs} className="font-medium text-[#5da919] hover:underline">
                Adjust
              </button>
              {dismissedCount > 0 && " · "}
            </>
          )}
          {dismissedCount > 0 && (
            <>
              {dismissedCount} dismissed.{" "}
              <button
                onClick={() => restoreDismissedRfqs()}
                className="font-medium text-[#5da919] hover:underline"
              >
                Restore
              </button>
            </>
          )}
        </p>
      )}

      {/* Opportunities */}
      {tab === "opportunities" && (
        <div className="grid gap-4 lg:grid-cols-2">
          {openRfqs.length === 0 ? (
            <EmptyState
              title="No open opportunities"
              body="You've responded to every matched request. New requests in your category will appear here."
            />
          ) : (
            openRfqs.map((rfq) => (
              <div
                key={rfq.id}
                role="button"
                tabIndex={0}
                onClick={() => router.push(`/dashboard/rfqs/${rfq.id}`)}
                onKeyDown={(e) => e.key === "Enter" && router.push(`/dashboard/rfqs/${rfq.id}`)}
                className="group flex cursor-pointer flex-col gap-3 rounded-2xl border border-[#ebebeb] bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#86d845] hover:shadow-lg hover:shadow-[#86d845]/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <CategoryChip label={rfq.serviceName} />
                    {rfq.urgent && (
                      <span className="rounded-full bg-[#fdf3e9] px-2.5 py-1 text-xs font-medium text-[#ef8c37]">
                        Urgent
                      </span>
                    )}
                    {rfq.mine && (
                      <span className="rounded-full bg-[#eff6ff] px-2.5 py-1 text-xs font-medium text-[#1e40af]">
                        Your consumer request
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-xs text-[#6c727f]">{rfq.submittedAt}</span>
                    <button
                      type="button"
                      aria-label="Not interested"
                      title="Not interested"
                      onClick={(e) => {
                        e.stopPropagation();
                        dismissRfq(rfq.id);
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#a9aeb8] transition-colors hover:bg-[#fef2f2] hover:text-[#e40000]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </span>
                </div>

                <p className="text-base font-medium leading-snug text-[#0a1429]">{rfq.description}</p>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-[#6c727f]">
                    <MapPin className="h-3.5 w-3.5" />
                    {rfq.location} · {rfq.customerName}
                  </span>
                  <span className="text-base font-semibold text-[#5da919]">{rfq.budget}</span>
                </div>

                <span className="mt-1 self-start text-sm font-semibold text-[#5da919]">
                  View &amp; respond →
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {/* My Quotes */}
      {tab === "quotes" && (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {visibleQuotes.length === 0 ? (
            <EmptyState
              title="No quotes here"
              body="Respond to an opportunity and your quotes will appear here with their status."
            />
          ) : (
            visibleQuotes.map(({ request, response }) => {
              const phase =
                response.status === "accepted" ? jobPhase(request, response) : null;
              const progress: QuoteProgress = response.progress ?? "not_started";
              const completed = phase === "completed";
              return (
                <div
                  key={response.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#ebebeb] bg-white p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <CategoryChip label={request.serviceName} />
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-medium capitalize",
                        completed ? STATUS_CHIP.accepted : STATUS_CHIP[response.status]
                      )}
                    >
                      {completed ? "Completed" : response.status}
                    </span>
                  </div>

                  <p className="text-sm text-[#6c727f]">
                    Your quote{" "}
                    <Link
                      href={`/dashboard/quotes/${request.id}`}
                      className="text-xl font-semibold text-[#5da919] hover:underline"
                    >
                      {response.quote}
                    </Link>
                  </p>
                  <p className="line-clamp-2 text-sm leading-relaxed text-[#0a1429]">
                    {response.message}
                  </p>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6c727f]">
                    <span>{request.customerName}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {request.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {response.respondedAt}
                    </span>
                  </p>

                  {/* Accepted flow: progress, mark done, confirmation */}
                  {response.status === "accepted" && !completed && (
                    <>
                      {phase !== "awaiting" ? (
                        <>
                          <p className="rounded-xl border border-[#c8ec9d] bg-[#f3fbe9] px-4 py-3 text-sm leading-relaxed text-[#5da919]">
                            🎉 Quote accepted! Coordinate with the customer and mark done when finished.
                          </p>
                          <div className="flex items-center gap-3 text-sm">
                            <span className="rounded-full bg-[#f4f4f4] px-3 py-1.5 font-medium text-[#6c727f]">
                              {progress === "not_started"
                                ? "Not started"
                                : progress === "en_route"
                                ? "On my way"
                                : "In progress"}
                            </span>
                            {progress !== "in_progress" && (
                              <button
                                onClick={() =>
                                  setResponseProgress(
                                    request.id,
                                    response.id,
                                    progress === "not_started" ? "en_route" : "in_progress"
                                  )
                                }
                                className="font-medium text-[#5da919] hover:underline"
                              >
                                {progress === "not_started" ? "On my way →" : "Start work →"}
                              </button>
                            )}
                          </div>
                          <div className="flex gap-3">
                            <button
                              onClick={() =>
                                messageCustomer(request.customerName, request.serviceName, request.id)
                              }
                              className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
                            >
                              Message
                            </button>
                            <button
                              onClick={() => markJobDone(request.id)}
                              className="h-11 flex-1 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
                            >
                              Mark Done
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="rounded-xl border border-[#86d845] bg-[#f3fbe9] px-4 py-3 text-sm font-medium text-[#5da919]">
                            ✓ Awaiting customer confirmation
                          </p>
                          {request.mine ? (
                            <p className="text-sm italic text-[#6c727f]">
                              This is your own request — switch to your consumer side to confirm
                              and leave a review.
                            </p>
                          ) : (
                            <button
                              onClick={() => {
                                confirmComplete(request.id);
                                setCelebrating({ request, response });
                              }}
                              className="text-sm italic text-[#6c727f] hover:text-[#0a1429]"
                            >
                              Simulate customer confirmation →
                            </button>
                          )}
                        </>
                      )}
                    </>
                  )}

                  {/* Completed: show the customer's review */}
                  {completed && (
                    <div className="flex items-center justify-between rounded-xl bg-[#f4f4f4] px-4 py-3">
                      <span className="text-sm font-medium text-[#6c727f]">
                        Job completed {request.completedAt ? `· ${request.completedAt}` : ""}
                      </span>
                      {request.reviewRating ? (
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
                      ) : (
                        <span className="text-xs text-[#a9aeb8]">No review yet</span>
                      )}
                    </div>
                  )}

                  {/* Declined flow: revise and resend */}
                  {response.status === "declined" && (
                    <>
                      <p className="rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm leading-relaxed text-[#b91c1c]">
                        Customer passed on this quote. You can revise and re-send.
                      </p>
                      <button
                        onClick={() => {
                          setRevising({ request, response });
                          setRevisePrice(String(parseNaira(response.quote)));
                          setReviseMessage("");
                          setReviseSent(false);
                        }}
                        className="h-11 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
                      >
                        ✎ Send revised offer
                      </button>
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Jobs */}
      {tab === "jobs" && (
        <div className="grid gap-4 lg:grid-cols-2">
          {visibleJobs.length === 0 ? (
            <EmptyState title="No jobs here" body="Jobs from accepted quotes will appear here." />
          ) : (
            visibleJobs.map(({ request, response }) => {
              const phase = jobPhase(request, response);
              return (
                <div
                  key={response.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#ebebeb] bg-white p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <CategoryChip label={request.serviceName} />
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-medium",
                        phase === "completed" || phase === "awaiting"
                          ? "bg-[#f3fbe9] text-[#5da919]"
                          : phase === "upcoming"
                          ? "bg-[#fdf3e9] text-[#ef8c37]"
                          : "bg-[#eff6ff] text-[#1d4ed8]"
                      )}
                    >
                      {phase === "completed"
                        ? "Completed"
                        : phase === "awaiting"
                        ? "Awaiting confirmation"
                        : phase === "upcoming"
                        ? "Upcoming"
                        : "In Progress"}
                    </span>
                  </div>

                  <p className="text-xl font-semibold text-[#5da919]">{response.quote}</p>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6c727f]">
                    <span>{request.customerName}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {request.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {request.dateTime}
                    </span>
                  </p>
                  <p className="text-sm italic text-[#6c727f]">{request.description}</p>

                  {phase === "completed" && request.reviewRating && (
                    <span className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className="h-4 w-4"
                          fill={i <= (request.reviewRating ?? 0) ? "#f5a623" : "#d3d2d3"}
                          strokeWidth={0}
                        />
                      ))}
                      {request.reviewComment && (
                        <span className="ml-1 truncate text-xs text-[#6c727f]">
                          “{request.reviewComment}”
                        </span>
                      )}
                    </span>
                  )}

                  <div className="mt-1 flex gap-3">
                    {phase === "upcoming" && (
                      <button
                        onClick={() => setResponseProgress(request.id, response.id, "in_progress")}
                        className="h-11 flex-1 rounded-xl bg-[#3b82f6] text-sm font-medium text-white transition-opacity hover:opacity-90"
                      >
                        🔧 Mark In Progress
                      </button>
                    )}
                    {phase === "in_progress" && (
                      <button
                        onClick={() => markJobDone(request.id)}
                        className="h-11 flex-1 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
                      >
                        ✓ Mark Job Done
                      </button>
                    )}
                    <Link
                      href={`/dashboard/jobs/${request.id}`}
                      className="flex h-11 flex-1 items-center justify-center rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Quote preferences modal */}
      <Modal open={prefsOpen} onClose={() => setPrefsOpen(false)}>
        {prefsSaved ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3fbe9] text-2xl">
              ✓
            </span>
            <h2 className="text-xl font-semibold text-[#0a1429]">Preferences saved</h2>
            <p className="text-sm leading-relaxed text-[#6c727f]">
              {draftMin > 0
                ? `You'll only be matched with requests of ${formatNaira(draftMin)} or more.`
                : "You'll be matched with requests of every budget."}
            </p>
            <button
              onClick={() => setPrefsOpen(false)}
              className="mt-2 h-11 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-[#0a1429]">Quote preferences</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#6c727f]">
              Choose the smallest job you want to be matched with. Requests below
              this budget won&apos;t appear in your Opportunities.
            </p>

            <p className="mt-5 text-sm font-medium text-[#0a1429]">Minimum budget</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {MIN_BUDGET_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setDraftMin(opt.value)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    draftMin === opt.value
                      ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                      : "border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <label className="mt-4 block text-sm font-medium text-[#0a1429]">
              Or enter your own (₦)
            </label>
            <input
              value={draftMin > 0 ? draftMin.toLocaleString("en-NG") : ""}
              onChange={(e) => setDraftMin(Number(e.target.value.replace(/[^0-9]/g, "")) || 0)}
              inputMode="numeric"
              placeholder="e.g. 100,000"
              className="mt-2 h-12 w-full rounded-xl border border-[#ebebeb] px-4 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
            />

            {/* Live preview so vendors see the impact before saving */}
            <p
              className={cn(
                "mt-4 rounded-xl px-4 py-3 text-sm leading-relaxed",
                draftMatchCount === 0 && draftMin > 0
                  ? "border border-[#fdd9b5] bg-[#fdf3e9] text-[#ef8c37]"
                  : "border border-[#c8ec9d] bg-[#f3fbe9] text-[#5da919]"
              )}
            >
              {draftMin === 0
                ? `No minimum — all ${allOpen.length} open request${allOpen.length === 1 ? "" : "s"} will show.`
                : draftMatchCount === 0
                ? `No current open requests are ${formatNaira(draftMin)} or more. You can still save — this only affects what you see.`
                : `${draftMatchCount} of ${allOpen.length} open request${allOpen.length === 1 ? "" : "s"} match${draftMatchCount === 1 ? "es" : ""} this minimum.`}
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setPrefsOpen(false)}
                className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] hover:bg-[#f6f7fa]"
              >
                Cancel
              </button>
              <button
                onClick={savePrefs}
                className="h-11 flex-1 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Save preferences
              </button>
            </div>
          </>
        )}
      </Modal>

      {/* Revise offer modal */}
      <Modal open={revising !== null} onClose={() => setRevising(null)}>
        {reviseSent ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3fbe9] text-2xl">✓</span>
            <h2 className="text-xl font-semibold text-[#0a1429]">Revised offer sent!</h2>
            <p className="text-sm text-[#6c727f]">Your updated quote has been sent to the customer.</p>
            <button
              onClick={() => setRevising(null)}
              className="mt-2 h-11 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
            >
              OK
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-[#0a1429]">Send revised offer</h2>
            <p className="mt-1 text-sm text-[#6c727f]">
              {revising?.request.serviceName} · {revising?.request.customerName}
            </p>
            <label className="mt-5 block text-sm font-medium text-[#0a1429]">New price (₦)</label>
            <input
              value={revisePrice}
              onChange={(e) => setRevisePrice(e.target.value.replace(/[^0-9]/g, ""))}
              inputMode="numeric"
              className="mt-2 h-12 w-full rounded-xl border border-[#ebebeb] px-4 text-sm text-[#0a1429] outline-none focus:border-[#86d845]"
            />
            <label className="mt-4 block text-sm font-medium text-[#0a1429]">Updated message</label>
            <textarea
              value={reviseMessage}
              onChange={(e) => setReviseMessage(e.target.value)}
              placeholder="Explain why you revised your offer..."
              rows={4}
              className="mt-2 w-full resize-none rounded-xl border border-[#ebebeb] px-4 py-3 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
            />
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setRevising(null)}
                className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] hover:bg-[#f6f7fa]"
              >
                Cancel
              </button>
              <button
                onClick={submitRevision}
                disabled={!revisePrice.trim()}
                className={cn(
                  "h-11 flex-1 rounded-xl text-sm font-medium text-white transition-opacity",
                  revisePrice.trim() ? "bg-[#86d845] hover:opacity-90" : "bg-[#c8ec9d]"
                )}
              >
                Send Revised Offer
              </button>
            </div>
          </>
        )}
      </Modal>

      {/* Job complete celebration */}
      {celebrating !== null && <ConfettiBurst />}
      <Modal open={celebrating !== null} onClose={() => setCelebrating(null)}>
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <PartyPopper className="h-12 w-12 animate-pop text-[#ef8c37]" />
          <h2 className="text-2xl font-semibold text-[#0a1429]">Job Complete!</h2>
          <p className="text-2xl font-semibold text-[#5da919]">
            {celebrating?.response.quote} earned
          </p>
          <p className="text-sm text-[#6c727f]">Clients love you for a reason! ⭐</p>
          <button
            onClick={() => {
              const row = celebrating;
              setCelebrating(null);
              if (row) {
                router.push(
                  `/dashboard/invoices?ref=${row.request.id}&service=${encodeURIComponent(row.request.serviceName)}&customer=${encodeURIComponent(row.request.customerName)}&amount=${encodeURIComponent(row.response.quote)}`
                );
              }
            }}
            className="mt-2 h-12 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
          >
            Share Invoice
          </button>
          <button
            onClick={() => setCelebrating(null)}
            className="h-11 w-full rounded-xl bg-[#f6f7fa] text-sm font-medium text-[#0a1429] hover:bg-[#ebebeb]"
          >
            Done
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default function RFQHubPage() {
  return (
    <Suspense>
      <RFQHubContent />
    </Suspense>
  );
}
