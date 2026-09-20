"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { CATEGORY_CONFIGS } from "@/data/categories";

const GENERAL_CATEGORIES = [
  "Agriculture",
  "Art",
  "Business & Professional",
  "Constructions",
  "Education",
  "Electronics",
  "Entertainment",
  "Fashion",
  "Financial Services",
  "Food",
  "Furniture",
  "Healthcare",
];

const SEARCHABLE = [
  ...GENERAL_CATEGORIES.map((label) => ({ label, type: "Category" as const })),
  ...Object.keys(CATEGORY_CONFIGS).map((label) => ({ label, type: "Service" as const })),
];

export default function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results =
    query.trim().length >= 1
      ? SEARCHABLE.filter((item) =>
          item.label.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 6)
      : [];
  const showSuggestions = focused && results.length > 0;

  const goToCategory = (label: string) =>
    router.push(`/category/${encodeURIComponent(label)}`);

  const handleRequestQuote = () => {
    const match = results[0];
    if (query.trim() && match) {
      goToCategory(match.label);
    } else if (query.trim()) {
      goToCategory(query.trim());
    } else {
      // No service picked yet — send them to the category picker to start the flow.
      document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="mx-auto mt-10 flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <div className="flex items-center gap-3 rounded-full border border-brand-gray-100 bg-white px-6 py-4 shadow-sm transition-shadow focus-within:shadow-md">
          <Search className="h-5 w-5 shrink-0 text-brand-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onKeyDown={(e) => e.key === "Enter" && handleRequestQuote()}
            placeholder="What service do you need? e.g. Solar, Caterer, ..."
            className="min-w-0 flex-1 bg-transparent text-base text-brand-dark-blue outline-none placeholder:text-brand-gray-400"
          />
        </div>

        {showSuggestions && (
          <div className="absolute inset-x-3 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-brand-gray-100 bg-white shadow-lg">
            {results.map((item) => (
              <button
                key={`${item.type}-${item.label}`}
                onClick={() => goToCategory(item.label)}
                className="flex w-full items-center justify-between border-b border-brand-gray-50 px-5 py-3 text-left transition-colors last:border-0 hover:bg-brand-green-50"
              >
                <span className="text-sm font-medium text-brand-dark-blue">{item.label}</span>
                <span className="ml-2 text-xs text-brand-gray-400">{item.type}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={handleRequestQuote}
        className="shrink-0 rounded-full bg-brand-green-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-green-500/25 transition-colors hover:bg-brand-green-600"
      >
        Request Quote
      </button>
    </div>
  );
}
