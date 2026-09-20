"use client";

import Image from "next/image";
import Link from "next/link";
import CartView from "@/components/plans/CartView";

/**
 * Cart checkout reached from the landing page's pricing section. Lives outside
 * the dashboard shell — after a successful payment the visitor lands on the
 * vendor dashboard with their plan active.
 */
export default function LandingCartPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-brand-gray-100/70 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/images/qr-logo.png" alt="Quote Request" width={30} height={40} />
            <span className="text-lg font-bold tracking-tight text-brand-dark-blue">
              Quote Request
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1135px] flex-col px-4 py-10 sm:px-6">
        <CartView backHref="/#pricing" doneHref="/dashboard" />
      </main>
    </div>
  );
}
