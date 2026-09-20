"use client";

import { useState } from "react";

const FAQ_SETS = {
  Customers: [
    {
      q: "What is Quote Request?",
      a: "Quote Request is a platform that lets you submit a service request once and receive quotes from relevant, verified service providers — instead of contacting vendors one by one.",
    },
    {
      q: "Is it free to request a quote?",
      a: "Yes. Submitting a quote request is completely free for customers — you can receive up to 5 quotes per request at no cost.",
    },
    {
      q: "How quickly will I get quotes?",
      a: "Most requests receive their first quotes within 1–2 hours during business hours, Monday to Friday.",
    },
    {
      q: "How are providers verified?",
      a: "Every provider is registered and reviewed before appearing on the platform, so you only deal with legitimate businesses.",
    },
    {
      q: "What services can I request?",
      a: "Event planning, catering, photography, logistics, home services like plumbing and solar installation, fashion, computer repair, and many more categories.",
    },
  ],
  Vendors: [
    {
      q: "How do I become a vendor?",
      a: "Create a free vendor account, set up your business profile, and get verified. Once approved, you'll start seeing requests in your categories.",
    },
    {
      q: "What does it cost?",
      a: "Vendors respond to requests using credits, with flexible plans depending on how many leads you want each month.",
    },
    {
      q: "How do I respond to requests?",
      a: "Browse matching requests in your dashboard, send your quote, and chat with the customer directly in the app to close the deal.",
    },
    {
      q: "How do I build my reputation?",
      a: "Completed jobs earn ratings and reviews from real customers, which appear on your profile and help you win repeat business.",
    },
    {
      q: "When do I get paid?",
      a: "You agree on payment terms directly with the customer. Escrow-backed payments are available for added protection on both sides.",
    },
  ],
} as const;

type Tab = keyof typeof FAQ_SETS;

export default function FaqTabs() {
  const [tab, setTab] = useState<Tab>("Customers");

  return (
    <div>
      {/* Pill toggle */}
      <div className="inline-flex rounded-full bg-brand-gray-50 p-1.5">
        {(Object.keys(FAQ_SETS) as Tab[]).map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setTab(name)}
            aria-pressed={tab === name}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
              tab === name
                ? "bg-white text-brand-dark-blue shadow-sm"
                : "text-brand-gray-400 hover:text-brand-gray-600"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <h2 className="mt-8 text-4xl font-bold tracking-tight">
        Frequently asked questions
      </h2>

      <div className="mt-8">
        {FAQ_SETS[tab].map((faq) => (
          <details key={faq.q} className="group border-b border-brand-gray-100 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
              {faq.q}
              <span className="text-2xl font-light leading-none text-brand-gray-400 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-brand-gray-500">{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
