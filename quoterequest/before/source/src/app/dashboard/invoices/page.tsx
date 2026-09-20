"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { useConsumerRequestsStore, selectMyQuotes } from "@/store/useConsumerRequestsStore";
import { useActiveBusiness } from "@/store/useVendorStore";

function InvoiceContent() {
  const router = useRouter();
  const params = useSearchParams();
  const biz = useActiveBusiness();
  const requests = useConsumerRequestsStore((s) => s.requests);

  const ref = params.get("ref");

  // Single-invoice view when a request reference is specified.
  if (ref) {
    const request = requests.find((r) => r.id === ref);
    const myResponse = request?.responses.find(
      (resp) => resp.vendorId === "me" && resp.status === "accepted"
    );
    const service = params.get("service") ?? request?.serviceName ?? "Service";
    const customer = params.get("customer") ?? request?.customerName ?? "Customer";
    const amount = params.get("amount") ?? myResponse?.quote ?? "₦0";
    const gross = Number(amount.replace(/[^0-9]/g, ""));
    const serviceFee = Math.round(gross * 0.05);
    const net = gross - serviceFee;
    const invoiceNo = `QR-${ref.toUpperCase()}-${new Date().getFullYear()}`;

    return (
      <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
        <DashboardHeader title="Invoice" />

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 self-start text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#ebebeb] bg-white">
          <div className="border-b border-[#f4f4f4] bg-[#fdfdfd] px-6 py-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#6c727f]">Invoice</p>
                <p className="mt-1 text-lg font-semibold text-[#0a1429]">{invoiceNo}</p>
              </div>
              <span className="rounded-full border border-[#86d845] bg-[#f3fbe9] px-3 py-1.5 text-sm font-medium text-[#5da919]">
                ✓ Job done
              </span>
            </div>
          </div>

          <div className="px-6 py-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#6c727f]">Billed to</p>
                <p className="mt-1.5 text-sm font-semibold text-[#0a1429]">{customer}</p>
                <p className="text-xs text-[#6c727f]">{service}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#6c727f]">From</p>
                <p className="mt-1.5 text-sm font-semibold text-[#0a1429]">
                  {biz.businessName || "Your business"}
                </p>
                <p className="text-xs text-[#6c727f]">via Quote Request</p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#f4f4f4] pt-4">
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-[#6c727f]">{service} — {customer}</span>
                <span className="text-sm font-semibold text-[#0a1429]">{amount}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-[#6c727f]">Platform service fee (5%)</span>
                <span className="text-sm font-semibold text-[#e40000]">
                  −₦{serviceFee.toLocaleString("en-NG")}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-[#ebebeb] pt-4">
                <span className="text-sm font-semibold text-[#0a1429]">You receive</span>
                <span className="text-2xl font-semibold tracking-[-0.24px] text-[#5da919]">
                  ₦{net.toLocaleString("en-NG")}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-[#f4f4f4] px-6 py-4">
            <button
              onClick={() => window.print()}
              className="h-12 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Share / Print invoice
            </button>
          </div>
        </div>
      </div>
    );
  }

  // List view: my accepted quotes whose job has been marked done or confirmed.
  const rows = selectMyQuotes(requests)
    .filter(
      ({ request, response }) =>
        response.status === "accepted" &&
        (request.jobStatus === "vendor_marked_done" || request.jobStatus === "completed")
    )
    .map(({ request, response }) => ({
      ref: request.id,
      service: request.serviceName,
      customer: request.customerName,
      amount: response.quote,
      when: request.completedAt ?? request.submittedAt,
    }));

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Invoices" />
      <p className="-mt-2 text-sm text-[#6c727f]">
        Invoices are generated automatically when you mark a job done.
      </p>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#ebebeb] bg-white px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f6f7fa]">
            <FileText className="h-6 w-6 text-[#d3d2d3]" />
          </span>
          <p className="text-sm font-semibold text-[#0a1429]">No invoices yet</p>
          <p className="max-w-sm text-sm leading-relaxed text-[#6c727f]">
            Complete a job and its invoice will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#ebebeb] bg-white">
          {rows.map((row, i) => (
            <Link
              key={row.ref}
              href={`/dashboard/invoices?ref=${row.ref}&service=${encodeURIComponent(row.service)}&customer=${encodeURIComponent(row.customer)}&amount=${encodeURIComponent(row.amount)}`}
              className={`flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#fdfdfd] ${
                i !== rows.length - 1 ? "border-b border-[#f4f4f4]" : ""
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3fbe9]">
                <FileText className="h-4 w-4 text-[#5da919]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-[#0a1429]">
                  {row.service} — {row.customer}
                </span>
                <span className="mt-0.5 block text-xs text-[#6c727f]">
                  QR-{row.ref.toUpperCase()}-{new Date().getFullYear()} · {row.when}
                </span>
              </span>
              <span className="text-sm font-semibold text-[#5da919]">{row.amount}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardInvoicesPage() {
  return (
    <Suspense>
      <InvoiceContent />
    </Suspense>
  );
}
