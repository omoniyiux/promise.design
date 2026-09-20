"use client";

import Image from "next/image";
import CartView from "@/components/plans/CartView";

export default function OnboardingCartPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-[#f3f4f6] bg-white">
        <div className="mx-auto flex h-[73px] w-full max-w-[1340px] items-center px-4 sm:px-6">
          <div className="flex items-center">
            <Image
              src="/images/logo-full.png"
              alt="Quote Request"
              width={182}
              height={96}
              className="h-10 w-auto"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1135px] flex-col px-4 py-10 sm:px-6">
        <CartView backHref="/onboarding/plans" doneHref="/dashboard" />
      </main>
    </div>
  );
}
