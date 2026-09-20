"use client";

import { useRouter } from "next/navigation";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { useChatStore } from "@/store/useChatStore";
import { cn } from "@/lib/utils";
import ChatAiIcon from "@/assets/icons/chat_ai_filled.svg";

export default function DashboardMessagesPage() {
  const router = useRouter();
  const conversations = useChatStore((s) => s.conversations);

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Messages" />

      <p className="-mt-2 text-sm text-[#6c727f]">
        Conversations with customers about your requests and jobs.
      </p>

      {conversations.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#ebebeb] bg-white px-6 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f6f7fa] text-[#d3d2d3]">
            <ChatAiIcon className="h-7 w-8" />
          </span>
          <p className="text-lg font-semibold text-[#0a1429]">No messages yet</p>
          <p className="max-w-sm text-sm leading-relaxed text-[#6c727f]">
            When you message a customer from a request or job, the conversation will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#ebebeb] bg-white">
          {conversations.map((conv, i) => (
            <button
              key={conv.id}
              onClick={() => router.push(`/dashboard/messages/${conv.id}`)}
              className={cn(
                "flex w-full items-center gap-3.5 px-5 py-4 text-left transition-colors hover:bg-[#fdfdfd]",
                i !== conversations.length - 1 && "border-b border-[#f4f4f4]"
              )}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-sm font-semibold text-white">
                {conv.otherPersonInitials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="truncate text-sm font-semibold text-[#0a1429]">
                    {conv.otherPersonName}
                  </span>
                  <span className="shrink-0 text-xs text-[#6c727f]">{conv.lastMessageTime}</span>
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "truncate text-sm",
                      conv.unreadCount > 0 ? "font-medium text-[#0a1429]" : "text-[#6c727f]"
                    )}
                  >
                    {conv.lastMessage || conv.serviceName}
                  </span>
                  {conv.unreadCount > 0 && (
                    <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[#ef8c37] px-1.5 text-xs font-bold text-white">
                      {conv.unreadCount}
                    </span>
                  )}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
