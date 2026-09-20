"use client";

import Link from "next/link";
import { Banknote, Clock, Wallet } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BackLink from "@/components/shared/BackLink";
import {
  useConsumerRequestsStore,
  selectMyQuotes,
} from "@/store/useConsumerRequestsStore";

function parseNaira(value: string) {
  return Number(value.replace(/[^0-9]/g, "")) || 0;
}

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

/** Earnings / wallet summary — money earned and money in flight, per job. */
export default function EarningsPage() {
  const requests = useConsumerRequestsStore((s) => s.requests);
  const myQuotes = selectMyQuotes(requests);
  const accepted = myQuotes.filter(({ response }) => response.status === "accepted");

  const completed = accepted.filter(({ request }) => request.jobStatus === "completed");
  const inFlight = accepted.filter(({ request }) => request.jobStatus !== "completed");

  const totalEarned = completed.reduce((sum, { response }) => sum + parseNaira(response.quote), 0);
  const pendingValue = inFlight.reduce((sum, { response }) => sum + parseNaira(response.quote), 0);

  const stats = [
    {
      Icon: Wallet,
      label: "Total earned",
      value: formatNaira(totalEarned),
      sub: `${completed.length} completed job${completed.length === 1 ? "" : "s"}`,
      cls: "text-[#5da919]",
    },
    {
      Icon: Clock,
      label: "In progress",
      value: formatNaira(pendingValue),
      sub: `${inFlight.length} active job${inFlight.length === 1 ? "" : "s"}`,
      cls: "text-[#ef8c37]",
    },
    {
      Icon: Banknote,
      label: "Average job value",
      value: completed.length > 0 ? formatNaira(Math.round(totalEarned / completed.length)) : "—",
      sub: "Across completed jobs",
      cls: "text-[#0a1429]",
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Earnings" />
      <BackLink href="/dashboard/profile" />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3fbe9]">
              <stat.Icon className="h-5 w-5 text-[#5da919]" />
            </span>
            <p className={`mt-4 text-2xl font-semibold tracking-[-0.24px] ${stat.cls}`}>
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-[#0a1429]">{stat.label}</p>
            <p className="mt-0.5 text-xs text-[#6c727f]">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Completed payouts */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <h2 className="text-base font-semibold text-[#0a1429]">Completed jobs</h2>
        {completed.length === 0 ? (
          <p className="mt-3 text-sm text-[#6c727f]">
            No completed jobs yet — finish a job and get customer confirmation to see earnings
            here.
          </p>
        ) : (
          <div className="mt-2 divide-y divide-[#f4f4f4]">
            {completed.map(({ request, response }) => (
              <div key={response.id} className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#0a1429]">
                    {request.serviceName} · {request.customerName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6c727f]">
                    Completed {request.completedAt ?? ""} · {request.location}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="text-base font-semibold text-[#5da919]">{response.quote}</span>
                  <Link
                    href={`/dashboard/invoices?ref=${request.id}&service=${encodeURIComponent(request.serviceName)}&customer=${encodeURIComponent(request.customerName)}&amount=${encodeURIComponent(response.quote)}`}
                    className="text-xs font-medium text-[#5da919] hover:underline"
                  >
                    Invoice
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Jobs still in flight */}
      {inFlight.length > 0 && (
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-base font-semibold text-[#0a1429]">Expected payouts</h2>
          <p className="mt-1 text-xs text-[#6c727f]">
            Accepted quotes that haven&apos;t been confirmed complete yet.
          </p>
          <div className="mt-2 divide-y divide-[#f4f4f4]">
            {inFlight.map(({ request, response }) => (
              <Link
                key={response.id}
                href={`/dashboard/jobs/${request.id}`}
                className="flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#fafafa]"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#0a1429]">
                    {request.serviceName} · {request.customerName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6c727f]">{request.location}</p>
                </div>
                <span className="shrink-0 text-base font-semibold text-[#ef8c37]">
                  {response.quote}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
