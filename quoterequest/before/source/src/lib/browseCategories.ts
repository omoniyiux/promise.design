import { Briefcase, Calendar, Car, Home, Tag, type LucideIcon } from "lucide-react";

export interface BrowseCategory {
  slug: string;
  label: string;
  icon: LucideIcon;
  heading: string;
  description: string;
}

/**
 * Single source of truth for the "Listings" marketplace nav group — consumed
 * by both the sidebar subs and the shared /dashboard/browse/[category] route.
 * Empty-state only for now; no listing data/CRUD behind these yet.
 */
export const BROWSE_CATEGORIES: BrowseCategory[] = [
  {
    slug: "real-estate",
    label: "Real Estate",
    icon: Home,
    heading: "No Real Estate listings yet",
    description: "Browse property listings and opportunities.",
  },
  {
    slug: "cars",
    label: "Cars",
    icon: Car,
    heading: "No Cars listings yet",
    description: "Explore vehicle listings and deals.",
  },
  {
    slug: "deals",
    label: "Deals",
    icon: Tag,
    heading: "No Deals listings yet",
    description: "Discover discounts and promotions nearby.",
  },
  {
    slug: "events",
    label: "Events",
    icon: Calendar,
    heading: "No Events listings yet",
    description: "Find and promote local events.",
  },
  {
    slug: "jobs",
    label: "Job Listings",
    icon: Briefcase,
    heading: "No Job Listings yet",
    description: "Browse job opportunities and openings.",
  },
];

export function getBrowseCategory(slug: string): BrowseCategory | undefined {
  return BROWSE_CATEGORIES.find((c) => c.slug === slug);
}
