"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import PlanCards from "@/components/plans/PlanCards";
import CartButton from "@/components/plans/CartButton";

/**
 * Pricing step shown right after vendor sign-up: pick a plan and pay now via
 * the cart, or skip and head straight to the dashboard.
 */
export default function OnboardingPlansPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-[#f3f4f6] bg-white">
        <div className="mx-auto flex h-[73px] w-full max-w-[1340px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center">
            <Image
              src="/images/logo-full.png"
              alt="Quote Request"
              width={182}
              height={96}
              className="h-10 w-auto"
            />
          </div>
          <div className="flex items-center gap-3">
            <CartButton href="/onboarding/plans/cart" />
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="h-12 rounded-full border border-[#ebebeb] bg-white px-5 text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
            >
              Skip for now
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1135px] flex-col gap-6 px-4 py-10 sm:px-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">
            Choose your plan
          </h1>
          <p className="mt-2 text-sm text-[#6c727f]">
            Pick a plan to start receiving matched quote requests — or skip and subscribe later
            from your dashboard.
          </p>
        </div>

        <PlanCards />

        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="self-center text-sm font-semibold text-[#5da919] transition-colors hover:text-[#4c8c14]"
        >
          Skip payment for now — go to my dashboard
        </button>
      </main>
    </div>
  );
}
