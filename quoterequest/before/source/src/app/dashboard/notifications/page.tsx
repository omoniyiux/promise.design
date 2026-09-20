"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, CircleCheck, LayoutGrid } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BackLink from "@/components/shared/BackLink";
import {
  useVendorNotificationsStore,
  type VendorNotification,
} from "@/store/useVendorNotificationsStore";
import { cn } from "@/lib/utils";

const KIND_ICON: Record<VendorNotification["kind"], { Icon: typeof Bell; cls: string }> = {
  verify: { Icon: CircleCheck, cls: "bg-[#fdf3e9] text-[#ef8c37]" },
  rfq: { Icon: LayoutGrid, cls: "bg-[#eff6ff] text-[#1d4ed8]" },
  account: { Icon: Bell, cls: "bg-[#f4f4f4] text-[#6c727f]" },
};

export default function DashboardNotificationsPage() {
  const router = useRouter();
  const notifications = useVendorNotificationsStore((s) => s.notifications);
  const markRead = useVendorNotificationsStore((s) => s.markRead);
  const markAllRead = useVendorNotificationsStore((s) => s.markAllRead);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible = filter === "all" ? notifications : notifications.filter((n) => !n.read);

  const open = (n: VendorNotification) => {
    markRead(n.id);
    if (n.href) router.push(n.href);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Notifications" />
      <BackLink href="/dashboard/profile" />

      <div className="-mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <p className="text-sm text-[#6c727f]">
            {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
          </p>
          {unreadCount > 0 && (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#86d845] text-xs font-semibold text-white">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-sm font-semibold text-[#5da919] hover:opacity-80"
          >
            Mark all read
          </button>
        )}
      </div>

      <div className="flex gap-2">
        {(["all", "unread"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium capitalize transition-colors",
              filter === f
                ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                : "border-[#ebebeb] bg-white text-[#6c727f] hover:border-[#86d845]"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#ebebeb] bg-white px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f6f7fa]">
            <Bell className="h-6 w-6 text-[#d3d2d3]" />
          </span>
          <p className="text-sm font-semibold text-[#0a1429]">Nothing unread</p>
          <p className="max-w-sm text-sm leading-relaxed text-[#6c727f]">
            New matched requests, job updates, and account activity will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#ebebeb] bg-white">
          {visible.map((n, i) => {
            const { Icon, cls } = KIND_ICON[n.kind];
            return (
              <button
                key={n.id}
                onClick={() => open(n)}
                className={cn(
                  "flex w-full items-start gap-3.5 px-5 py-4 text-left transition-colors hover:bg-[#fdfdfd]",
                  i !== visible.length - 1 && "border-b border-[#f4f4f4]",
                  !n.read && "bg-[#f3fbe9]/40"
                )}
              >
                <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", cls)}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "truncate text-sm",
                        n.read ? "font-medium text-[#0a1429]" : "font-semibold text-[#0a1429]"
                      )}
                    >
                      {n.title}
                    </span>
                    <span className="shrink-0 text-xs text-[#6c727f]">{n.time}</span>
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-[#6c727f]">{n.body}</span>
                </span>
                {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#86d845]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
