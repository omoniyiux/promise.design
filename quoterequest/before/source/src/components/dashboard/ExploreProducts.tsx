"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  Car,
  GraduationCap,
  Megaphone,
  Newspaper,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Product {
  key: string;
  title: string;
  description: string;
  cta: string;
  /** Only set for products with a real destination inside this app. */
  href?: string;
  tint: string;
  tintText: string;
  icon: ReactNode;
}

const PRODUCTS: Product[] = [
  {
    key: "club-connect",
    title: "Club Connect",
    description:
      "Join an exclusive community of business owners. Access BizMix events, training, featured listings, and premium leads.",
    cta: "Join Club Connect",
    tint: "bg-[#f3fbe9]",
    tintText: "text-[#5da919]",
    icon: <Users className="h-6 w-6" strokeWidth={1.75} />,
  },
  {
    key: "quote-request",
    title: "Quote Request",
    description:
      "Get the best deals from trusted vendors in just a few clicks. Post what you need and receive competitive quotes.",
    cta: "View matched requests",
    href: "/dashboard/rfqs",
    tint: "bg-[#f6f7fa]",
    tintText: "",
    icon: <Image src="/images/qr-logo.png" alt="" width={22} height={29} />,
  },
  {
    key: "feature-business",
    title: "Feature Your Business",
    description:
      "Get your business listed on Connect Nigeria and be easily accessible to anyone searching online.",
    cta: "Feature Your Business",
    href: "/dashboard/listings",
    tint: "bg-[#fdf3e9]",
    tintText: "text-[#ef8c37]",
    icon: <Building2 className="h-6 w-6" strokeWidth={1.75} />,
  },
  {
    key: "list-cars",
    title: "List Your Cars",
    description:
      "Sell or rent out your cars on Connect Nigeria's auto marketplace. Reach thousands of potential buyers.",
    cta: "List a Car",
    tint: "bg-[#eef2ff]",
    tintText: "text-[#6366f1]",
    icon: <Car className="h-6 w-6" strokeWidth={1.75} />,
  },
  {
    key: "events",
    title: "Events",
    description:
      "Promote your events to a broad audience. List conferences, workshops, and networking events on Connect Nigeria.",
    cta: "Create Events",
    tint: "bg-[#f3e9fd]",
    tintText: "text-[#8b5cf6]",
    icon: <Calendar className="h-6 w-6" strokeWidth={1.75} />,
  },
  {
    key: "advertise",
    title: "Advertise with Us",
    description:
      "Promote your products and services at discounted rates, reaching over 1.2 million monthly visitors.",
    cta: "Place an Ad",
    tint: "bg-[#fdf3e9]",
    tintText: "text-[#ef8c37]",
    icon: <Megaphone className="h-6 w-6" strokeWidth={1.75} />,
  },
  {
    key: "training",
    title: "Training",
    description:
      "Access free and discounted training and mentorship opportunities from our certified partners.",
    cta: "Register for a Course",
    tint: "bg-[#f3fbe9]",
    tintText: "text-[#5da919]",
    icon: <GraduationCap className="h-6 w-6" strokeWidth={1.75} />,
  },
  {
    key: "articles",
    title: "Monday Articles",
    description:
      "Publish articles to establish your brand as an industry authority, with access to a broad business audience.",
    cta: "Write an Article",
    tint: "bg-[#eef2ff]",
    tintText: "text-[#6366f1]",
    icon: <Newspaper className="h-6 w-6" strokeWidth={1.75} />,
  },
];

/**
 * Cross-sell footer mirroring the legacy ConnectNigeria dashboard's "Explore
 * More Products" grid, restyled for the current design system. Only cards
 * with a real destination in this app (Quote Request, Feature Your Business)
 * are wired up; the rest render as visually-complete but inert cards until
 * their destinations exist — same pattern as the sidebar's placeholder items.
 */
export default function ExploreProducts() {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
          Explore More Products From Connect Nigeria
        </h2>
        <p className="mt-1 text-sm text-[#6c727f]">
          Grow your business with our suite of tools and services
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p) => {
          const cardClass =
            "group flex flex-col rounded-2xl border border-[#ebebeb] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c8ec9d] hover:shadow-[0_12px_28px_rgba(10,20,41,0.07)]";

          const body = (
            <>
              <span
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105",
                  p.tint,
                  p.tintText
                )}
              >
                {p.icon}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#0a1429]">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6c727f]">
                {p.description}
              </p>
              <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-[#5da919]">
                {p.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </>
          );

          return p.href ? (
            <Link key={p.key} href={p.href} className={cardClass}>
              {body}
            </Link>
          ) : (
            <button key={p.key} type="button" className={cardClass}>
              {body}
            </button>
          );
        })}
      </div>

      {/* Campaign banner */}
      <div className="relative w-full overflow-hidden rounded-2xl">
        <Image
          src="/images/banner-get-found.png"
          alt="Customers are looking for you now. Get found on quoterequest.com"
          width={1296}
          height={365}
          className="h-auto w-full object-cover"
        />
      </div>
    </section>
  );
}
