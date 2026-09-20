"use client";

import Link from "next/link";
import { BadgePercent, Briefcase, Send, Star, TrendingUp, Wallet } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BackLink from "@/components/shared/BackLink";
import {
  useConsumerRequestsStore,
  selectMyQuotes,
  selectOpportunities,
} from "@/store/useConsumerRequestsStore";

function parseNaira(value: string) {
  return Number(value.replace(/[^0-9]/g, "")) || 0;
}

/** Performance analytics — quote funnel and outcomes derived from live data. */
export default function VendorAnalyticsPage() {
  const requests = useConsumerRequestsStore((s) => s.requests);
  const myQuotes = selectMyQuotes(requests);
  const open = selectOpportunities(requests);

  const accepted = myQuotes.filter(({ response }) => response.status === "accepted");
  const declined = myQuotes.filter(({ response }) => response.status === "declined");
  const pending = myQuotes.filter(({ response }) => response.status === "pending");
  const completed = accepted.filter(({ request }) => request.jobStatus === "completed");
  const reviewed = completed.filter(({ request }) => request.reviewRating);

  const totalEarned = completed.reduce((sum, { response }) => sum + parseNaira(response.quote), 0);
  const acceptanceRate =
    myQuotes.length > 0 ? Math.round((accepted.length / myQuotes.length) * 100) : 0;
  const avgRating =
    reviewed.length > 0
      ? (
          reviewed.reduce((sum, { request }) => sum + (request.reviewRating ?? 0), 0) /
          reviewed.length
        ).toFixed(1)
      : "—";

  const stats = [
    { Icon: Send, label: "Quotes sent", value: String(myQuotes.length) },
    { Icon: BadgePercent, label: "Acceptance rate", value: `${acceptanceRate}%` },
    { Icon: Briefcase, label: "Jobs completed", value: String(completed.length) },
    { Icon: Wallet, label: "Total earned", value: `₦${totalEarned.toLocaleString("en-NG")}` },
    { Icon: Star, label: "Average rating", value: String(avgRating) },
    { Icon: TrendingUp, label: "Open opportunities", value: String(open.length) },
  ];

  const funnel = [
    { label: "Pending", n: pending.length, color: "#ef8c37" },
    { label: "Accepted", n: accepted.length, color: "#86d845" },
    { label: "Declined", n: declined.length, color: "#e40000" },
  ];
  const funnelMax = Math.max(1, ...funnel.map((f) => f.n));

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Analytics" />
      <BackLink href="/dashboard/profile" />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-[#ebebeb] bg-white p-5">
            <stat.Icon className="h-5 w-5 text-[#5da919]" />
            <p className="mt-3 text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
              {stat.value}
            </p>
            <p className="mt-0.5 text-xs text-[#6c727f]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {/* Quote outcomes */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">Quote outcomes</h2>
          <p className="mt-1 text-xs text-[#6c727f]">Where your submitted quotes stand.</p>
          <div className="mt-5 flex flex-col gap-4">
            {funnel.map((f) => (
              <div key={f.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#0a1429]">{f.label}</span>
                  <span className="text-[#6c727f]">{f.n}</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#f4f4f4]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(f.n / funnelMax) * 100}%`, backgroundColor: f.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          {myQuotes.length === 0 && (
            <p className="mt-4 text-sm text-[#6c727f]">
              No quotes yet —{" "}
              <Link href="/dashboard/rfqs" className="font-medium text-[#5da919] hover:underline">
                respond to an opportunity
              </Link>{" "}
              to start building your stats.
            </p>
          )}
        </div>

        {/* Tips */}
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">How to improve</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-[#6c727f]">
            <li className="flex gap-2">
              <span className="text-[#5da919]">●</span> Respond within 2 hours — early quotes are
              3x more likely to be accepted.
            </li>
            <li className="flex gap-2">
              <span className="text-[#5da919]">●</span> Personalise your message: mention the
              customer&apos;s specific request.
            </li>
            <li className="flex gap-2">
              <span className="text-[#5da919]">●</span> Add work photos to your{" "}
              <Link href="/dashboard/portfolio" className="font-medium text-[#5da919] hover:underline">
                portfolio
              </Link>{" "}
              — listings with photos get 3x more views.
            </li>
            <li className="flex gap-2">
              <span className="text-[#5da919]">●</span> Ask happy customers to confirm completion
              promptly so their reviews appear on your profile.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
