"use client";

import { Check, Minus, Plus } from "lucide-react";
import { useActiveBusiness, type PlanId } from "@/store/useVendorStore";
import { useCartStore, formatNaira } from "@/store/useCartStore";
import { cn } from "@/lib/utils";

export interface Plan {
  id: Exclude<PlanId, null>;
  name: string;
  price: number;
  oldPrice: number;
  quotes: string;
  /** Numeric cap on matched quote requests per cycle; Infinity for unlimited plans. */
  quoteLimit: number;
  /** Only Business Elite still bills visibly per month. */
  perMonth: boolean;
  highlight: boolean;
  benefits: string[];
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 5000,
    oldPrice: 10000,
    quotes: "20 quotes",
    quoteLimit: 20,
    perMonth: false,
    highlight: false,
    benefits: ["20 matched quote requests", "Basic business listing", "Customer ratings & reviews", "Email support"],
  },
  {
    id: "standard",
    name: "Standard",
    price: 10000,
    oldPrice: 20000,
    quotes: "40 quotes",
    quoteLimit: 40,
    perMonth: false,
    highlight: false,
    benefits: ["40 matched quote requests", "Priority listing placement", "Analytics dashboard", "Confirmed badge", "Chat support"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 20000,
    oldPrice: 40000,
    quotes: "100 quotes",
    quoteLimit: 100,
    perMonth: false,
    highlight: true,
    benefits: ["100 matched quote requests", "Top listing placement", "Advanced analytics", "Confirmed badge", "Priority chat support", "Featured in category"],
  },
  {
    id: "elite",
    name: "Business Elite",
    price: 100000,
    oldPrice: 200000,
    quotes: "Unlimited requests",
    quoteLimit: Infinity,
    perMonth: true,
    highlight: false,
    benefits: ["Unlimited quote requests", "Premium listing + homepage feature", "Dedicated account manager", "API access", "White-glove onboarding"],
  },
];

/** Matched-quote cap for a plan; 0 when the vendor has no active plan. */
export function getPlanQuoteLimit(planId: PlanId): number {
  if (!planId) return 0;
  return PLANS.find((p) => p.id === planId)?.quoteLimit ?? 0;
}

/**
 * The four plan cards with the 50%-off pricing. Choosing a plan puts it in the
 * cart and swaps the button for a quantity stepper; the cart button in the
 * header picks it up from there.
 */
export default function PlanCards() {
  const biz = useActiveBusiness();
  const item = useCartStore((s) => s.item);
  const addPlan = useCartStore((s) => s.addPlan);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((plan) => {
        const current = biz.planId === plan.id;
        const inCart = item?.planId === plan.id;
        return (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-2xl border bg-white p-6",
              plan.highlight ? "border-[#ef8c37] shadow-[0_16px_40px_rgba(239,140,55,0.10)]" : "border-[#ebebeb]"
            )}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#ef8c37] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-white">
                Most popular
              </span>
            )}
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#0a1429]">{plan.name}</h3>
              {current && (
                <span className="rounded-full bg-[#f3fbe9] px-2.5 py-1 text-xs font-medium text-[#5da919]">
                  Current
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm font-medium text-[#9aa0ab] line-through">
                {formatNaira(plan.oldPrice)}
              </span>
              <span className="rounded-full bg-[#f3fbe9] px-2 py-0.5 text-[0.65rem] font-bold text-[#5da919]">
                50% OFF
              </span>
            </div>
            <p className="mt-1">
              <span className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">
                {formatNaira(plan.price)}
              </span>
              {plan.perMonth && <span className="text-sm text-[#6c727f]">/month</span>}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#5da919]">{plan.quotes}</p>
            <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#f4f4f4] pt-5">
              {plan.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-2 text-sm leading-snug text-[#6c727f]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5da919]" strokeWidth={2.5} />
                  {benefit}
                </li>
              ))}
            </ul>
            {current ? (
              <button
                disabled
                className="mt-6 h-11 cursor-default rounded-xl bg-[#f4f4f4] text-center text-sm font-medium text-[#6c727f]"
              >
                Your plan
              </button>
            ) : inCart ? (
              <div className="mt-6 flex h-11 items-center justify-between rounded-xl border border-[#ebebeb] bg-white p-1">
                <button
                  type="button"
                  aria-label={`Remove one ${plan.name}`}
                  onClick={decrement}
                  className="flex h-9 w-12 items-center justify-center rounded-lg bg-[#f4f4f5] text-[#0a1429] transition-colors hover:bg-[#ebebeb] active:scale-95"
                >
                  <Minus className="h-4 w-4" strokeWidth={2.5} />
                </button>
                <span className="text-base font-semibold text-[#0a1429]">{item.qty}</span>
                <button
                  type="button"
                  aria-label={`Add one ${plan.name}`}
                  onClick={increment}
                  className="flex h-9 w-12 items-center justify-center rounded-lg bg-[#86d845] text-white transition-opacity hover:opacity-90 active:scale-95"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.5} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => addPlan({ planId: plan.id, planName: plan.name, price: plan.price })}
                className={cn(
                  "mt-6 h-11 rounded-xl text-center text-sm font-medium transition-opacity hover:opacity-90",
                  plan.highlight ? "bg-[#ef8c37] text-white" : "bg-[#86d845] text-white"
                )}
              >
                Choose {plan.name}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
