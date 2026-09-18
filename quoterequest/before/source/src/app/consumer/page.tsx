"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, Search, Target } from "lucide-react";
import ConsumerHeader from "@/components/consumer/ConsumerHeader";
import { useConsumerStore } from "@/store/useConsumerStore";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { cn } from "@/lib/utils";

import AgricultureIcon from "@/assets/icons/dutch_windmill_colored.svg";
import ArtIcon from "@/assets/icons/magic_1_colored.svg";
import BusinessIcon from "@/assets/icons/briefcase_colored.svg";
import ConstructionIcon from "@/assets/icons/tower_crane_colored.svg";
import EducationIcon from "@/assets/icons/book_4_colored.svg";
import ElectronicsIcon from "@/assets/icons/laptop_colored.svg";
import EntertainmentIcon from "@/assets/icons/live_colored.svg";
import FashionIcon from "@/assets/icons/coathanger_colored.svg";
import FinancialIcon from "@/assets/icons/currency_nigeria_colored.svg";
import FoodIcon from "@/assets/icons/bread_colored.svg";
import FurnitureIcon from "@/assets/icons/sofa_colored.svg";
import HealthcareIcon from "@/assets/icons/heartbeat_colored.svg";

type SvgComponent = React.FC<{ width?: number; height?: number; className?: string }>;

const CATEGORIES: { label: string; Icon: SvgComponent }[] = [
  { label: "Agriculture", Icon: AgricultureIcon as SvgComponent },
  { label: "Art", Icon: ArtIcon as SvgComponent },
  { label: "Business & Professional", Icon: BusinessIcon as SvgComponent },
  { label: "Constructions", Icon: ConstructionIcon as SvgComponent },
  { label: "Education", Icon: EducationIcon as SvgComponent },
  { label: "Electronics", Icon: ElectronicsIcon as SvgComponent },
  { label: "Entertainment", Icon: EntertainmentIcon as SvgComponent },
  { label: "Fashion", Icon: FashionIcon as SvgComponent },
  { label: "Financial Services", Icon: FinancialIcon as SvgComponent },
  { label: "Food", Icon: FoodIcon as SvgComponent },
  { label: "Furniture", Icon: FurnitureIcon as SvgComponent },
  { label: "Healthcare", Icon: HealthcareIcon as SvgComponent },
];

const POPULAR_PROJECTS = [
  { label: "Caterer", image: "/images/proj_caterer.png" },
  { label: "Computer Repairer", image: "/images/proj_computer_repairer.png" },
  { label: "Courier Services", image: "/images/proj_courier.png" },
  { label: "Event Planner", image: "/images/proj_event_planner.png" },
  { label: "Fashion & Beauty", image: "/images/proj_fashion.png" },
  { label: "Plumbing", image: "/images/proj_plumbing.png" },
  { label: "Cooking Gas(LPG)", image: "/images/proj_cooking_gas.png" },
  { label: "Engine Oil and Lubricants", image: "/images/proj_engine_oil.png" },
  { label: "Power Generator Vendors and Repairs", image: "/images/proj_generator.png" },
  { label: "Solar Energy", image: "/images/proj_solar.png" },
  { label: "Waste Management", image: "/images/proj_waste.png" },
];

const ALL_SEARCHABLE = [
  ...CATEGORIES.map((c) => ({ label: c.label, type: "category" as const })),
  ...POPULAR_PROJECTS.map((p) => ({ label: p.label, type: "project" as const })),
];

export default function ConsumerHomePage() {
  const router = useRouter();
  const storedName = useConsumerStore((s) => s.profile.displayName);
  const displayName = storedName || "Promise";
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const allRequests = useConsumerRequestsStore((s) => s.requests);
  const activeRequests = allRequests.filter((r) => r.mine && r.status === "active");
  const hasActiveRequests = activeRequests.length > 0;

  const searchResults =
    searchQuery.trim().length >= 1
      ? ALL_SEARCHABLE.filter((item) =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 8)
      : [];
  const showSuggestions = searchFocused && searchResults.length > 0;

  const goToCategory = (label: string) =>
    router.push(`/consumer/category/${encodeURIComponent(label)}`);

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <ConsumerHeader title="Home" />

      {/* Welcome */}
      <div>
        <p className="text-sm font-medium text-[#6c727f]">Welcome back</p>
        <h2 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">{displayName}</h2>
      </div>

      {/* Active requests */}
      {hasActiveRequests ? (
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-[-0.18px] text-[#0a1429]">
              Your Active Requests
            </h2>
            <button
              onClick={() => router.push("/consumer/quotes")}
              className="flex items-center gap-1 text-sm font-medium text-[#5da919] hover:opacity-80"
            >
              See all <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {activeRequests.map((req, i) => {
              const pendingResponses = req.responses.filter((r) => r.status === "pending").length;
              return (
                <motion.button
                  key={req.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, type: "spring", stiffness: 260, damping: 20 }}
                  onClick={() => router.push(`/consumer/quotes/${req.id}`)}
                  className="rounded-2xl border border-[#ebebeb] bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#86d845] hover:shadow-md hover:shadow-[#86d845]/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-base font-semibold text-[#0a1429]">
                      {req.serviceName}
                    </span>
                    {req.jobStatus === "vendor_marked_done" && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#ef8c37]" />
                    )}
                  </div>
                  <div className="mt-3">
                    {req.jobStatus === "vendor_marked_done" ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#fdba74] bg-[#fff7ed] px-2.5 py-1 text-xs font-semibold text-[#c2410c]">
                        <AlertTriangle className="h-3 w-3" />
                        Confirm completion
                      </span>
                    ) : req.jobStatus === "in_progress" ? (
                      <span className="inline-flex rounded-full border border-[#93c5fd] bg-[#eff6ff] px-2.5 py-1 text-xs font-semibold text-[#1e40af]">
                        In Progress
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold",
                          pendingResponses === 0
                            ? "border-[#ebebeb] bg-[#f6f7fa] text-[#6c727f]"
                            : "border-[#c8ec9d] bg-[#f3fbe9] text-[#5da919]"
                        )}
                      >
                        {pendingResponses === 0
                          ? "Waiting for vendors"
                          : `${pendingResponses} vendor${pendingResponses > 1 ? "s" : ""} responded`}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-base font-semibold text-[#0a1429]">{req.budget}</span>
                    <span className="text-xs text-[#a9aeb8]">{req.submittedAt}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="flex flex-col items-center gap-4 rounded-2xl border border-[#ebebeb] bg-white p-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#86d845]">
            <Target className="h-8 w-8 text-white" />
          </span>
          <h2 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
            Welcome, {displayName}!
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[#6c727f]">
            Get up to 5 free quotes from verified Nigerian vendors — in minutes.
          </p>
          <div className="grid w-full max-w-2xl gap-4 text-left sm:grid-cols-3">
            {[
              { n: "1", label: "Post a Request", desc: "Describe the service you need" },
              { n: "2", label: "Receive Quotes", desc: "Vendors respond with their prices" },
              { n: "3", label: "Book & Pay", desc: "Choose the best offer and pay securely" },
            ].map((step) => (
              <div key={step.n} className="flex items-start gap-3">
                <span className="mt-px flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-xs font-bold text-white">
                  {step.n}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0a1429]">{step.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6c727f]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 rounded-2xl border border-[#ebebeb] bg-[#fbfbfb] px-4 py-3.5 transition-colors focus-within:border-[#86d845]">
          <Search className="h-5 w-5 shrink-0 text-[#6c727f]" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
            placeholder="What service do you need today?"
            className="min-w-0 flex-1 bg-transparent text-base text-[#0a1429] outline-none placeholder:text-[#6c727f]"
          />
        </div>
        {showSuggestions && (
          <div className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-2xl border border-[#ebebeb] bg-white shadow-lg">
            {searchResults.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setSearchQuery("");
                  setSearchFocused(false);
                  goToCategory(item.label);
                }}
                className="flex w-full items-center justify-between border-b border-[#f4f4f4] px-4 py-3.5 text-left transition-colors last:border-0 hover:bg-[#f6f7fa]"
              >
                <span className="flex-1 text-base font-medium text-[#0a1429]">{item.label}</span>
                <span className="ml-2 text-sm text-[#a9aeb8]">
                  {item.type === "category" ? "Category" : "Project"}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Category chips */}
      <div className="flex gap-3 overflow-x-auto pb-1 lg:flex-wrap">
        {CATEGORIES.map(({ label, Icon }) => (
          <button
            key={label}
            onClick={() => goToCategory(label)}
            className="flex w-20 shrink-0 flex-col items-center gap-2"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#f4f4f4] bg-white transition-all hover:-translate-y-0.5 hover:border-[#86d845] hover:shadow-md hover:shadow-[#86d845]/10">
              <Icon width={22} height={22} />
            </span>
            <span className="w-20 truncate text-center text-sm font-medium text-[#6c727f]">
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Popular projects */}
      <section>
        <h3 className="text-lg font-semibold tracking-[-0.18px] text-[#5da919]">
          Popular Projects
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {POPULAR_PROJECTS.map((proj) => (
            <button
              key={proj.label}
              onClick={() => goToCategory(proj.label)}
              className="group flex flex-col gap-2 text-left"
            >
              <span className="relative block aspect-square w-full overflow-hidden rounded-2xl bg-[#f6f7fa]">
                <Image
                  src={proj.image}
                  alt={proj.label}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </span>
              <span className="truncate text-base font-medium text-[#0a1429]">{proj.label}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
