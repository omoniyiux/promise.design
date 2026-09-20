"use client";

import CartView from "@/components/plans/CartView";

export default function DashboardCartPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col">
      <CartView backHref="/dashboard/plans" doneHref="/dashboard" />
    </div>
  );
}
