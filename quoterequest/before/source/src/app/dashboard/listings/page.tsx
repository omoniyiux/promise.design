"use client";

import Link from "next/link";
import Image from "next/image";
import { Camera, MapPin, Pencil, Star } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { useActiveBusiness } from "@/store/useVendorStore";

function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-[#5da919]">{title}</h2>
        {action}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function DashboardListingsPage() {
  const biz = useActiveBusiness();

  const sections = [
    Boolean(biz.businessName),
    Boolean(biz.description),
    biz.tags.length > 0,
    biz.workPhotos.length > 0,
    biz.serviceArea.length > 0,
    Boolean(biz.website) || biz.noWebsite,
  ];
  const completeCount = sections.filter(Boolean).length;
  const verified = biz.verificationStatus === "verified";

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Business" />

      <div className="flex items-center justify-between">
        <p className="text-sm text-[#6c727f]">
          This is a preview of your business profile — what customers see when they find you.
        </p>
        <Link
          href="/dashboard/listings/edit"
          className="flex h-11 items-center gap-2 rounded-xl bg-[#86d845] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <Pencil className="h-4 w-4" />
          {completeCount > 0 ? "Edit business" : "Set up business"}
        </Link>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(320px,400px)_1fr]">
        {/* Identity card */}
        <div className="flex flex-col items-center rounded-2xl border border-[#ebebeb] bg-white p-8 text-center">
          {biz.profilePhotoUri ? (
            <Image
              src={biz.profilePhotoUri}
              alt=""
              width={112}
              height={112}
              unoptimized
              className="h-28 w-28 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-28 w-28 items-center justify-center rounded-full bg-[#86d845] text-4xl text-white">
              {biz.businessName ? biz.businessName[0]?.toUpperCase() : "?"}
            </span>
          )}
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
            {biz.businessName || "Your Business Name"}
          </h2>
          <span
            className={
              verified
                ? "mt-2 rounded-full border border-[#86d845] bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]"
                : "mt-2 rounded-full border border-[#fecaca] bg-[#fef2f2] px-3 py-1 text-sm font-medium text-[#e40000]"
            }
          >
            {verified ? "✓ Confirmed" : "Not confirmed"}
          </span>
          <span className="mt-3 flex items-center gap-1 text-sm text-[#6c727f]">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-4 w-4 fill-[#6c727f] text-[#6c727f]" />
            ))}
            New business
          </span>
          {biz.categoryId && (
            <span className="mt-4 rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
              {biz.categoryId}
            </span>
          )}

          <div className="mt-6 w-full rounded-xl bg-[#fdfdfd] p-4 text-left ring-1 ring-[#f4f4f4]">
            <p className="text-sm leading-relaxed text-[#6c727f]">
              Complete all sections to improve discoverability.
            </p>
            <p className="mt-2 text-sm font-semibold text-[#5da919]">
              {completeCount} of 6 sections complete
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f4f4f4]">
              <div
                className="h-full rounded-full bg-[#86d845] transition-all"
                style={{ width: `${(completeCount / 6) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content sections */}
        <div className="flex flex-col gap-5">
          <SectionCard title="About">
            {biz.description ? (
              <p className="text-sm leading-relaxed text-[#0a1429]">{biz.description}</p>
            ) : (
              <p className="text-sm italic text-[#a9aeb8]">
                Add a description to tell customers about your services.
              </p>
            )}
          </SectionCard>

          <SectionCard title="Tags">
            {biz.tags.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {biz.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#f4f4f4] px-3 py-1.5 text-sm font-medium text-[#0a1429]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-[#a9aeb8]">No tags added yet</p>
            )}
          </SectionCard>

          <SectionCard
            title="Work Photos"
            action={
              <Link href="/dashboard/listings/edit" className="text-sm font-medium text-[#5da919]">
                + Add photos
              </Link>
            }
          >
            {biz.workPhotos.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {biz.workPhotos.map((uri, i) => (
                  <Image
                    key={i}
                    src={uri}
                    alt=""
                    width={96}
                    height={96}
                    unoptimized
                    className="h-24 w-24 rounded-xl border border-[#ebebeb] object-cover"
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-[#ebebeb] px-6 py-10 text-center">
                <Camera className="h-8 w-8 text-[#d3d2d3]" />
                <p className="max-w-sm text-sm leading-relaxed text-[#6c727f]">
                  No work photos yet. Adding photos significantly increases your chances of winning
                  quotes.
                </p>
                <Link
                  href="/dashboard/listings/edit"
                  className="rounded-full border border-[#86d845] px-5 py-2 text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
                >
                  Upload work photos
                </Link>
              </div>
            )}
          </SectionCard>

          <SectionCard title="Service Area">
            {biz.serviceArea.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {biz.serviceArea.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-[#f4f4f4] px-3 py-1.5 text-sm font-medium text-[#0a1429]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-[#a9aeb8]">No service area selected</p>
            )}
            <p className="mt-3 flex items-center gap-1.5 text-sm text-[#6c727f]">
              <MapPin className="h-4 w-4" />
              {biz.state
                ? [biz.city, biz.lga, biz.state].filter(Boolean).join(", ")
                : "Location not set"}
            </p>
          </SectionCard>

          <SectionCard title="Website">
            {biz.website ? (
              <a
                href={biz.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#5da919] hover:underline"
              >
                {biz.website}
              </a>
            ) : (
              <p className="text-sm italic text-[#a9aeb8]">
                {biz.noWebsite ? "No website" : "Not provided"}
              </p>
            )}
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
