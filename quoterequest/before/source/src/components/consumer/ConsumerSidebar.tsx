"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/useChatStore";
import { useConsumerStore } from "@/store/useConsumerStore";
import { useConsumerNotificationsStore } from "@/store/useConsumerNotificationsStore";
import { SEED_CONVERSATIONS } from "@/data/chatSeeds";
import Image from "next/image";
import BellIcon from "@/assets/icons/bell_filled.svg";
import DashboardIcon from "@/assets/icons/dashboard_filled.svg";
import MessagesIcon from "@/assets/icons/messages_filled.svg";
import BusinessIcon from "@/assets/icons/business_filled.svg";
import InvoicesIcon from "@/assets/icons/invoices_filled.svg";
import MoreCnIcon from "@/assets/icons/more_cn_filled.svg";
import SettingsIcon from "@/assets/icons/settings_filled.svg";
import quoteMask from "@/assets/icons/quote_request_mask.png";

/**
 * Consumer counterpart of the dashboard sidebar (Figma "Quote Request" →
 * Dashboard 418:1333). Same shell as the vendor rail; the Quote Request
 * group carries the consumer product — Business, Invoices, More on CN and
 * Settings stay inert until those sections are built.
 */

const QUOTE_REQUEST_SUBS: { label: string; href: string }[] = [
  { label: "Home", href: "/consumer" },
  { label: "Quotes", href: "/consumer/quotes" },
  { label: "Responses", href: "/consumer/responses" },
  { label: "Referral", href: "/consumer/referral" },
  { label: "Profile", href: "/consumer/profile" },
];

function Badge({ value }: { value: number }) {
  return (
    <span className="flex min-w-[22px] items-center justify-center rounded-full bg-[#ef8c37] px-1.5 py-1 text-xs leading-none text-white">
      {value}
    </span>
  );
}

function InertItem({
  icon,
  label,
  chevron,
}: {
  icon: React.ReactNode;
  label: string;
  chevron?: boolean;
}) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-2 rounded-xl p-3 text-left font-medium text-[#6c727f] transition-colors hover:bg-[#f4f4f4]/60"
    >
      {icon}
      <span className="flex-1 text-base">{label}</span>
      {chevron && <ChevronDown className="h-5 w-5 shrink-0" />}
    </button>
  );
}

export default function ConsumerSidebar({
  variant = "desktop",
  onNavigate,
}: {
  variant?: "desktop" | "drawer";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [quoteOpen, setQuoteOpen] = useState(true);

  const conversations = useChatStore((s) => s.conversations);
  const storeIds = new Set(conversations.map((c) => c.id));
  const unreadMessages =
    conversations.reduce((sum, c) => sum + c.unreadCount, 0) +
    SEED_CONVERSATIONS.filter((c) => !storeIds.has(c.id)).reduce((sum, c) => sum + c.unreadCount, 0);
  const notifications = useConsumerNotificationsStore((s) => s.notifications);
  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const profile = useConsumerStore((s) => s.profile);
  const displayName = profile.displayName || "Promise Olaifa";
  const email = profile.email || "promise@gmail.com";

  const messagesActive = pathname.startsWith("/consumer/messages");

  const go = (href: string) => {
    onNavigate?.();
    router.push(href);
  };

  return (
    <aside
      className={cn(
        "flex-col overflow-y-auto border-r border-[#ebebeb] bg-[#fdfdfd] px-[22px] py-6",
        variant === "desktop"
          ? "fixed inset-y-0 left-0 z-30 hidden w-[241px] md:flex"
          : "flex h-full w-[280px]"
      )}
    >
      {/* Logo + notifications */}
      <div className="flex items-center justify-between pb-4">
        <Link href="/consumer" onClick={onNavigate} aria-label="Home">
          <Image src="/images/qr-logo.png" alt="Quote Request" width={30} height={40} />
        </Link>
        <Link
          href="/consumer/notifications"
          onClick={onNavigate}
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#6c727f] transition-colors hover:bg-[#f4f4f4]/60"
        >
          <BellIcon className="h-[22px] w-[18px]" />
          {unreadNotifications > 0 && (
            <span className="absolute right-0 top-0 flex min-w-[20px] items-center justify-center rounded-full bg-[#ef8c37] px-1.5 py-0.5 text-xs leading-none text-white">
              {unreadNotifications}
            </span>
          )}
        </Link>
      </div>

      {/* Main nav */}
      <nav className="flex flex-col">
        <InertItem icon={<DashboardIcon className="h-6 w-6 shrink-0" />} label="Dashboard" />

        <Link
          href="/consumer/messages"
          onClick={onNavigate}
          className={cn(
            "flex w-full items-center gap-2 rounded-xl p-3 font-medium transition-colors",
            messagesActive ? "bg-[#f4f4f4] text-[#0a1429]" : "text-[#6c727f] hover:bg-[#f4f4f4]/60"
          )}
        >
          <MessagesIcon className="h-6 w-6 shrink-0" />
          <span className="flex-1 text-base">Messages</span>
          {unreadMessages > 0 && <Badge value={unreadMessages} />}
        </Link>

        {/* Quote Request group — the working section */}
        <div className="flex flex-col">
          <button
            type="button"
            onClick={() => setQuoteOpen((o) => !o)}
            className="flex w-full items-center justify-between rounded-lg bg-[#f4f4f4] p-3 text-left"
          >
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                className="h-6 w-6 shrink-0 bg-[#6c727f]"
                style={{
                  maskImage: `url(${quoteMask.src})`,
                  maskSize: "100% 100%",
                  WebkitMaskImage: `url(${quoteMask.src})`,
                  WebkitMaskSize: "100% 100%",
                }}
              />
              <span className="text-base font-medium text-[#6c727f]">Quote Request</span>
            </span>
            <ChevronDown
              className={cn(
                "h-5 w-5 shrink-0 text-[#6c727f] transition-transform duration-200",
                quoteOpen && "rotate-180"
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {quoteOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex flex-col overflow-hidden"
              >
                {QUOTE_REQUEST_SUBS.map((sub) => {
                  const active =
                    sub.href === "/consumer"
                      ? pathname === "/consumer" ||
                        pathname.startsWith("/consumer/category") ||
                        pathname.startsWith("/consumer/request")
                      : pathname.startsWith(sub.href);
                  return (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex w-full items-center rounded-lg py-3 pr-4 transition-colors",
                        active ? "gap-[33px] pl-2" : "pl-11 hover:bg-[#f4f4f4]/60"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={variant === "desktop" ? "qr-consumer-active-bar" : undefined}
                          className="h-[14px] w-[3px] rounded-[2px] bg-[#ef8c37]"
                        />
                      )}
                      <span
                        className={cn(
                          "text-sm font-medium leading-[14px]",
                          active ? "text-[#0a1429]" : "text-[#6c727f]"
                        )}
                      >
                        {sub.label}
                      </span>
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <InertItem icon={<BusinessIcon className="h-6 w-6 shrink-0" />} label="Business" chevron />
        <InertItem icon={<InvoicesIcon className="h-6 w-6 shrink-0" />} label="Invoices" />

        <div className="my-4 h-px w-full bg-[#ebebeb]" />

        <InertItem icon={<MoreCnIcon className="h-6 w-6 shrink-0" />} label="More on CN" chevron />
      </nav>

      {/* Bottom: settings + profile */}
      <div className="mt-auto flex flex-col pt-6">
        <InertItem icon={<SettingsIcon className="h-6 w-6 shrink-0" />} label="Settings" />

        <div className="my-4 h-px w-full bg-[#ebebeb]" />

        <button
          type="button"
          onClick={() => go("/consumer/profile")}
          className="flex w-full items-center gap-1 rounded-xl p-3 text-left transition-colors hover:bg-[#f4f4f4]/60"
        >
          <span className="flex items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-xl leading-none text-white">
              {displayName
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
            <span className="flex min-w-0 flex-col gap-1.5">
              <span className="truncate text-sm font-medium leading-[14px] text-[#0a1429]">
                {displayName}
              </span>
              <span className="w-[108px] truncate text-xs font-medium leading-3 text-[#6c727f]">
                {email}
              </span>
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-[#0a1429]" />
        </button>
      </div>
    </aside>
  );
}
