import Link from "next/link";
import Image from "next/image";

/**
 * Minimal chrome for the public (no-dashboard) request flow reached from the
 * landing page: logo home link + sign-in shortcut, content centered below.
 */
export default function PublicFlowShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#0a1429]">
      <header className="mx-auto flex w-full max-w-[1135px] items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/" aria-label="Quote Request home" className="flex items-center gap-2">
          <Image src="/images/qr-logo.png" alt="" width={27} height={36} />
          <span className="text-lg font-semibold tracking-[-0.18px]">Quote Request</span>
        </Link>
        <Link
          href="/login"
          className="rounded-full border border-[#ebebeb] px-4 py-2 text-sm font-medium text-[#0a1429] transition-colors hover:border-[#86d845]"
        >
          Sign in
        </Link>
      </header>
      <main className="px-4 pb-16 pt-4 sm:px-6">{children}</main>
    </div>
  );
}
