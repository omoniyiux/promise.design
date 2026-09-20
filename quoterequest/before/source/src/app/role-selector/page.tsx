"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthShell from "@/components/layout/AuthShell";
import SearchIcon from "@/assets/icons/search.svg";
import BriefcaseIcon from "@/assets/icons/briefcase_fill.svg";
import ArrowLeftLine from "@/assets/icons/arrow_left_line.svg";

export default function RoleSelectorPage() {
  const router = useRouter();

  return (
    <AuthShell>
      <button
        onClick={() => router.back()}
        aria-label="Go back"
        className="mb-6 flex h-9 w-9 items-center justify-center self-start rounded-full border border-black/[0.08] bg-white shadow-sm"
      >
        <ArrowLeftLine width={20} height={20} className="text-black" />
      </button>

      <h1 className="text-3xl font-semibold leading-tight text-black">
        How will you use Quote Request?
      </h1>
      <p className="mt-2 text-sm text-brand-gray-500">Choose your role to get started</p>

      <div className="mt-6 flex flex-col gap-4">
        <button
          onClick={() => router.push("/signup")}
          className="flex items-center gap-3.5 rounded-[20px] border-[1.5px] border-brand-orange-500 bg-[#fffaf5] p-4 text-left transition-transform active:scale-[0.98]"
        >
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#fff4e5]">
            <SearchIcon width={28} height={28} className="text-brand-orange-500" />
          </span>
          <span className="flex-1">
            <span className="block text-base font-semibold text-black">Find Services</span>
            <span className="mt-1 block text-xs leading-relaxed text-brand-gray-600">
              Request quotes from verified Nigerian businesses and service providers
            </span>
          </span>
          <span className="text-2xl text-brand-gray-400">&rsaquo;</span>
        </button>

        <button
          onClick={() => router.push("/signup?role=vendor")}
          className="flex items-center gap-3.5 rounded-[20px] border-[1.5px] border-brand-green-500 bg-[#f8fdf0] p-4 text-left transition-transform active:scale-[0.98]"
        >
          <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#f0fde4]">
            <BriefcaseIcon width={28} height={28} className="text-brand-green-600" />
          </span>
          <span className="flex-1">
            <span className="block text-base font-semibold text-black">List My Business</span>
            <span className="mt-1 block text-xs leading-relaxed text-brand-gray-600">
              Get discovered by customers looking for your service. Confirm your business,
              activate a plan and receive matched quote opportunities.
            </span>
          </span>
          <span className="text-2xl text-brand-gray-400">&rsaquo;</span>
        </button>

      </div>

      <div className="mt-6 rounded-xl border-l-[3px] border-brand-green-500 bg-brand-green-50 p-3.5">
        <p className="text-xs leading-loose text-brand-gray-600">
          Vendors on Quote Request receive on average{" "}
          <span className="font-semibold text-brand-green-600">12+ relevant quote requests</span>{" "}
          per month after verification
        </p>
      </div>

      <p className="mt-10 text-center text-sm text-brand-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-green-600">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
