export interface WorkPhoto {
  id: string;
  label: string;
  image: string;
}

export interface VendorProfile {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  responseTime: string;
  location: string;
  description: string;
  tags: string[];
  serviceAreas: string[];
  website: string | null;
  verified: boolean;
  memberSince: string;
  startingPrice: string;
  workPhotos: WorkPhoto[];
  reviews: { id: string; customerName: string; rating: number; comment: string; date: string; jobType: string }[];
}

export const MOCK_VENDORS: Record<string, VendorProfile> = {
  v1: {
    id: "v1",
    name: "Chukwuemeka's Catering",
    category: "Catering",
    rating: 4.8,
    reviewCount: 47,
    completedJobs: 52,
    responseTime: "< 2 hours",
    location: "Lekki, Lagos",
    verified: true,
    description:
      "Professional catering service with over 8 years experience. Specialising in Nigerian cuisine for weddings, corporate events and private parties. Team of 12 trained staff.",
    tags: ["Weddings", "Corporate", "Nigerian Cuisine", "Live Cooking", "Buffet"],
    serviceAreas: ["Lagos Island", "Lekki", "Victoria Island", "Ikoyi", "Ajah"],
    website: "https://chukscatering.com",
    memberSince: "2022",
    startingPrice: "₦80,000",
    workPhotos: [
      { id: "p1", label: "Wedding catering", image: "/images/proj_caterer.png" },
      { id: "p2", label: "Event setup", image: "/images/cat_caterer.png" },
      { id: "p3", label: "Private party", image: "/images/proj_event_planner.png" },
      { id: "p4", label: "Corporate dinner", image: "/images/proj_caterer.png" },
      { id: "p5", label: "Buffet service", image: "/images/cat_caterer.png" },
    ],
    reviews: [
      {
        id: "r1",
        customerName: "Adaeze O.",
        rating: 5,
        comment: "Absolutely amazing! The food was delicious and the team was professional throughout.",
        date: "Dec 2024",
        jobType: "Wedding",
      },
      {
        id: "r2",
        customerName: "Tunde B.",
        rating: 5,
        comment: "Great service for our company dinner. Everyone loved the food.",
        date: "Nov 2024",
        jobType: "Corporate Event",
      },
      {
        id: "r3",
        customerName: "Chioma A.",
        rating: 4,
        comment: "Good food, slightly late setup but overall excellent.",
        date: "Oct 2024",
        jobType: "Birthday Party",
      },
    ],
  },
  v2: {
    id: "v2",
    name: "LagosPlumb Pro",
    category: "Plumbing",
    rating: 4.5,
    reviewCount: 31,
    completedJobs: 38,
    responseTime: "< 4 hours",
    location: "Ikeja, Lagos",
    verified: true,
    description:
      "Licensed plumber with 10+ years in residential and commercial plumbing. Quick response, fair pricing, all materials supplied.",
    tags: ["Pipe Repair", "Water Heater", "Bathroom Fitting", "Emergency"],
    serviceAreas: ["Ikeja", "Agege", "Oshodi", "Maryland", "Ketu"],
    website: null,
    memberSince: "2023",
    startingPrice: "₦15,000",
    workPhotos: [
      { id: "p1", label: "Pipe repair", image: "/images/proj_plumbing.png" },
      { id: "p2", label: "Tools & equipment", image: "/images/tool_hammer.png" },
      { id: "p3", label: "Precision work", image: "/images/tool_screwdriver.png" },
      { id: "p4", label: "On-site safety", image: "/images/tool_hardhat.png" },
    ],
    reviews: [
      {
        id: "r4",
        customerName: "Emeka D.",
        rating: 5,
        comment: "Fixed my burst pipe within 2 hours. Fair price.",
        date: "Jan 2025",
        jobType: "Emergency Repair",
      },
    ],
  },
};

export function getVendorProfile(vendorId: string): VendorProfile {
  return MOCK_VENDORS[vendorId] ?? MOCK_VENDORS.v1!;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
