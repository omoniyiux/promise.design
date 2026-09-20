"use client";

import { Check, Minus, Plus } from "lucide-react";
import { useCartStore, formatNaira } from "@/store/useCartStore";
import type { PlanId } from "@/store/useVendorStore";

interface LandingPlan {
  id: Exclude<PlanId, null>;
  name: string;
  tagline: string;
  price: number;
  oldPrice: number;
  rfqs: string;
  /** Only Business Elite still bills visibly per month. */
  perMonth: boolean;
  highlight: boolean;
  benefits: string[];
}

// Vendor plans mirror /dashboard/plans (PlanCards) — keep the two in sync.
const PRICING_PLANS: LandingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For vendors just getting started",
    price: 5000,
    oldPrice: 10000,
    rfqs: "20 Quotes",
    perMonth: false,
    highlight: false,
    benefits: ["20 matched quote requests", "Basic business listing", "Customer ratings & reviews", "Email support"],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "For growing businesses",
    price: 10000,
    oldPrice: 20000,
    rfqs: "40 Quotes",
    perMonth: false,
    highlight: false,
    benefits: ["40 matched quote requests", "Priority listing placement", "Analytics dashboard", "Verified badge", "Chat support"],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For busy teams that want more jobs",
    price: 20000,
    oldPrice: 40000,
    rfqs: "100 Quotes",
    perMonth: false,
    highlight: true,
    benefits: ["100 matched quote requests", "Top listing placement", "Advanced analytics", "Verified badge", "Priority chat support", "Featured in category"],
  },
  {
    id: "elite",
    name: "Business Elite",
    tagline: "For established companies at scale",
    price: 100000,
    oldPrice: 200000,
    rfqs: "Unlimited Requests",
    perMonth: true,
    highlight: false,
    benefits: ["Unlimited quote requests", "Premium listing + homepage feature", "Dedicated account manager", "API access", "White-glove onboarding"],
  },
];

/**
 * Landing-page plan cards with the 50%-off pricing. Choosing a plan swaps the
 * button for a quantity stepper and pops the cart button into the site header,
 * which leads to /plans/cart — the visitor never enters the dashboard.
 */
export default function PricingPlans() {
  const item = useCartStore((s) => s.item);
  const addPlan = useCartStore((s) => s.addPlan);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);

  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {PRICING_PLANS.map((plan) => {
        const inCart = item?.planId === plan.id;
        return (
          <div
            key={plan.id}
            className={`relative flex flex-col rounded-3xl border bg-white p-6 ${
              plan.highlight
                ? "border-brand-orange-500 shadow-[0_16px_40px_rgba(252,129,2,0.12)]"
                : "border-brand-gray-100"
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-orange-500 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-white">
                Most popular
              </span>
            )}
            <h3 className="font-semibold text-brand-dark-blue">{plan.name}</h3>
            <p className="mt-1 text-xs text-brand-gray-500">{plan.tagline}</p>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm font-medium text-brand-gray-500 line-through">
                {formatNaira(plan.oldPrice)}
              </span>
              <span className="rounded-full bg-brand-green-50 px-2 py-0.5 text-[0.65rem] font-bold text-brand-green-600">
                50% OFF
              </span>
            </div>
            <p className="mt-1">
              <span className="text-3xl font-bold tracking-tight text-brand-dark-blue">
                {formatNaira(plan.price)}
              </span>
              {plan.perMonth && <span className="text-sm text-brand-gray-500">/month</span>}
            </p>
            <p className="mt-1 text-xs font-semibold text-brand-green-600">{plan.rfqs}</p>
            <ul className="mt-5 flex-1 space-y-2.5 border-t border-brand-gray-50 pt-5">
              {plan.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-2 text-sm leading-snug text-brand-gray-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-600" strokeWidth={2.5} />
                  {benefit}
                </li>
              ))}
            </ul>
            {inCart ? (
              <div className="mt-6 flex h-11 items-center justify-between rounded-full border border-brand-gray-200 bg-white p-1">
                <button
                  type="button"
                  aria-label={`Remove one ${plan.name}`}
                  onClick={decrement}
                  className="flex h-9 w-12 items-center justify-center rounded-full bg-[#f4f4f5] text-brand-dark-blue transition-colors hover:bg-[#ebebeb] active:scale-95"
                >
                  <Minus className="h-4 w-4" strokeWidth={2.5} />
                </button>
                <span className="text-base font-semibold text-brand-dark-blue">{item.qty}</span>
                <button
                  type="button"
                  aria-label={`Add one ${plan.name}`}
                  onClick={increment}
                  className="flex h-9 w-12 items-center justify-center rounded-full bg-[#86d845] text-white transition-opacity hover:opacity-90 active:scale-95"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.5} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addPlan({ planId: plan.id, planName: plan.name, price: plan.price })}
                className={`mt-6 rounded-full py-2.5 text-center text-sm font-semibold transition-colors ${
                  plan.highlight
                    ? "bg-brand-orange-500 text-white hover:bg-brand-orange-600"
                    : "border border-brand-gray-200 text-brand-dark-blue hover:border-brand-dark-blue"
                }`}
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
