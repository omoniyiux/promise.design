"use client";

import { use, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, BadgeCheck, Heart, MapPin, Star, Zap } from "lucide-react";
import { MOCK_VENDORS, getInitials, type VendorProfile } from "@/data/vendors";
import { useChatStore } from "@/store/useChatStore";
import { useConsumerStore } from "@/store/useConsumerStore";
import { useActiveBusiness } from "@/store/useVendorStore";
import { MY_VENDOR_ID } from "@/store/useConsumerRequestsStore";
import { cn } from "@/lib/utils";
import ChatAiIcon from "@/assets/icons/chat_ai_filled.svg";

/** Full vendor profile — mobile "Vendor Profile" screen. */
export default function ConsumerVendorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const biz = useActiveBusiness();

  // Catalog vendors have full profiles; your own business ("me") renders from
  // its live listing; anything else gets a minimal placeholder.
  const isMe = id === MY_VENDOR_ID;
  const vendor: VendorProfile = MOCK_VENDORS[id] ?? {
    id,
    name: isMe ? biz.businessName || "My business" : "Vendor",
    category: isMe && biz.categoryId ? biz.categoryId : "Services",
    rating: 5,
    reviewCount: 0,
    completedJobs: 0,
    responseTime: "N/A",
    location: isMe && biz.city ? `${biz.city}${biz.state ? `, ${biz.state}` : ""}` : "Nigeria",
    description:
      (isMe && biz.description) || "Service provider on Quote Request.",
    tags: isMe ? biz.tags : [],
    serviceAreas: isMe ? biz.serviceArea : [],
    website: (isMe && biz.website) || null,
    verified: isMe && biz.verificationStatus === "verified",
    memberSince: "2026",
    startingPrice: "₦—",
    workPhotos: isMe
      ? biz.workPhotos.map((uri, i) => ({ id: `wp${i}`, label: "Work photo", image: uri }))
      : [],
    reviews: [],
  };

  const savedVendorIds = useConsumerStore((s) => s.savedVendorIds);
  const toggleSavedVendor = useConsumerStore((s) => s.toggleSavedVendor);
  const saved = savedVendorIds.includes(vendor.id);

  const conversations = useChatStore((s) => s.conversations);
  const addConversation = useChatStore((s) => s.addConversation);

  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  const openChat = () => {
    const convId = `vendor_${vendor.id}`;
    if (!conversations.some((c) => c.id === convId)) {
      addConversation({
        id: convId,
        otherPersonId: vendor.id,
        otherPersonName: vendor.name,
        otherPersonInitials: getInitials(vendor.name),
        serviceName: vendor.category,
        lastMessage: "Start the conversation",
        lastMessageTime: "Just now",
        unreadCount: 0,
      });
    }
    router.push(`/consumer/messages/${convId}`);
  };

  const requestQuote = () =>
    router.push(`/consumer/request?service=${encodeURIComponent(vendor.category)}`);

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-6 pb-24">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">Vendor Profile</h1>
      </div>

      {/* Identity */}
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#ebebeb] bg-white px-6 py-8 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#86d845] text-3xl font-semibold text-white">
          {getInitials(vendor.name)}
        </span>
        {vendor.verified && (
          <span className="-mt-3 flex items-center gap-1 rounded-full bg-[#86d845] px-3 py-1 text-sm font-medium text-white">
            <BadgeCheck className="h-4 w-4" /> Verified
          </span>
        )}
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">
          {vendor.name}
        </h2>
        <span className="rounded-full bg-[#f3fbe9] px-3 py-1 text-sm font-medium text-[#5da919]">
          {vendor.category}
        </span>
        <p className="flex items-center gap-1.5 text-base text-[#6c727f]">
          <Star className="h-4 w-4 text-[#0a1429]" fill="#0a1429" strokeWidth={0} />
          {vendor.rating} ({vendor.reviewCount} reviews) · {vendor.completedJobs} jobs done
        </p>
        <p className="flex items-center gap-1 text-base text-[#6c727f]">
          <MapPin className="h-4 w-4" /> {vendor.location}
        </p>
        <p className="text-lg font-semibold text-[#0a1429]">
          Starting from {vendor.startingPrice}
        </p>
        <p className="flex items-center gap-1.5 text-base text-[#6c727f]">
          <Zap className="h-4 w-4 text-[#ef8c37]" fill="#ef8c37" /> Usually replies in{" "}
          {vendor.responseTime}
        </p>
        <div className="mt-3 flex w-full max-w-sm gap-3">
          <button
            onClick={openChat}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#86d845] text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.98]"
          >
            <ChatAiIcon className="h-5 w-5" /> Chat
          </button>
          <button
            onClick={() => toggleSavedVendor(vendor.id)}
            className={cn(
              "flex h-12 flex-1 items-center justify-center gap-2 rounded-full border text-base font-medium transition-all active:scale-[0.98]",
              saved
                ? "border-[#86d845] bg-[#f3fbe9] text-[#5da919]"
                : "border-[#ebebeb] bg-white text-[#0a1429] hover:bg-[#f6f7fa]"
            )}
          >
            <Heart className="h-4 w-4" fill={saved ? "#5da919" : "none"} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 divide-x divide-[#ebebeb] rounded-2xl bg-[#f6f7fa] py-5">
        {[
          { value: String(vendor.completedJobs), label: "Jobs Done" },
          { value: String(vendor.rating), label: "Rating" },
          { value: vendor.responseTime, label: "Response" },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 px-2 text-center">
            <span className="text-xl font-semibold text-[#0a1429]">{stat.value}</span>
            <span className="text-sm text-[#6c727f]">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Work photos */}
      <section>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Work Photos</h2>
        <div className="mt-3 flex gap-4 overflow-x-auto pb-1">
          {vendor.workPhotos.map((photo, i) => (
            <button
              key={photo.id}
              onClick={() => setPhotoIndex(i)}
              className="relative aspect-square w-44 shrink-0 overflow-hidden rounded-2xl bg-[#f6f7fa]"
            >
              <Image src={photo.image} alt={photo.label} fill sizes="176px" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6 text-left text-sm font-medium text-white">
                {photo.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* About */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">About</h2>
        <p className="mt-3 text-base leading-relaxed text-[#6c727f]">{vendor.description}</p>
      </div>

      {/* Services & tags */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Services &amp; Tags</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {vendor.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#f3fbe9] px-4 py-2 text-base font-medium text-[#5da919]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Service areas */}
      <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Service Areas</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {vendor.serviceAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-[#ebebeb] bg-white px-4 py-2 text-base font-medium text-[#6c727f]"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* Website */}
      {vendor.website && (
        <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
          <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Website</h2>
          <a
            href={vendor.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-base font-medium text-[#5da919] underline underline-offset-2 hover:opacity-80"
          >
            {vendor.website}
          </a>
        </div>
      )}

      {/* Reviews */}
      <section>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Reviews</h2>
        <div className="mt-2 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              className="h-6 w-6"
              fill={i <= Math.round(vendor.rating) ? "#f5a623" : "#e5e7eb"}
              strokeWidth={0}
            />
          ))}
        </div>
        <p className="mt-1.5 text-base text-[#6c727f]">
          {vendor.rating} out of 5 · {vendor.reviewCount} reviews
        </p>
        <div className="mt-4 flex flex-col gap-4">
          {vendor.reviews.map((review) => (
            <div key={review.id} className="rounded-2xl border border-[#ebebeb] bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-base font-semibold text-white">
                  {review.customerName[0]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-semibold text-[#0a1429]">
                    {review.customerName}
                  </p>
                  <span className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5"
                        fill={i <= review.rating ? "#f5a623" : "#e5e7eb"}
                        strokeWidth={0}
                      />
                    ))}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-full bg-[#f6f7fa] px-3 py-1 text-sm text-[#6c727f]">
                    {review.jobType}
                  </span>
                  <span className="text-sm text-[#a9aeb8]">{review.date}</span>
                </div>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#6c727f]">{review.comment}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-[#a9aeb8]">
          Member since {vendor.memberSince}
        </p>
      </section>

      {/* Request a Quote CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#ebebeb] bg-white/95 px-4 py-4 backdrop-blur md:left-[241px]">
        <div className="mx-auto max-w-[860px]">
          <button
            onClick={requestQuote}
            className="h-13 w-full rounded-2xl bg-[#ef8c37] px-6 py-3.5 text-base font-semibold text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            Request a Quote
          </button>
        </div>
      </div>

      {/* Photo lightbox */}
      {photoIndex !== null && vendor.workPhotos[photoIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1429]/80 p-6"
          onClick={() => setPhotoIndex(null)}
        >
          <div className="relative aspect-square w-full max-w-2xl overflow-hidden rounded-3xl">
            <Image
              src={vendor.workPhotos[photoIndex].image}
              alt={vendor.workPhotos[photoIndex].label}
              fill
              sizes="672px"
              className="object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10 text-lg font-medium text-white">
              {vendor.workPhotos[photoIndex].label}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
