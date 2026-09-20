"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Bell, LayoutGrid, PartyPopper } from "lucide-react";
import {
  useConsumerNotificationsStore,
  type ConsumerNotification,
} from "@/store/useConsumerNotificationsStore";
import { cn } from "@/lib/utils";

/** Notifications — mobile "Notifications" screen with mark-all-read. */

const KIND_STYLES: Record<ConsumerNotification["kind"], { Icon: typeof Bell; cls: string }> = {
  response: { Icon: LayoutGrid, cls: "bg-[#eff6ff] text-[#1e40af]" },
  job: { Icon: PartyPopper, cls: "bg-[#f3fbe9] text-[#5da919]" },
  account: { Icon: Bell, cls: "bg-[#f4f4f4] text-[#6c727f]" },
};

export default function ConsumerNotificationsPage() {
  const router = useRouter();
  const notifications = useConsumerNotificationsStore((s) => s.notifications);
  const markRead = useConsumerNotificationsStore((s) => s.markRead);
  const markAllRead = useConsumerNotificationsStore((s) => s.markAllRead);
  const unread = notifications.filter((n) => !n.read).length;

  const handleClick = (n: ConsumerNotification) => {
    markRead(n.id);
    if (n.href) router.push(n.href);
  };

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/consumer/profile")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
            Notifications
            {unread > 0 && (
              <span className="flex h-7 min-w-[28px] items-center justify-center rounded-full bg-[#86d845] px-2 text-sm font-semibold text-white">
                {unread}
              </span>
            )}
          </h1>
        </div>
        {unread > 0 && (
          <button
            onClick={markAllRead}
            className="text-base font-medium text-[#5da919] hover:opacity-80"
          >
            Mark all read
          </button>
        )}
      </div>

      {/* List */}
      <div className="flex flex-col divide-y divide-[#f4f4f4] overflow-hidden rounded-2xl border border-[#ebebeb]">
        {notifications.map((n) => {
          const { Icon, cls } = KIND_STYLES[n.kind];
          return (
            <button
              key={n.id}
              onClick={() => handleClick(n)}
              className={cn(
                "flex items-start gap-4 p-5 text-left transition-colors hover:bg-[#fbfbfb]",
                !n.read && "bg-[#f3fbe9]/50"
              )}
            >
              <span
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                  cls
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="truncate text-base font-semibold text-[#0a1429]">
                    {n.title}
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="text-sm text-[#a9aeb8]">{n.time}</span>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-[#86d845]" />}
                  </span>
                </span>
                <span className="mt-1 block text-base leading-relaxed text-[#6c727f]">
                  {n.body}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
