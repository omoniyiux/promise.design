"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Gift, List, LogOut, Megaphone, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/useChatStore";
import { useVendorStore } from "@/store/useVendorStore";
import { useVendorNotificationsStore } from "@/store/useVendorNotificationsStore";
import { BROWSE_CATEGORIES } from "@/lib/browseCategories";
import Image from "next/image";
import BellIcon from "@/assets/icons/bell_filled.svg";
import DashboardIcon from "@/assets/icons/dashboard_filled.svg";
import MessagesIcon from "@/assets/icons/messages_filled.svg";
import InvoicesIcon from "@/assets/icons/invoices_filled.svg";
import SettingsIcon from "@/assets/icons/settings_filled.svg";
import BusinessIcon from "@/assets/icons/business_filled.svg";
import BookmarkIcon from "@/assets/icons/bookmark_fill.svg";
import quoteMask from "@/assets/icons/quote_request_mask.png";

/**
 * Vendor dashboard sidebar. "Quote Request" and "Listings" are independently
 * collapsible groups; everything else is a flat link. Every item routes
 * somewhere real — see src/lib/browseCategories.ts for the Listings subs.
 */

const QUOTE_REQUEST_SUBS: { label: string; href: string }[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Request", href: "/dashboard/rfqs" },
  { label: "Business", href: "/dashboard/listings" },
  { label: "Plans", href: "/dashboard/plans" },
  { label: "Profile", href: "/dashboard/profile" },
];

const LISTINGS_SUBS = BROWSE_CATEGORIES.map((c) => ({
  label: c.label,
  href: `/dashboard/browse/${c.slug}`,
}));

/** Exact-match for /dashboard itself, prefix-match for everything else. */
function isActive(pathname: string, href: string) {
  return href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);
}

function Badge({ value }: { value: number }) {
  return (
    <span className="flex min-w-[22px] items-center justify-center rounded-full bg-[#ef8c37] px-1.5 py-1 text-xs leading-none text-white">
      {value}
    </span>
  );
}

function NavLink({
  href,
  icon,
  label,
  active,
  badge,
  onNavigate,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  badge?: number;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "flex w-full items-center gap-2 rounded-xl p-3 font-medium transition-colors",
        active ? "bg-[#f4f4f4] text-[#0a1429]" : "text-[#6c727f] hover:bg-[#f4f4f4]/60"
      )}
    >
      {icon}
      <span className="flex-1 text-base">{label}</span>
      {!!badge && <Badge value={badge} />}
    </Link>
  );
}

function NavGroup({
  label,
  icon,
  subs,
  open,
  onToggle,
  pathname,
  onNavigate,
  activeBarLayoutId,
}: {
  label: string;
  icon: React.ReactNode;
  subs: { label: string; href: string }[];
  open: boolean;
  onToggle: () => void;
  pathname: string;
  onNavigate?: () => void;
  activeBarLayoutId?: string;
}) {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-lg bg-[#f4f4f4] p-3 text-left"
      >
        <span className="flex items-center gap-2">
          {icon}
          <span className="text-base font-medium text-[#6c727f]">{label}</span>
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-[#6c727f] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex flex-col overflow-hidden"
          >
            {subs.map((sub) => {
              const active = isActive(pathname, sub.href);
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
                      layoutId={activeBarLayoutId}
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
  );
}

export default function DashboardSidebar({
  variant = "desktop",
  onNavigate,
}: {
  variant?: "desktop" | "drawer";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    "quote-request": true,
    listings: pathname.startsWith("/dashboard/browse"),
  });
  const toggleGroup = (id: string) =>
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));

  const conversations = useChatStore((s) => s.conversations);
  const unreadMessages = conversations.reduce((sum, c) => sum + c.unreadCount, 0);
  const notifications = useVendorNotificationsStore((s) => s.notifications);
  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const firstName = useVendorStore((s) => s.firstName);
  const displayName = firstName || "Promise Olaifa";

  const go = (href: string) => {
    onNavigate?.();
    router.push(href);
  };

  const handleLogout = () => {
    onNavigate?.();
    useVendorStore.getState().reset();
    router.push("/");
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
        <Link href="/dashboard" onClick={onNavigate} aria-label="Home">
          <Image src="/images/qr-logo.png" alt="Quote Request" width={30} height={40} />
        </Link>
        <Link
          href="/dashboard/notifications"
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
        <NavLink
          href="/dashboard/home"
          icon={<DashboardIcon className="h-6 w-6 shrink-0" />}
          label="Dashboard"
          active={pathname === "/dashboard/home"}
          onNavigate={onNavigate}
        />

        <NavLink
          href="/dashboard/club-connect"
          icon={<Users className="h-6 w-6 shrink-0" strokeWidth={1.75} />}
          label="Club Connect"
          active={isActive(pathname, "/dashboard/club-connect")}
          onNavigate={onNavigate}
        />

        <NavGroup
          label="Quote Request"
          icon={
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
          }
          subs={QUOTE_REQUEST_SUBS}
          open={!!openGroups["quote-request"]}
          onToggle={() => toggleGroup("quote-request")}
          pathname={pathname}
          onNavigate={onNavigate}
          activeBarLayoutId={variant === "desktop" ? "qr-active-bar" : undefined}
        />

        <NavLink
          href="/dashboard/business"
          icon={<BusinessIcon className="h-6 w-6 shrink-0" />}
          label="My Businesses"
          active={isActive(pathname, "/dashboard/business")}
          onNavigate={onNavigate}
        />

        <NavGroup
          label="Listings"
          icon={<List className="h-6 w-6 shrink-0 text-[#6c727f]" strokeWidth={1.75} />}
          subs={LISTINGS_SUBS}
          open={!!openGroups["listings"]}
          onToggle={() => toggleGroup("listings")}
          pathname={pathname}
          onNavigate={onNavigate}
          activeBarLayoutId={variant === "desktop" ? "listings-active-bar" : undefined}
        />

        <NavLink
          href="/dashboard/favorites"
          icon={<BookmarkIcon className="h-6 w-6 shrink-0" />}
          label="Favorites"
          active={isActive(pathname, "/dashboard/favorites")}
          onNavigate={onNavigate}
        />

        <NavLink
          href="/dashboard/messages"
          icon={<MessagesIcon className="h-6 w-6 shrink-0" />}
          label="Messages"
          active={isActive(pathname, "/dashboard/messages")}
          badge={unreadMessages}
          onNavigate={onNavigate}
        />

        <NavLink
          href="/dashboard/invoices"
          icon={<InvoicesIcon className="h-6 w-6 shrink-0" />}
          label="Invoices"
          active={isActive(pathname, "/dashboard/invoices")}
          onNavigate={onNavigate}
        />

        <NavLink
          href="/dashboard/adverts"
          icon={<Megaphone className="h-6 w-6 shrink-0 text-[#6c727f]" strokeWidth={1.75} />}
          label="Adverts"
          active={isActive(pathname, "/dashboard/adverts")}
          onNavigate={onNavigate}
        />
      </nav>

      {/* Bottom: referrals, settings, logout, profile */}
      <div className="mt-auto flex flex-col pt-6">
        <NavLink
          href="/dashboard/referral"
          icon={<Gift className="h-6 w-6 shrink-0 text-[#6c727f]" strokeWidth={1.75} />}
          label="Referrals"
          active={isActive(pathname, "/dashboard/referral")}
          onNavigate={onNavigate}
        />

        <NavLink
          href="/dashboard/profile"
          icon={<SettingsIcon className="h-6 w-6 shrink-0" />}
          label="Settings"
          active={isActive(pathname, "/dashboard/profile")}
          onNavigate={onNavigate}
        />

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-xl p-3 text-left font-medium text-[#e40000] transition-colors hover:bg-[#fef2f2]"
        >
          <LogOut className="h-6 w-6 shrink-0" strokeWidth={1.75} />
          <span className="flex-1 text-base">Logout</span>
        </button>

        <div className="my-4 h-px w-full bg-[#ebebeb]" />

        <button
          type="button"
          onClick={() => go("/dashboard/profile")}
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
                promise@gmail.com
              </span>
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-[#0a1429]" />
        </button>
      </div>
    </aside>
  );
}
