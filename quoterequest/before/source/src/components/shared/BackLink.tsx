"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Back link for account sub-pages (earnings, reviews, portfolio, etc.) that return to the profile page. */
export default function BackLink({
  href,
  label = "Back to profile",
}: {
  href: string;
  label?: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </Link>
  );
}
