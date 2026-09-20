"use client";

import Image from "next/image";
import { Camera } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BackLink from "@/components/shared/BackLink";
import { useActiveBusiness, useVendorStore } from "@/store/useVendorStore";
import { pickImageFiles } from "@/lib/pickImage";

const MAX_PHOTOS = 10;

/** Portfolio — manage the work photos shown on the business listing. */
export default function PortfolioPage() {
  const biz = useActiveBusiness();
  const setWorkPhotos = useVendorStore((s) => s.setWorkPhotos);
  const photos = biz.workPhotos;

  const addPhotos = async () => {
    const uris = await pickImageFiles(true);
    if (uris.length > 0) setWorkPhotos([...photos, ...uris].slice(0, MAX_PHOTOS));
  };

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Portfolio" />
      <BackLink href="/dashboard/profile" />

      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#0a1429]">Work photos</h2>
            <p className="mt-1 text-sm text-[#6c727f]">
              Show your best work — listings with photos get 3x more views. {photos.length}/
              {MAX_PHOTOS} photos.
            </p>
          </div>
          {photos.length < MAX_PHOTOS && (
            <button
              onClick={addPhotos}
              className="flex h-11 items-center gap-2 rounded-xl bg-[#86d845] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <Camera className="h-4 w-4" /> Add photos
            </button>
          )}
        </div>

        {photos.length === 0 ? (
          <button
            onClick={addPhotos}
            className="mt-6 flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-[#86d845] bg-[#f9fdf4] px-6 py-16 text-center transition-colors hover:bg-[#f3fbe9]"
          >
            <Camera className="h-8 w-8 text-[#5da919]" />
            <p className="text-sm font-semibold text-[#0a1429]">Add your first work photos</p>
            <p className="max-w-sm text-sm text-[#6c727f]">
              Photos of past jobs build trust and help customers pick you over competitors.
            </p>
          </button>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {photos.map((uri, idx) => (
              <div key={idx} className="group relative aspect-square overflow-hidden rounded-2xl border border-[#ebebeb]">
                <Image
                  src={uri}
                  alt={`Work photo ${idx + 1}`}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <button
                  onClick={() => setWorkPhotos(photos.filter((_, i) => i !== idx))}
                  aria-label="Remove photo"
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#0a1429]/60 text-sm font-bold text-white opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
