"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingCart, Zap } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { useVendorNotificationsStore } from "@/store/useVendorNotificationsStore";
import { useCartStore } from "@/store/useCartStore";
import { useActiveBusiness } from "@/store/useVendorStore";
import { cn } from "@/lib/utils";
import HelpFaqButton from "@/components/dashboard/HelpFaqButton";
import ChatAiIcon from "@/assets/icons/chat_ai_filled.svg";
import ForwardIcon from "@/assets/icons/forward_regular.svg";
import BellIcon from "@/assets/icons/bell_filled.svg";

/**
 * Client chrome for the dashboard: fixed sidebar on md+, a top bar with a
 * slide-in drawer below md, and a subtle fade-up transition on route change.
 */
export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const notifications = useVendorNotificationsStore((s) => s.notifications);
  const unread = notifications.filter((n) => !n.read).length;
  const cartItem = useCartStore((s) => s.item);
  const biz = useActiveBusiness();

  // Close the drawer whenever navigation happens.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white text-[#0a1429]">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between gap-1 border-b border-[#ebebeb] bg-white px-4 md:hidden">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setDrawerOpen(true)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#0a1429] transition-colors active:bg-[#f4f4f4]"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Plan name + icon cluster, grouped so the plan pill sits right next
            to the icons on the right — matches the desktop badge styling. */}
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/plans"
            className={cn(
              "flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors active:scale-95",
              biz.planId
                ? "border-[#c8ec9d] bg-[#f3fbe9] text-[#5da919]"
                : "border-[#fcd34d] bg-[#fffbeb] text-[#b45309]"
            )}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span className="max-w-[84px] truncate">{biz.planId ? biz.planName : "No plan"}</span>
          </Link>

          <div className="flex items-center gap-1">
            <HelpFaqButton className="h-9 w-9" />
            <button
              type="button"
              aria-label="Messages"
              onClick={() => router.push("/dashboard/messages")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-colors active:bg-[#ebebeb]"
            >
              <ChatAiIcon className="h-[18px] w-5" />
            </button>
            <AnimatePresence>
              {cartItem && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0.4 }}
                >
                  <Link
                    href="/dashboard/plans/cart"
                    aria-label="Cart"
                    className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#86d845] text-white"
                  >
                    <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={2.2} />
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#e5484d] px-1 text-[10px] font-semibold text-white">
                      {cartItem.qty}
                    </span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              type="button"
              aria-label="Switch to consumer"
              onClick={() => router.push("/consumer")}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#86d845] text-white transition-opacity active:opacity-80"
            >
              <ForwardIcon className="h-[18px] w-[18px]" />
            </button>
            <Link
              href="/dashboard/notifications"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl text-[#6c727f]"
            >
              <BellIcon className="h-5 w-4" />
              {unread > 0 && (
                <span className="absolute right-0.5 top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-[#ef8c37] px-1 py-0.5 text-[10px] leading-none text-white">
                  {unread}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <DashboardSidebar />

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-[#0a1429]/40 md:hidden"
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
              className="fixed inset-y-0 left-0 z-50 md:hidden"
            >
              <DashboardSidebar variant="drawer" onNavigate={() => setDrawerOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="min-h-screen md:ml-[241px]">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="px-4 py-6 sm:px-6 md:px-8 md:py-8"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
