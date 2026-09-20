"use client";

import { use, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CheckCheck, Plus } from "lucide-react";
import { useChatStore } from "@/store/useChatStore";
import { SEED_CONVERSATIONS, SEED_MESSAGES } from "@/data/chatSeeds";
import { cn } from "@/lib/utils";

/** Chat thread — mobile conversation screen with the on-platform protection notice. */
export default function ConsumerChatThreadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");

  const conversations = useChatStore((s) => s.conversations);
  const storeMessages = useChatStore((s) => s.messages[id]);
  const addConversation = useChatStore((s) => s.addConversation);
  const sendMessage = useChatStore((s) => s.sendMessage);
  const markAsRead = useChatStore((s) => s.markAsRead);

  const conversation =
    conversations.find((c) => c.id === id) ?? SEED_CONVERSATIONS.find((c) => c.id === id);

  // Hydrate a seed conversation into the store the first time it's opened.
  useEffect(() => {
    if (!conversations.some((c) => c.id === id)) {
      const seed = SEED_CONVERSATIONS.find((c) => c.id === id);
      if (seed) addConversation({ ...seed, unreadCount: 0 });
    } else {
      markAsRead(id);
    }
  }, [id, conversations, addConversation, markAsRead]);

  const messages = useMemo(() => {
    const seeds = (SEED_MESSAGES[id] ?? []).map((m, i) => ({ ...m, createdAt: i }));
    return [...seeds, ...(storeMessages ?? [])];
  }, [id, storeMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  if (!conversation) {
    return (
      <div className="mx-auto flex w-full max-w-[860px] flex-col items-center gap-4 py-20 text-center">
        <p className="text-lg font-semibold text-[#0a1429]">Conversation not found</p>
        <button
          onClick={() => router.push("/consumer/messages")}
          className="text-base font-medium text-[#5da919]"
        >
          Back to Messages
        </button>
      </div>
    );
  }

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;
    sendMessage(id, text);
    setDraft("");
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-120px)] w-full max-w-[860px] flex-col md:h-[calc(100vh-64px)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-[#ebebeb] pb-4">
        <button
          onClick={() => router.push("/consumer/messages")}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-base font-semibold text-white">
          {conversation.otherPersonInitials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold text-[#0a1429]">
            {conversation.otherPersonName}
          </p>
          <p className="text-sm text-[#6c727f]">{conversation.serviceName}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#ebebeb]" />
          <span className="text-sm text-[#a9aeb8]">Today</span>
          <span className="h-px flex-1 bg-[#ebebeb]" />
        </div>

        <div className="mb-6 rounded-2xl bg-[#f6f7fa] px-5 py-4 text-center text-sm leading-relaxed text-[#6c727f]">
          Sending a message keeps the conversation on Quote Request and protects both parties.
        </div>

        <div className="flex flex-col gap-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn("flex items-end gap-2", msg.fromMe ? "justify-end" : "justify-start")}
            >
              {!msg.fromMe && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ef8c37] text-xs font-semibold text-white">
                  {conversation.otherPersonInitials}
                </span>
              )}
              <div
                className={cn(
                  "max-w-[75%] rounded-3xl px-5 py-3.5",
                  msg.fromMe
                    ? "rounded-br-lg bg-[#86d845] text-white"
                    : "rounded-bl-lg bg-[#f6f7fa] text-[#0a1429]"
                )}
              >
                <p className="text-base leading-relaxed">{msg.text}</p>
                <p
                  className={cn(
                    "mt-1 flex items-center justify-end gap-1 text-xs",
                    msg.fromMe ? "text-white/85" : "text-[#a9aeb8]"
                  )}
                >
                  {msg.time}
                  {msg.fromMe &&
                    (msg.status === "sent" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCheck className="h-3.5 w-3.5" />
                    ))}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <div className="flex items-center gap-3 border-t border-[#ebebeb] pt-4">
        <button
          type="button"
          aria-label="Attach"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f6f7fa] text-[#6c727f] transition-colors hover:bg-[#ebebeb]"
        >
          <Plus className="h-5 w-5" />
        </button>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="h-12 min-w-0 flex-1 rounded-full bg-[#f6f7fa] px-5 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8]"
        />
        <button
          onClick={handleSend}
          disabled={!draft.trim()}
          aria-label="Send"
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-all",
            draft.trim()
              ? "bg-[#86d845] text-white hover:opacity-90 active:scale-95"
              : "bg-[#f0f1f5] text-[#a9aeb8]"
          )}
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
