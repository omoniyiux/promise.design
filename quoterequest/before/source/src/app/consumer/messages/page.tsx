"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import ConsumerHeader from "@/components/consumer/ConsumerHeader";
import { useChatStore } from "@/store/useChatStore";
import { SEED_CONVERSATIONS } from "@/data/chatSeeds";
import { cn } from "@/lib/utils";

/** Messages — conversation list (mobile "Messages" screen). */

const AVATAR_TINTS = ["bg-[#86d845]", "bg-[#ef8c37]"];

export default function ConsumerMessagesPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const storeConversations = useChatStore((s) => s.conversations);

  const conversations = useMemo(() => {
    const storeIds = new Set(storeConversations.map((c) => c.id));
    return [
      ...storeConversations,
      ...SEED_CONVERSATIONS.filter((c) => !storeIds.has(c.id)),
    ];
  }, [storeConversations]);

  const visible = conversations.filter(
    (c) =>
      !query.trim() ||
      c.otherPersonName.toLowerCase().includes(query.toLowerCase()) ||
      c.serviceName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6">
      <ConsumerHeader title="Messages" />

      {/* Search */}
      <div className="flex items-center gap-3 rounded-2xl bg-[#f6f7fa] px-4 py-3.5">
        <Search className="h-5 w-5 shrink-0 text-[#6c727f]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search messages..."
          className="min-w-0 flex-1 bg-transparent text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8]"
        />
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-[#ebebeb] bg-white py-16 text-center">
          <p className="text-base font-semibold text-[#0a1429]">No conversations yet</p>
          <p className="mt-1 text-sm text-[#6c727f]">
            When you message a vendor about a request, the conversation will appear here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-[#f4f4f4] rounded-2xl border border-[#ebebeb] bg-white px-5">
          {visible.map((conv, i) => (
            <button
              key={conv.id}
              onClick={() => router.push(`/consumer/messages/${conv.id}`)}
              className="flex items-center gap-4 py-4 text-left transition-colors hover:bg-[#fbfbfb]"
            >
              <span
                className={cn(
                  "flex h-13 w-13 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white",
                  AVATAR_TINTS[i % AVATAR_TINTS.length]
                )}
              >
                {conv.otherPersonInitials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-base font-semibold text-[#0a1429]">
                    {conv.otherPersonName}
                  </span>
                  <span className="shrink-0 rounded-full bg-[#f4f4f4] px-2.5 py-0.5 text-sm text-[#6c727f]">
                    {conv.serviceName}
                  </span>
                </span>
                <span className="mt-1 block truncate text-base text-[#6c727f]">
                  {conv.lastMessage}
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="text-sm text-[#a9aeb8]">{conv.lastMessageTime}</span>
                {conv.unreadCount > 0 && (
                  <span className="flex min-w-[24px] items-center justify-center rounded-full bg-[#86d845] px-1.5 py-1 text-sm leading-none text-white">
                    {conv.unreadCount}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
