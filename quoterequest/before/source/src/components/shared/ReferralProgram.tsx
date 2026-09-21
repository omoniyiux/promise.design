"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Pencil, Share2, X } from "lucide-react";
import { useReferralStore, getReferralLinkUrl } from "@/store/useReferralStore";
import { useConsumerStore } from "@/store/useConsumerStore";
import { useVendorStore } from "@/store/useVendorStore";
import { cn } from "@/lib/utils";

/** Referral Program body — shared between the consumer and vendor sides. */

const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;

// TODO: replace with the real earnings-dashboard URL.
const EARNINGS_LINK = "#";

function slugify(raw: string): string {
  return raw.trim().replace(/[^a-zA-Z0-9_]+/g, "").slice(0, 20);
}

export default function ReferralProgram({ role }: { role: "consumer" | "vendor" }) {
  const username = useReferralStore((s) => s[role].username);
  const setUsername = useReferralStore((s) => s.setUsername);

  const consumerName = useConsumerStore((s) => s.profile.displayName);
  const vendorFirstName = useVendorStore((s) => s.firstName);
  const defaultName = role === "consumer" ? consumerName : vendorFirstName;

  useEffect(() => {
    if (username) return;
    setUsername(role, slugify(defaultName || "user") || "user");
  }, [username, defaultName, role, setUsername]);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const link = username ? getReferralLinkUrl(username) : null;

  const startEdit = () => {
    setDraft(username ?? "");
    setError(null);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setError(null);
  };

  const saveEdit = () => {
    const clean = draft.trim();
    if (!USERNAME_PATTERN.test(clean)) {
      setError("3-20 characters — letters, numbers, underscores only");
      return;
    }
    setUsername(role, clean);
    setEditing(false);
    setError(null);
  };

  const handleCopy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the link is visible for manual copy.
    }
  };

  const handleShare = async () => {
    if (!link) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Quote Request",
          text: "Join me on Quote Request and get quotes from verified Nigerian vendors!",
          url: link,
        });
        return;
      } catch {
        // fall through to copy
      }
    }
    handleCopy();
  };

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Invite hero */}
      <div className="rounded-2xl bg-gradient-to-br from-[#9be25b] to-[#5da919] p-7 text-white">
        <p className="text-lg font-semibold tracking-[-0.2px]">Invite &amp; earn</p>
        <p className="mt-2 text-base leading-relaxed text-white/90">
          {role === "vendor"
            ? "Share your link with other vendors and earn ₦5,000 for every referral who joins."
            : "Share your link with friends and earn ₦1,500 for every referral who joins."}
        </p>
      </div>

      {/* Referral link */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
            Your Referral Link
          </h2>
          {!editing && (
            <button
              onClick={startEdit}
              className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#5da919] hover:opacity-80"
            >
              <Pencil className="h-3.5 w-3.5" />
              Change username
            </button>
          )}
        </div>

        {editing ? (
          <div className="mt-4 flex flex-col gap-2">
            <div
              className={cn(
                "flex items-center gap-2 rounded-2xl border bg-[#f6f7fa] px-4 py-3",
                error ? "border-[#e04f4f]" : "border-[#86d845]"
              )}
            >
              <span className="shrink-0 text-base text-[#a9aeb8]">quoterequest.ng/ref/</span>
              <input
                autoFocus
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value.replace(/\s/g, ""));
                  setError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveEdit();
                  if (e.key === "Escape") cancelEdit();
                }}
                maxLength={20}
                className="min-w-0 flex-1 bg-transparent text-base font-medium text-[#0a1429] outline-none"
                placeholder="e.g. Omoniyiux"
              />
              <button
                onClick={saveEdit}
                aria-label="Save username"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#5da919] transition-colors hover:bg-white"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                onClick={cancelEdit}
                aria-label="Cancel"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#6c727f] transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {error && <p className="text-sm text-[#e04f4f]">{error}</p>}
          </div>
        ) : (
          <>
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#f6f7fa] px-4 py-3.5">
              <span className="min-w-0 flex-1 truncate text-base text-[#0a1429]">{link}</span>
              <button
                onClick={handleCopy}
                aria-label="Copy link"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#6c727f] transition-colors hover:bg-white"
              >
                {copied ? <Check className="h-4 w-4 text-[#5da919]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
            <p className="mt-2 text-sm text-[#a9aeb8]">
              {copied ? "Copied to clipboard!" : "Copy the link or share it directly"}
            </p>
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleCopy}
                className="h-12 flex-1 rounded-full border border-[#ebebeb] bg-white text-base font-medium text-[#0a1429] transition-all hover:bg-[#f6f7fa] active:scale-[0.99]"
              >
                Copy Link
              </button>
              <button
                onClick={handleShare}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#86d845] text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
              >
                <Share2 className="h-4 w-4" />
                Share Link
              </button>
            </div>
          </>
        )}
      </div>

      <a
        href={EARNINGS_LINK}
        target="_blank"
        rel="noreferrer"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#ebebeb] bg-white text-base font-medium text-[#0a1429] transition-all hover:bg-[#f6f7fa] active:scale-[0.99]"
      >
        <ExternalLink className="h-4 w-4" />
        View Earnings
      </a>
    </div>
  );
}
