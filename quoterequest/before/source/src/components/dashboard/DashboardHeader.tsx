"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useVendorStore, useActiveBusiness } from "@/store/useVendorStore";
import { useConsumerRequestsStore, selectMyQuotes } from "@/store/useConsumerRequestsStore";
import { getPlanQuoteLimit } from "@/components/plans/PlanCards";
import BusinessSwitcher from "@/components/dashboard/BusinessSwitcher";
import CartButton from "@/components/plans/CartButton";
import HelpFaqButton from "@/components/dashboard/HelpFaqButton";
import ChatAiIcon from "@/assets/icons/chat_ai_filled.svg";
import NotificationIcon from "@/assets/icons/notification_bell_filled.svg";
import ForwardIcon from "@/assets/icons/forward_regular.svg";

/**
 * Content-area header from the Figma dashboard design: page title + business
 * switcher + availability toggle on the left, utility icons + role switch on
 * the right. The "?" opens the mobile app's "What do I do next?" helper.
 */
export default function DashboardHeader({ title }: { title: string }) {
  const router = useRouter();
  const biz = useActiveBusiness();
  const businesses = useVendorStore((s) => s.businesses);
  const setAvailability = useVendorStore((s) => s.setAvailability);
  const available = biz.isAvailable;
  const [switcherOpen, setSwitcherOpen] = useState(false);

  // Plan + quotes-remaining badge, so vendors can see it on every dashboard page.
  const requests = useConsumerRequestsStore((s) => s.requests);
  const quotesUsed = selectMyQuotes(requests).length;
  const quoteLimit = getPlanQuoteLimit(biz.planId);
  const unlimited = quoteLimit === Infinity;
  const quotesLeft = unlimited ? null : Math.max(quoteLimit - quotesUsed, 0);

  return (
    // Sticks to the viewport (below the h-14 mobile top bar) while the page
    // scrolls underneath; negative margins re-span the shell's content padding.
    // NB: no backdrop-blur here — Modal/BusinessSwitcher render inside and a
    // backdrop-filter ancestor would become their fixed-position containing block.
    <div className="sticky top-14 z-30 -mx-4 -mt-6 border-b border-[#f4f4f4] bg-white px-4 pb-3 pt-4 sm:-mx-6 sm:px-6 md:top-0 md:-mx-8 md:-mt-8 md:px-8 md:pt-6">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h1 className="text-2xl font-semibold leading-10 tracking-[-0.24px] text-[#0a1429]">
          {title}
        </h1>

        {/* Business switcher */}
        <button
          type="button"
          onClick={() => setSwitcherOpen(true)}
          className="flex max-w-[180px] items-center gap-1 rounded-full border border-[#ebebeb] bg-white px-3 py-1.5 text-sm font-medium text-[#0a1429] transition-colors hover:border-[#86d845] active:scale-[0.98]"
        >
          <span className="truncate">
            {biz.businessName || (businesses.length > 0 ? "Unnamed business" : "Set up your business")}
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-[#6c727f]" />
        </button>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-sm font-medium leading-[1.2]",
              available ? "text-[#80d12d]" : "text-[#6c727f]"
            )}
          >
            {available ? "Available" : "Unavailable"}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={available}
            aria-label="Toggle availability"
            onClick={() => setAvailability(!available)}
            className={cn(
              "relative h-6 w-11 shrink-0 rounded-full transition-colors",
              available ? "bg-[#86d845]" : "bg-[#d3d2d3]"
            )}
          >
            <span
              className={cn(
                "absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-all duration-200",
                available ? "left-[23px]" : "left-[3px]"
              )}
            />
          </button>
        </div>

        {/* Plan + quotes-remaining badge. On mobile the top bar already shows
            a compact plan-name pill, so this fuller version only shows at md+. */}
        <button
          type="button"
          onClick={() => router.push("/dashboard/plans")}
          className={cn(
            "hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors md:flex",
            biz.planId
              ? "border-[#c8ec9d] bg-[#f3fbe9] text-[#5da919] hover:bg-[#e9f7d8]"
              : "border-[#fcd34d] bg-[#fffbeb] text-[#b45309] hover:bg-[#fff3d1]"
          )}
        >
          <Zap className="h-3.5 w-3.5 shrink-0" />
          {biz.planId ? (
            <>
              {biz.planName}
              {!unlimited && (
                <>
                  <span aria-hidden className="text-[#c8ec9d]">
                    ·
                  </span>
                  {quotesLeft}/{quoteLimit} quotes left
                </>
              )}
              {unlimited && (
                <>
                  <span aria-hidden className="text-[#c8ec9d]">
                    ·
                  </span>
                  Unlimited quotes
                </>
              )}
            </>
          ) : (
            "No active plan"
          )}
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Help, Messages and role-switch live in the mobile top bar below
            md; shown here only at md+ where that top bar is hidden. */}
        <div className="hidden items-center gap-2 md:flex sm:gap-4">
          <HelpFaqButton />
          <button
            type="button"
            aria-label="Messages"
            onClick={() => router.push("/dashboard/messages")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] p-2.5 text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
          >
            <ChatAiIcon className="h-5 w-[22px]" />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => router.push("/dashboard/notifications")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] p-2.5 text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
          >
            <NotificationIcon className="h-[19px] w-[18px]" />
          </button>
        </div>
        <div className="hidden md:block">
          <CartButton href="/dashboard/plans/cart" />
        </div>
        <button
          type="button"
          onClick={() => router.push("/consumer")}
          className="hidden h-12 items-center justify-center gap-2 rounded-2xl bg-[#86d845] px-3 py-2 text-white transition-all hover:opacity-90 active:scale-[0.98] sm:px-4 md:flex"
        >
          <ForwardIcon className="h-5 w-5" />
          <span className="hidden text-base font-medium leading-6 sm:inline">
            Switch to Consumer
          </span>
        </button>
      </div>

      <BusinessSwitcher open={switcherOpen} onClose={() => setSwitcherOpen(false)} />
    </div>
    </div>
  );
}
