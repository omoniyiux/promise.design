import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  { name: "Caterer", image: "/images/cat_caterer.png" },
  { name: "Event Planner", image: "/images/proj_event_planner.png" },
  { name: "Fashion & Beauty", image: "/images/proj_fashion.png" },
  { name: "Plumbing", image: "/images/proj_plumbing.png" },
  { name: "Solar Energy", image: "/images/proj_solar.png" },
  { name: "Power Generator Vendors and Repairs", label: "Power Generator", image: "/images/proj_generator.png" },
  { name: "Computer Repairer", image: "/images/proj_computer_repairer.png" },
  { name: "Courier Services", image: "/images/proj_courier.png" },
  { name: "Agriculture", image: "/images/cat_agriculture.png" },
  { name: "Cooking Gas(LPG)", label: "Cooking Gas (LPG)", image: "/images/proj_cooking_gas.png" },
  { name: "Engine Oil and Lubricants", label: "Engine Oil & Lubricants", image: "/images/proj_engine_oil.png" },
  { name: "Waste Management", image: "/images/proj_waste.png" },
];

export default function CategoryGrid() {
  return (
    <section id="categories" className="mx-auto w-full max-w-[1320px] px-4 pb-14 pt-6 sm:px-6 lg:px-8 lg:pb-20 lg:pt-8">
      <h2 className="max-w-xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
        Whatever You Need, There&apos;s a Verified Vendor for It
      </h2>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            href={`/category/${encodeURIComponent(cat.name)}`}
            className="group relative aspect-[4/5] overflow-hidden rounded-xl sm:aspect-[4/3]"
          >
            <Image
              src={cat.image}
              alt={cat.label ?? cat.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white sm:bottom-5 sm:left-5 sm:text-base">
              {cat.label ?? cat.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
