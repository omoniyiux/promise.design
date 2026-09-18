"use client";

import { useRouter } from "next/navigation";
import ChatAiIcon from "@/assets/icons/chat_ai_filled.svg";
import NotificationIcon from "@/assets/icons/notification_bell_filled.svg";
import ForwardIcon from "@/assets/icons/forward_regular.svg";

/**
 * Content-area header from the Figma consumer dashboard (418:1333): page
 * title on the left, chat + notification utilities and the "Switch to
 * Vendor" role switch on the right.
 */
export default function ConsumerHeader({ title }: { title: string }) {
  const router = useRouter();

  return (
    // Sticks to the viewport (below the h-14 mobile top bar) while the page
    // scrolls underneath; negative margins re-span the shell's content padding.
    <div className="sticky top-14 z-30 -mx-4 -mt-6 border-b border-[#f4f4f4] bg-white px-4 pb-3 pt-4 sm:-mx-6 sm:px-6 md:top-0 md:-mx-8 md:-mt-8 md:px-8 md:pt-6">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
      <h1 className="text-2xl font-semibold leading-10 tracking-[-0.24px] text-[#0a1429]">
        {title}
      </h1>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Messages and role-switch live in the mobile top bar below md;
            shown here only at md+ where that top bar is hidden. */}
        <button
          type="button"
          aria-label="Messages"
          onClick={() => router.push("/consumer/messages")}
          className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] p-2.5 text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95 md:flex"
        >
          <ChatAiIcon className="h-5 w-[22px]" />
        </button>
        <button
          type="button"
          aria-label="Notifications"
          onClick={() => router.push("/consumer/notifications")}
          className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] p-2.5 text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95 md:flex"
        >
          <NotificationIcon className="h-[19px] w-[18px]" />
        </button>
        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="hidden h-12 items-center justify-center gap-2 rounded-2xl bg-[#86d845] px-3 py-2 text-white transition-all hover:opacity-90 active:scale-[0.98] sm:px-4 md:flex"
        >
          <ForwardIcon className="h-5 w-5" />
          <span className="hidden text-base font-medium leading-6 sm:inline">Switch to Vendor</span>
        </button>
      </div>
    </div>
    </div>
  );
}
