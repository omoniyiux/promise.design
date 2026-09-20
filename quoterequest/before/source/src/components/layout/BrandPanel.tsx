"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const PANEL_WORKERS = [
  "/images/worker_1.png",
  "/images/worker_3.png",
  "/images/worker_5.png",
  "/images/worker_7.png",
];

/** Light branded half-screen panel shown beside auth/onboarding forms on lg+. */
export default function BrandPanel() {
  return (
    <aside className="relative hidden w-1/2 flex-col justify-center gap-16 overflow-hidden bg-[#f4f6f4] p-12 lg:flex xl:p-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-green-500/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand-orange-500/15 blur-3xl"
      />

      <Link href="/" className="relative flex w-fit items-center">
        <Image
          src="/images/logo-full.png"
          alt="Quote Request"
          width={182}
          height={96}
          priority
          className="h-12 w-auto"
        />
      </Link>

      <div className="relative">
        <h2 className="max-w-md text-3xl font-bold leading-tight text-brand-dark-blue xl:text-4xl">
          One request.
          <br />
          Competing quotes from verified vendors.
        </h2>
        <p className="mt-4 max-w-sm text-[#6c727f]">
          Post what you need and let trusted Nigerian professionals come to you
          with their best offers.
        </p>

        <div className="mt-10 flex gap-4">
          {PANEL_WORKERS.map((src, i) => {
            // Alternating cards sit 12px lower; keep that offset inside the
            // keyframes since framer-motion owns the transform.
            const rest = i % 2 === 1 ? 12 : 0;
            return (
            <motion.div
              key={src}
              animate={{ y: [rest, rest - 8, rest] }}
              transition={{
                duration: 5 + i * 0.7,
                delay: i * 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.06 }}
              className="w-24 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-dark-blue/5 transition-shadow hover:shadow-lg hover:shadow-brand-green-500/20 xl:w-28"
            >
              <Image
                src={src}
                alt=""
                width={200}
                height={250}
                className="aspect-[4/5] w-full object-cover"
              />
            </motion.div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
