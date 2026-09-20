"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCategoryConfig } from "@/data/categories";

/**
 * Category detail — pick the specific service to request (mobile "Agriculture"
 * screen, soft green blob backdrop included). Rendered both publicly at
 * /category/[name] and inside the consumer dashboard.
 */
export default function CategoryDetail({
  name,
  requestPath = "/request",
}: {
  name: string;
  /** Base path of the request wizard the option chips link to. */
  requestPath?: string;
}) {
  const router = useRouter();
  const config = getCategoryConfig(decodeURIComponent(name));

  return (
    <div className="relative mx-auto flex w-full max-w-[860px] flex-col gap-6">
      {/* Soft green blob from the mobile design */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(134,216,69,0.35) 0%, rgba(134,216,69,0) 70%)",
        }}
      />

      <button
        onClick={() => router.back()}
        className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
        aria-label="Back"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <div className="relative">
        <h1 className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">{config.title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#6c727f]">
          {config.description}
        </p>
      </div>

      <div className="relative aspect-[16/7] w-full overflow-hidden rounded-2xl bg-[#f6f7fa]">
        <Image
          src={config.heroImage}
          alt={config.title}
          fill
          sizes="(max-width: 860px) 100vw, 860px"
          className="object-cover"
        />
      </div>

      <section className="relative">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Select Option</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {config.options.map((option) => (
            <button
              key={option.label}
              onClick={() =>
                router.push(`${requestPath}?service=${encodeURIComponent(option.label)}`)
              }
              className="rounded-xl bg-[#f6f7fa] px-5 py-3.5 text-base font-medium text-[#0a1429] transition-all hover:bg-[#f3fbe9] hover:text-[#5da919] active:scale-[0.98]"
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
