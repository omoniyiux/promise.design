"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu } from "lucide-react";
import ConsumerSidebar from "@/components/consumer/ConsumerSidebar";
import { useConsumerNotificationsStore } from "@/store/useConsumerNotificationsStore";
import ChatAiIcon from "@/assets/icons/chat_ai_filled.svg";
import ForwardIcon from "@/assets/icons/forward_regular.svg";
import BellIcon from "@/assets/icons/bell_filled.svg";

/**
 * Client chrome for the consumer dashboard: fixed sidebar on md+, a top bar
 * with a slide-in drawer below md, and a subtle fade-up transition on route
 * change. Mirrors the vendor DashboardShell.
 */
export default function ConsumerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const notifications = useConsumerNotificationsStore((s) => s.notifications);
  const unread = notifications.filter((n) => !n.read).length;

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
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Messages"
            onClick={() => router.push("/consumer/messages")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-colors active:bg-[#ebebeb]"
          >
            <ChatAiIcon className="h-[18px] w-5" />
          </button>
          <button
            type="button"
            aria-label="Switch to vendor"
            onClick={() => router.push("/dashboard")}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#86d845] text-white transition-opacity active:opacity-80"
          >
            <ForwardIcon className="h-[18px] w-[18px]" />
          </button>
          <Link
            href="/consumer/notifications"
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

      {/* Desktop sidebar */}
      <ConsumerSidebar />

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
              <ConsumerSidebar variant="drawer" onNavigate={() => setDrawerOpen(false)} />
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
