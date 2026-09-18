export interface CategoryConfig {
  title: string;
  description: string;
  heroImage: string;
  descriptionColor?: string;
  options: { label: string }[];
}

export const CATEGORY_CONFIGS: Record<string, CategoryConfig> = {
  Agriculture: {
    title: "Agriculture",
    description:
      "Agriculture is the science or practice of farming, including cultivation of the soil for the growing of crops and rearing of animals to provide food, wool and other products.",
    heroImage: "/images/cat_agriculture.png",
    descriptionColor: "#858d9d",
    options: [
      { label: "Farm Setup & Consultation" },
      { label: "Crop Farming Support" },
      { label: "Poultry Farming" },
      { label: "Fish Farming (Aquaculture)" },
      { label: "Irrigation Installation" },
      { label: "Farm Produce Supply" },
      { label: "Livestock Feed Supply" },
      { label: "Greenhouse Setup" },
    ],
  },
  Caterer: {
    title: "Caterer",
    description:
      "Professional catering services for all occasions, providing delicious food and exceptional service for events, corporate functions, weddings and more.",
    heroImage: "/images/cat_caterer.png",
    descriptionColor: "#667085",
    options: [
      { label: "Wedding Catering" },
      { label: "Corporate Event Catering" },
      { label: "Birthday & Party Catering" },
      { label: "Small Chops & Finger Foods" },
      { label: "Buffet Service" },
      { label: "Private Chef" },
      { label: "Bulk Food Delivery" },
      { label: "Drinks & Cocktail Service" },
    ],
  },
  "Computer Repairer": {
    title: "Computer Repairer",
    description:
      "Expert computer repair and maintenance services for laptops, desktops and other devices. Fast, reliable and affordable solutions for all your tech issues.",
    heroImage: "/images/proj_computer_repairer.png",
    options: [
      { label: "Laptop Repair" },
      { label: "Desktop Repair" },
      { label: "Screen Replacement" },
      { label: "Data Recovery" },
      { label: "Virus Removal" },
      { label: "Hardware Upgrade" },
      { label: "Software Installation" },
      { label: "Network Setup" },
    ],
  },
  "Courier Services": {
    title: "Courier Services",
    description:
      "Reliable courier and delivery services across the country. We ensure your packages and documents are delivered safely, on time, every time.",
    heroImage: "/images/proj_courier.png",
    options: [
      { label: "Same Day Delivery" },
      { label: "Next Day Delivery" },
      { label: "Express Delivery" },
      { label: "International Shipping" },
      { label: "Document Delivery" },
      { label: "Package Delivery" },
      { label: "Bulk Shipment" },
      { label: "Refrigerated Delivery" },
    ],
  },
  "Event Planner": {
    title: "Event Planner",
    description:
      "Professional event planning services for weddings, corporate events, birthdays and more. Let us transform your vision into an unforgettable experience.",
    heroImage: "/images/proj_event_planner.png",
    options: [
      { label: "Wedding Planning" },
      { label: "Corporate Events" },
      { label: "Birthday Parties" },
      { label: "Conference & Summit" },
      { label: "Product Launch" },
      { label: "Anniversary Celebration" },
      { label: "Decoration Setup" },
      { label: "Entertainment Booking" },
    ],
  },
  "Fashion & Beauty": {
    title: "Fashion & Beauty",
    description:
      "Fashion and beauty services tailored to bring out your best look. From hair styling to fashion design, we cover all your style needs.",
    heroImage: "/images/proj_fashion.png",
    options: [
      { label: "Hair Styling" },
      { label: "Makeup Artist" },
      { label: "Fashion Design" },
      { label: "Tailoring & Alterations" },
      { label: "Braiding & Locs" },
      { label: "Nail Art" },
      { label: "Skincare" },
      { label: "Bridal Beauty" },
    ],
  },
  Plumbing: {
    title: "Plumbing",
    description:
      "Professional plumbing services for residential and commercial properties. From pipe repairs to full bathroom fittings, we handle it all.",
    heroImage: "/images/proj_plumbing.png",
    options: [
      { label: "Pipe Repair" },
      { label: "Drain Cleaning" },
      { label: "Water Heater Install" },
      { label: "Toilet Installation" },
      { label: "Leak Detection" },
      { label: "Bathroom Fitting" },
      { label: "Borehole Drilling" },
      { label: "Water Tank Installation" },
    ],
  },
  "Cooking Gas(LPG)": {
    title: "Cooking Gas (LPG)",
    description:
      "Reliable supply and delivery of LPG cooking gas in various cylinder sizes. Safe, convenient and affordable gas solutions for homes and businesses.",
    heroImage: "/images/proj_cooking_gas.png",
    options: [
      { label: "3kg Cylinder" },
      { label: "6kg Cylinder" },
      { label: "12.5kg Cylinder" },
      { label: "50kg Cylinder" },
      { label: "Gas Refill Only" },
      { label: "New Cylinder + Gas" },
      { label: "Gas Hose & Regulator" },
      { label: "Bulk LPG Supply" },
    ],
  },
  "Engine Oil and Lubricants": {
    title: "Engine Oil & Lubricants",
    description:
      "Quality engine oils and lubricants for all vehicle types. We supply genuine products that protect your engine and extend vehicle life.",
    heroImage: "/images/proj_engine_oil.png",
    options: [
      { label: "Engine Oil Change" },
      { label: "Lubricant Supply" },
      { label: "Oil Filter Replacement" },
      { label: "Transmission Oil" },
      { label: "Brake Fluid" },
      { label: "Coolant" },
      { label: "Gear Oil" },
      { label: "Bulk Supply" },
    ],
  },
  "Power Generator Vendors and Repairs": {
    title: "Power Generator",
    description:
      "Generator supply, installation, servicing and repair for all brands and capacities. Keep your power running with our expert generator services.",
    heroImage: "/images/proj_generator.png",
    options: [
      { label: "Generator Repair" },
      { label: "Generator Supply" },
      { label: "Service & Maintenance" },
      { label: "Inverter System" },
      { label: "Solar Backup Integration" },
      { label: "Automatic Transfer Switch" },
      { label: "Genuine Spare Parts" },
      { label: "Annual Service Contract" },
    ],
  },
  "Solar Energy": {
    title: "Solar Energy",
    description:
      "Sustainable solar energy solutions for homes and businesses. Reduce your electricity bills and enjoy uninterrupted power supply with clean energy.",
    heroImage: "/images/proj_solar.png",
    options: [
      { label: "Solar Panel Installation" },
      { label: "Solar Panel Supply" },
      { label: "Inverter Installation" },
      { label: "Battery Supply" },
      { label: "System Maintenance" },
      { label: "Consultation" },
      { label: "Hybrid Solar System" },
      { label: "Solar Water Heater" },
    ],
  },
  "Waste Management": {
    title: "Waste Management",
    description:
      "Comprehensive waste management and disposal services for households, businesses and industries. A cleaner environment for a better future.",
    heroImage: "/images/proj_waste.png",
    options: [
      { label: "Household Waste Pickup" },
      { label: "Commercial Waste" },
      { label: "Recycling Services" },
      { label: "Hazardous Waste" },
      { label: "Skip Hire" },
      { label: "Medical Waste" },
      { label: "Construction Debris" },
      { label: "Bulk Waste Removal" },
    ],
  },
};

export function getCategoryConfig(name: string): CategoryConfig {
  if (CATEGORY_CONFIGS[name]) return CATEGORY_CONFIGS[name];
  const key = Object.keys(CATEGORY_CONFIGS).find(
    (k) => k.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(k.toLowerCase())
  );
  if (key) return CATEGORY_CONFIGS[key]!;
  return {
    title: name,
    description: `Professional ${name.toLowerCase()} services tailored to your needs. Request a quote and connect with skilled providers near you.`,
    heroImage: "/images/proj_caterer.png",
    options: [
      { label: "Standard Service" },
      { label: "Premium Service" },
      { label: "Express Service" },
      { label: "Consultation Only" },
    ],
  };
}
