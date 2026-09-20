"use client";

import { Star } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BackLink from "@/components/shared/BackLink";
import {
  useConsumerRequestsStore,
  selectMyQuotes,
} from "@/store/useConsumerRequestsStore";

function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={size}
          fill={i <= rating ? "#f5a623" : "#d3d2d3"}
          strokeWidth={0}
        />
      ))}
    </span>
  );
}

/** My reviews — every rating this business has received on completed jobs. */
export default function VendorReviewsPage() {
  const requests = useConsumerRequestsStore((s) => s.requests);
  const reviewed = selectMyQuotes(requests).filter(
    ({ request, response }) =>
      response.status === "accepted" &&
      request.jobStatus === "completed" &&
      request.reviewRating
  );

  const count = reviewed.length;
  const average =
    count > 0
      ? reviewed.reduce((sum, { request }) => sum + (request.reviewRating ?? 0), 0) / count
      : 0;
  const breakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    n: reviewed.filter(({ request }) => request.reviewRating === stars).length,
  }));

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="My Reviews" />
      <BackLink href="/dashboard/profile" />

      <div className="grid gap-6 lg:grid-cols-[minmax(280px,360px)_1fr] lg:items-start">
        {/* Summary */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <p className="text-5xl font-semibold tracking-[-0.5px] text-[#0a1429]">
            {count > 0 ? average.toFixed(1) : "—"}
          </p>
          <div className="mt-2">
            <Stars rating={Math.round(average)} size="h-5 w-5" />
          </div>
          <p className="mt-2 text-sm text-[#6c727f]">
            {count} review{count === 1 ? "" : "s"} from completed jobs
          </p>

          <div className="mt-5 flex flex-col gap-2">
            {breakdown.map(({ stars, n }) => (
              <div key={stars} className="flex items-center gap-3 text-xs text-[#6c727f]">
                <span className="w-3 text-right font-medium">{stars}</span>
                <Star className="h-3.5 w-3.5" fill="#f5a623" strokeWidth={0} />
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#f4f4f4]">
                  <span
                    className="block h-full rounded-full bg-[#f5a623]"
                    style={{ width: count > 0 ? `${(n / count) * 100}%` : 0 }}
                  />
                </span>
                <span className="w-4">{n}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review list */}
        <div className="flex flex-col gap-4">
          {count === 0 ? (
            <div className="rounded-2xl border border-[#ebebeb] bg-white px-6 py-16 text-center">
              <p className="text-sm font-semibold text-[#0a1429]">No reviews yet</p>
              <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-[#6c727f]">
                Complete jobs and your customers&apos; ratings will appear here. Great reviews
                help you win more quotes.
              </p>
            </div>
          ) : (
            reviewed.map(({ request }) => (
              <div key={request.id} className="rounded-2xl border border-[#ebebeb] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0a1429]">{request.customerName}</p>
                  <span className="text-xs text-[#6c727f]">{request.completedAt}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <Stars rating={request.reviewRating ?? 0} />
                  <span className="rounded-full bg-[#f3fbe9] px-2.5 py-0.5 text-xs font-medium text-[#5da919]">
                    {request.serviceName}
                  </span>
                </div>
                {request.reviewComment && (
                  <p className="mt-3 text-sm italic leading-relaxed text-[#6c727f]">
                    “{request.reviewComment}”
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
