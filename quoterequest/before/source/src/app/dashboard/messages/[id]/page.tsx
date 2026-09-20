"use client";

import { use, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUp } from "lucide-react";
import { useChatStore } from "@/store/useChatStore";
import { cn } from "@/lib/utils";

export default function DashboardChatThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const conversations = useChatStore((s) => s.conversations);
  const messages = useChatStore((s) => s.messages[id]) ?? [];
  const sendMessage = useChatStore((s) => s.sendMessage);
  const markAsRead = useChatStore((s) => s.markAsRead);

  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const conversation = conversations.find((c) => c.id === id);

  useEffect(() => {
    markAsRead(id);
  }, [id, markAsRead]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  if (!conversation) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#ebebeb] bg-white px-6 py-24 text-center">
        <p className="text-sm text-[#6c727f]">Conversation not found.</p>
        <button
          onClick={() => router.push("/dashboard/messages")}
          className="text-sm font-semibold text-[#5da919]"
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
    <div className="mx-auto flex h-[calc(100dvh-4rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#ebebeb] bg-[#fdfdfd]">
      {/* Header */}
      <div className="flex h-16 items-center gap-3 border-b border-[#ebebeb] bg-white px-4">
        <button
          onClick={() => router.push("/dashboard/messages")}
          aria-label="Go back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f6f7fa] transition-colors hover:bg-[#ebebeb]"
        >
          <ArrowLeft className="h-5 w-5 text-[#0a1429]" />
        </button>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-sm font-semibold text-white">
          {conversation.otherPersonInitials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[#0a1429]">
            {conversation.otherPersonName}
          </p>
          <p className="truncate text-xs text-[#6c727f]">{conversation.serviceName}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-2.5 px-4 py-6">
          <span className="mx-auto rounded-full bg-white px-4 py-1.5 text-xs text-[#6c727f] ring-1 ring-[#ebebeb]">
            Conversation about {conversation.serviceName}
          </span>

          {messages.length === 0 && (
            <p className="mt-8 text-center text-sm text-[#a9aeb8]">
              Say hello to {conversation.otherPersonName} 👋
            </p>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn("flex flex-col gap-1", msg.fromMe ? "items-end" : "items-start")}
            >
              <div
                className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  msg.fromMe
                    ? "rounded-br-md bg-[#86d845] text-white"
                    : "rounded-bl-md bg-white text-[#0a1429] ring-1 ring-[#ebebeb]"
                )}
              >
                {msg.text}
              </div>
              <span className="px-1 text-[11px] text-[#a9aeb8]">
                {msg.time}
                {msg.fromMe && ` · ${msg.status === "read" ? "Read" : "Sent"}`}
              </span>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Composer */}
      <div className="border-t border-[#ebebeb] bg-white">
        <div className="flex items-end gap-3 px-4 py-3">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`Message ${conversation.otherPersonName}...`}
            rows={1}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-[#ebebeb] bg-[#fdfdfd] px-4 py-2.5 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
          />
          <button
            onClick={handleSend}
            disabled={!draft.trim()}
            aria-label="Send message"
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors",
              draft.trim() ? "bg-[#86d845] text-white hover:opacity-90" : "bg-[#f6f7fa] text-[#d3d2d3]"
            )}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
