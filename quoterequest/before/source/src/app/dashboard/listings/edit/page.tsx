"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  CreditCard,
  Eye,
  LayoutGrid,
  MapPin,
  Pencil,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import BusinessSwitcher from "@/components/dashboard/BusinessSwitcher";
import CoverageZoneModal, { NG_STATES } from "@/components/dashboard/CoverageZoneModal";
import {
  useVendorStore,
  useActiveBusiness,
  getActiveBusiness,
  defaultWorkHours,
  TOTAL_LISTING_STEPS,
  type CoverageZone,
  type WorkHoursDay,
} from "@/store/useVendorStore";
import { pickImageFiles } from "@/lib/pickImage";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Agriculture", "Catering", "Construction", "Courier", "Education",
  "Electronics", "Event Planning", "Fashion & Beauty", "Financial Services",
  "Healthcare", "Plumbing", "Power & Energy", "Solar Energy",
  "Waste Management", "Other",
];

const SUBCATEGORIES: Record<string, string[]> = {
  Agriculture: ["Crop farming", "Livestock", "Poultry", "Fishery", "Agro-processing", "Equipment rental"],
  Catering: ["Wedding catering", "Corporate catering", "Private chef", "Outside catering", "Small chops", "Bakery & pastries"],
  Construction: ["Building construction", "Renovation", "Interior finishing", "Roofing", "Tiling", "Painting", "Welding & fabrication"],
  Courier: ["Same-day delivery", "Interstate delivery", "Dispatch rider", "Logistics & haulage", "Errand services"],
  Education: ["Tutoring", "Test prep", "Skills training", "Online courses", "School consulting"],
  Electronics: ["Phone repair", "Computer repair", "Home appliance repair", "Electronics sales", "Installation services"],
  "Event Planning": ["Wedding planning", "Corporate events", "Birthday parties", "Decoration & rentals", "MC & entertainment"],
  "Fashion & Beauty": ["Tailoring", "Makeup artistry", "Hair styling", "Fashion design", "Nail care", "Spa & wellness"],
  "Financial Services": ["Accounting", "Tax consulting", "Insurance", "Loans & credit", "Investment advisory"],
  Healthcare: ["General practice", "Dental care", "Home nursing", "Physiotherapy", "Pharmacy", "Diagnostics"],
  Plumbing: ["Pipe installation", "Leak repair", "Drainage", "Borehole services", "Water heater installation"],
  "Power & Energy": ["Generator repair", "Electrical wiring", "Inverter installation", "Power backup systems"],
  "Solar Energy": ["Solar panel installation", "Solar maintenance", "Solar water heating", "Off-grid systems"],
  "Waste Management": ["Waste collection", "Recycling", "Septic services", "Environmental cleanup"],
};

const ZONE_TYPE_LABEL: Record<CoverageZone["type"], string> = {
  neighborhood: "Neighborhood",
  statewide: "Statewide",
  regional: "Regional",
  nationwide: "Nationwide",
};

const STEP_TITLES = [
  "Tell us about your business",
  "What do you do?",
  "How customers can reach you",
  "Work hours",
  "Where are you located?",
  "Coverage",
];

const DAY_LABEL: Record<WorkHoursDay["day"], string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

const inputClass =
  "h-12 w-full rounded-xl border border-[#ebebeb] bg-white px-4 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]";

// Keyed by business id so switching businesses re-seeds the draft state.
// A business is created up front (if none is active yet) so the id — and
// therefore the key — stays stable while the wizard is filled in; creating
// it lazily on first save would remount the wizard mid-flow and drop progress.
export default function ListingEditPage() {
  const activeBusinessId = useVendorStore((s) => s.activeBusinessId);
  const addBusiness = useVendorStore((s) => s.addBusiness);

  useEffect(() => {
    if (!activeBusinessId) addBusiness();
  }, [activeBusinessId, addBusiness]);

  if (!activeBusinessId) return null;
  return <ListingWizard key={activeBusinessId} />;
}

function ListingWizard() {
  const router = useRouter();
  const biz = useActiveBusiness();
  const store = useVendorStore();

  const [step, setStep] = useState(1);
  const [saved, setSaved] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [zoneModalOpen, setZoneModalOpen] = useState(false);

  // Local draft state, seeded from the active business.
  const [photoUri, setPhotoUri] = useState<string | null>(biz.profilePhotoUri);
  const [workPhotos, setWorkPhotos] = useState<string[]>(biz.workPhotos);
  const [businessName, setBusinessName] = useState(biz.businessName);
  const [description, setDescription] = useState(biz.description);
  const [category, setCategory] = useState(biz.categoryId);
  const [subcategories, setSubcategories] = useState<string[]>(biz.subcategories ?? []);
  const [services, setServices] = useState<string[]>(biz.services ?? []);
  const [servicesInput, setServicesInput] = useState("");
  const [tags, setTags] = useState<string[]>(biz.tags);
  const [tagInput, setTagInput] = useState("");
  const [website, setWebsite] = useState(biz.website);
  const [noWebsite, setNoWebsite] = useState(biz.noWebsite);
  const [contactEmail, setContactEmail] = useState(biz.contactEmail);
  const [contactPhone, setContactPhone] = useState(biz.contactPhone);
  const [workHours, setWorkHours] = useState<WorkHoursDay[]>(biz.workHours ?? defaultWorkHours());
  const [state, setState] = useState(biz.state);
  const [city, setCity] = useState(biz.city);
  const [street, setStreet] = useState(biz.street ?? "");
  const [zones, setZones] = useState<CoverageZone[]>(biz.coverageZones ?? []);
  const hasNationwide = zones.some((z) => z.type === "nationwide");

  // Make sure a business exists before writing listing fields into the store.
  const ensureBusinessId = () => {
    if (getActiveBusiness()) return undefined;
    return store.addBusiness(businessName);
  };

  const canContinue =
    step === 1
      ? businessName.trim().length > 0
      : step === 2
      ? category.length > 0
      : step === 3
      ? noWebsite || website.trim().length > 0
      : step === 4
      ? true
      : step === 5
      ? state.length > 0 && street.trim().length > 0
      : zones.length > 0;

  const saveStep = () => {
    const id = ensureBusinessId();
    if (step === 1) {
      store.setBasicInfo({ businessName, description }, id);
      store.setProfilePhoto(photoUri, id);
      store.setWorkPhotos(workPhotos, id);
    } else if (step === 2) {
      store.setCategoryAndTags({ categoryId: category, subcategories, services, tags }, id);
    } else if (step === 3) {
      store.setWebsite({ website, noWebsite }, id);
      store.setContactInfo({ contactEmail, contactPhone }, id);
    } else if (step === 4) {
      store.setWorkHours(workHours, id);
    } else if (step === 5) {
      store.setLocation({ state, city, street }, id);
    } else {
      store.setCoverageZones(zones, id);
      store.setListingComplete(true, id);
    }
    store.markStepComplete(step, id);
    if (step < TOTAL_LISTING_STEPS) setStep(step + 1);
    else setSaved(true);
  };

  const toggleSubcategory = (sub: string) => {
    setSubcategories((prev) => (prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]));
  };

  const addService = (value: string) => {
    const trimmed = value.trim();
    if (trimmed.length > 0 && services.length < 10 && !services.includes(trimmed)) {
      setServices([...services, trimmed]);
    }
    setServicesInput("");
  };

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed.length > 0 && tags.length < 10 && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
    }
    setTagInput("");
  };

  if (saved) {
    const hasPlan = Boolean(biz.planId);
    return (
      <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
        <DashboardHeader title="Business" />
        <div className="mx-auto w-full max-w-xl rounded-2xl border border-[#86d845] bg-white p-8">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#86d845]">
              <Check className="h-5 w-5 text-white" strokeWidth={3} />
            </span>
            <h1 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
              Congratulations! Your business is saved
            </h1>
          </div>
          <p className="mt-2 text-sm text-[#6c727f]">Here&apos;s what happens now:</p>

          <div className="mt-5 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#6c727f]" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#0a1429]">Verify your business</p>
                <p className="mt-0.5 text-sm leading-relaxed text-[#6c727f]">
                  Upload your business documents so this business can stay eligible for Quote
                  Request matches after the grace period.
                </p>
                <button
                  onClick={() => router.push("/dashboard/verify")}
                  className="mt-3 h-11 rounded-xl bg-[#86d845] px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  Verify business
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <LayoutGrid className="mt-0.5 h-5 w-5 shrink-0 text-[#6c727f]" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#0a1429]">Your business is under review</p>
                <p className="mt-0.5 text-sm leading-relaxed text-[#6c727f]">
                  You have a 14-day grace period for this business to receive quotes. After that,
                  you will not receive quotes unless you have uploaded your business docs and your
                  business has been confirmed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#6c727f]" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#0a1429]">
                  {hasPlan ? `You're on the ${biz.planName} plan` : "Choose a plan to go live"}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-[#6c727f]">
                  {hasPlan
                    ? "Your plan is active and ready! Quote Request matches have been enabled for your profile so you can start receiving client requests. Welcome aboard!"
                    : "A subscription plan activates your Quote Request access. Without a plan, your business is saved but not yet receiving requests."}
                </p>
                {!hasPlan && (
                  <button
                    onClick={() => router.push("/dashboard/plans")}
                    className="mt-3 h-11 rounded-xl border border-[#86d845] px-5 text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
                  >
                    Choose a plan →
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#86d845] text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Go to Dashboard <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => router.push("/dashboard/listings")}
              className="h-12 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
            >
              Preview my profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <DashboardHeader title="Business" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => (step > 1 ? setStep(step - 1) : router.push("/dashboard/listings"))}
            className="flex items-center gap-2 text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
          >
            <ArrowLeft className="h-4 w-4" />
            {step > 1 ? "Previous step" : "Back to business"}
          </button>
          <button
            onClick={() => setSwitcherOpen(true)}
            className="flex max-w-[220px] items-center gap-1 rounded-full border border-[#86d845] bg-[#f9fdf4] px-4 py-1.5 text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
          >
            <span className="truncate">Editing: {biz.businessName || "New business"}</span>
            <ChevronDown className="h-4 w-4 shrink-0" />
          </button>
        </div>
        <span className="text-sm font-medium text-[#6c727f]">
          Step {step} of {TOTAL_LISTING_STEPS} {canContinue && <span className="text-[#5da919]">✓</span>}
        </span>
      </div>

      <BusinessSwitcher open={switcherOpen} onClose={() => setSwitcherOpen(false)} />

      {/* Progress bar */}
      <div className="h-1.5 overflow-hidden rounded-full bg-[#f4f4f4]">
        <div
          className="h-full rounded-full bg-[#86d845] transition-all"
          style={{ width: `${(step / TOTAL_LISTING_STEPS) * 100}%` }}
        />
      </div>

      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-[#ebebeb] bg-white p-8">
        <h1 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
          {STEP_TITLES[step - 1]}
        </h1>

        {/* Step 1: basics + photos */}
        {step === 1 && (
          <div className="mt-6 flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={async () => {
                  const uris = await pickImageFiles(false);
                  if (uris.length > 0) setPhotoUri(uris[0]!);
                }}
                className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-[#86d845] bg-[#f3fbe9]"
              >
                {photoUri ? (
                  <Image src={photoUri} alt="" width={128} height={128} unoptimized className="h-full w-full object-cover" />
                ) : (
                  <span className="flex flex-col items-center gap-1">
                    <Camera className="h-7 w-7 text-[#5da919]" />
                    <span className="text-xs font-medium text-[#5da919]">Add photo</span>
                  </span>
                )}
              </button>
              <p className="text-xs text-[#6c727f]">Businesses with a photo get 3x more quote requests</p>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">
                Business name <span className="text-[#e40000]">*</span>
              </label>
              <input
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Enter your business name"
                className={cn(inputClass, businessName.trim() && "border-[#86d845] bg-[#f9fdf4]")}
              />
              <p className="text-xs text-[#6c727f]">
                Your business name appears in search results and customer notifications
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your services, specialties and experience..."
                rows={4}
                className={cn(
                  "w-full resize-none rounded-xl border border-[#ebebeb] px-4 py-3 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]",
                  description.trim() && "border-[#86d845] bg-[#f9fdf4]"
                )}
              />
              <p className="text-xs text-[#6c727f]">
                A detailed description is the top factor customers use when deciding who to request a
                quote from
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Work photos</label>
              <p className="text-xs text-[#6c727f]">
                Show your best work — listings with photos get 3x more views
              </p>
              <div className="mt-1 flex flex-wrap gap-3">
                {workPhotos.map((uri, idx) => (
                  <div key={idx} className="relative h-24 w-24 shrink-0">
                    <Image
                      src={uri}
                      alt=""
                      width={96}
                      height={96}
                      unoptimized
                      className="h-24 w-24 rounded-xl border border-[#ebebeb] object-cover"
                    />
                    <button
                      onClick={() => setWorkPhotos(workPhotos.filter((u) => u !== uri))}
                      className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#e40000] text-xs font-bold text-white"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {workPhotos.length < 10 && (
                  <button
                    onClick={async () => {
                      const uris = await pickImageFiles(true);
                      if (uris.length > 0) setWorkPhotos([...workPhotos, ...uris].slice(0, 10));
                    }}
                    className="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#86d845] bg-[#f3fbe9]"
                  >
                    <Camera className="h-5 w-5 text-[#5da919]" />
                    <span className="text-xs font-medium text-[#5da919]">Add</span>
                  </button>
                )}
              </div>
              {workPhotos.length > 0 && workPhotos.length < 3 && (
                <p className="text-xs font-medium text-[#ef8c37]">
                  {workPhotos.length}/3 minimum — add {3 - workPhotos.length} more
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 2: category + tags */}
        {step === 2 && (
          <div className="mt-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Primary category</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      if (cat !== category) setSubcategories([]);
                      setCategory(cat);
                    }}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      category === cat
                        ? "border-[#86d845] bg-[#86d845] text-white"
                        : "border-[#ebebeb] bg-[#f6f7fa] text-[#6c727f] hover:border-[#86d845]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#6c727f]">
                Your category determines which customer quote requests are matched to you
              </p>
            </div>

            {category && (SUBCATEGORIES[category]?.length ?? 0) > 0 && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-[#0a1429]">Subcategories</label>
                  <button
                    type="button"
                    onClick={() =>
                      setSubcategories(
                        subcategories.length === SUBCATEGORIES[category]!.length
                          ? []
                          : [...SUBCATEGORIES[category]!]
                      )
                    }
                    className="text-sm font-medium text-[#5da919] hover:underline"
                  >
                    {subcategories.length === SUBCATEGORIES[category]!.length ? "Deselect all" : "Select all"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUBCATEGORIES[category]!.map((sub) => {
                    const selected = subcategories.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => toggleSubcategory(sub)}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                          selected
                            ? "border-[#86d845] bg-[#86d845] text-white"
                            : "border-[#ebebeb] bg-[#f6f7fa] text-[#6c727f] hover:border-[#86d845]"
                        )}
                      >
                        {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                        {sub}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#6c727f]">
                  {subcategories.length}/{SUBCATEGORIES[category]!.length} selected
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Products &amp; services</label>
              <input
                value={servicesInput}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v.endsWith(",")) addService(v.slice(0, -1));
                  else setServicesInput(v);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addService(servicesInput);
                  }
                }}
                disabled={services.length >= 10}
                placeholder={
                  services.length >= 10 ? "Max 10 reached" : "Type a product or service and press comma or return"
                }
                className={inputClass}
              />
              {services.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {services.map((service) => (
                    <span
                      key={service}
                      className="flex items-center gap-1.5 rounded-full bg-[#86d845] px-3 py-1.5 text-sm font-medium text-white"
                    >
                      {service}
                      <button
                        onClick={() => setServices(services.filter((s) => s !== service))}
                        className="text-base leading-none"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs text-[#6c727f]">{services.length}/10 added</p>
              <p className="text-xs text-[#6c727f]">
                List what you offer — e.g. &quot;Wedding catering&quot;, &quot;Corporate events&quot;,
                &quot;Outside catering&quot;
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Tags / keywords</label>
              <input
                value={tagInput}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v.endsWith(",")) addTag(v.slice(0, -1));
                  else setTagInput(v);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag(tagInput);
                  }
                }}
                disabled={tags.length >= 10}
                placeholder={tags.length >= 10 ? "Max 10 tags reached" : "Type a tag and press comma or return"}
                className={inputClass}
              />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1.5 rounded-full bg-[#f6f7fa] px-3 py-1.5 text-sm font-medium text-[#0a1429]"
                    >
                      {tag}
                      <button onClick={() => setTags(tags.filter((t) => t !== tag))} className="text-base leading-none">
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs text-[#6c727f]">{tags.length}/10 tags</p>
              <p className="text-xs text-[#6c727f]">
                Extra search terms that help customers find you — e.g. &quot;affordable&quot;,
                &quot;same-day&quot;, &quot;24/7&quot;
              </p>
            </div>
          </div>
        )}

        {/* Step 3: website + contact info */}
        {step === 3 && (
          <div className="mt-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Website URL</label>
              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                disabled={noWebsite}
                placeholder="https://yourbusiness.com"
                className={cn(
                  inputClass,
                  noWebsite ? "bg-[#f6f7fa]" : website.trim() && "border-[#86d845] bg-[#f9fdf4]"
                )}
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[#ebebeb]" />
              <span className="text-sm font-medium text-[#6c727f]">OR</span>
              <div className="h-px flex-1 bg-[#ebebeb]" />
            </div>

            <button
              onClick={() => {
                setNoWebsite(!noWebsite);
                if (!noWebsite) setWebsite("");
              }}
              className="flex items-center gap-3 text-left"
            >
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-md border-2",
                  noWebsite ? "border-[#86d845] bg-[#86d845]" : "border-[#d3d2d3] bg-white"
                )}
              >
                {noWebsite && <Check className="h-4 w-4 text-white" strokeWidth={3} />}
              </span>
              <span className="text-base font-medium text-[#0a1429]">I don&apos;t have a website</span>
            </button>

            <div className="rounded-xl border-l-[3px] border-[#86d845] bg-[#f3fbe9] p-4">
              <p className="text-sm leading-relaxed text-[#5da919]">
                Vendors who list a website receive 28% more profile views and are rated as more
                trustworthy by customers
              </p>
            </div>

            <div className="h-px bg-[#ebebeb]" />

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Business email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="you@yourbusiness.com"
                className={cn(inputClass, contactEmail.trim() && "border-[#86d845] bg-[#f9fdf4]")}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">Business phone number</label>
              <input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="080X XXX XXXX"
                className={cn(inputClass, contactPhone.trim() && "border-[#86d845] bg-[#f9fdf4]")}
              />
              <p className="text-xs text-[#6c727f]">
                Shown to customers so they can reach you directly about a request
              </p>
            </div>
          </div>
        )}

        {/* Step 4: work hours */}
        {step === 4 && (
          <div className="mt-6 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <label className="text-sm font-medium text-[#0a1429]">Work hours</label>
              <div className="flex flex-col divide-y divide-[#f4f4f4] rounded-xl border border-[#ebebeb]">
                {workHours.map((entry) => (
                  <div key={entry.day} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <span className="w-24 shrink-0 text-sm font-medium text-[#0a1429]">
                      {DAY_LABEL[entry.day]}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={!entry.closed}
                      aria-label={`Toggle ${DAY_LABEL[entry.day]} open`}
                      onClick={() =>
                        setWorkHours((prev) =>
                          prev.map((d) => (d.day === entry.day ? { ...d, closed: !d.closed } : d))
                        )
                      }
                      className={cn(
                        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
                        entry.closed ? "bg-[#d3d2d3]" : "bg-[#86d845]"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-all duration-200",
                          entry.closed ? "left-[3px]" : "left-[23px]"
                        )}
                      />
                    </button>
                    {entry.closed ? (
                      <span className="text-sm text-[#a9aeb8]">Closed</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <input
                          type="time"
                          value={entry.open}
                          onChange={(e) =>
                            setWorkHours((prev) =>
                              prev.map((d) => (d.day === entry.day ? { ...d, open: e.target.value } : d))
                            )
                          }
                          className="h-9 rounded-lg border border-[#ebebeb] px-2 text-sm text-[#0a1429] outline-none focus:border-[#86d845]"
                        />
                        <span className="text-sm text-[#a9aeb8]">to</span>
                        <input
                          type="time"
                          value={entry.close}
                          onChange={(e) =>
                            setWorkHours((prev) =>
                              prev.map((d) => (d.day === entry.day ? { ...d, close: e.target.value } : d))
                            )
                          }
                          className="h-9 rounded-lg border border-[#ebebeb] px-2 text-sm text-[#0a1429] outline-none focus:border-[#86d845]"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6c727f]">
                Customers see these hours on your profile so they know when to expect a response
              </p>
            </div>
          </div>
        )}

        {/* Step 5: location */}
        {step === 5 && (
          <div className="mt-6 flex flex-col gap-5">
            <p className="-mt-3 text-sm text-[#6c727f]">
              Your state and city determine which customer requests are matched to you. Pick your
              primary operating location.
            </p>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">
                State <span className="text-[#e40000]">*</span>
              </label>
              <select value={state} onChange={(e) => setState(e.target.value)} className={inputClass}>
                <option value="">Select state</option>
                {NG_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">City</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city"
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0a1429]">
                Street address <span className="text-[#e40000]">*</span>
              </label>
              <input
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Enter street address"
                className={cn(inputClass, street.trim() && "border-[#86d845] bg-[#f9fdf4]")}
              />
              <p className="text-xs text-[#6c727f]">
                Your exact street address is kept private and only used to match nearby requests
              </p>
            </div>
          </div>
        )}

        {/* Step 6: coverage */}
        {step === 6 && (
          <div className="mt-6 flex flex-col gap-6">
            {/* Preview card */}
            <div className="rounded-2xl border border-[#86d845] bg-white p-5">
              <p className="flex items-center gap-1.5 text-sm text-[#6c727f]">
                <Eye className="h-4 w-4" /> Preview — what customers see
              </p>
              <div className="mt-4 flex items-start justify-between gap-3 border-b border-[#f4f4f4] pb-4">
                <div className="min-w-0">
                  <p className="truncate text-xl font-semibold text-[#0a1429]">
                    {businessName || "Your business name"}
                  </p>
                  {description && (
                    <p className="mt-1 line-clamp-2 text-sm text-[#6c727f]">{description}</p>
                  )}
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#86d845] px-3 py-1.5 text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-[#f4f4f4] py-4">
                <div>
                  <p className="text-sm text-[#6c727f]">Category:</p>
                  {category ? (
                    <span className="mt-1.5 inline-block rounded-full bg-[#86d845] px-3 py-1 text-sm font-medium text-white">
                      {category}
                    </span>
                  ) : (
                    <p className="mt-1.5 text-sm italic text-[#a9aeb8]">Not set</p>
                  )}
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#86d845] px-3 py-1.5 text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 pt-4">
                <div>
                  <p className="text-sm text-[#6c727f]">Location:</p>
                  <p className="mt-1.5 text-sm font-medium text-[#0a1429]">
                    {state ? [street, city, state].filter(Boolean).join(", ") : "Not set"}
                  </p>
                </div>
                <button
                  onClick={() => setStep(5)}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#86d845] px-3 py-1.5 text-sm font-medium text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
              </div>
            </div>

            {/* Service coverage */}
            <div className="rounded-2xl border border-[#ebebeb] p-5">
              <p className="flex items-center gap-2 text-base font-semibold text-[#0a1429]">
                <MapPin className="h-5 w-5 text-[#86d845]" /> Service coverage
              </p>
              <p className="mt-1 text-sm text-[#6c727f]">
                Add the locations where this business accepts quote requests.
              </p>

              <button
                onClick={() => !hasNationwide && setZoneModalOpen(true)}
                disabled={hasNationwide}
                className={cn(
                  "mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-white transition-opacity",
                  hasNationwide ? "cursor-not-allowed bg-[#c8ec9d]" : "bg-[#86d845] hover:opacity-90"
                )}
              >
                + Add zone
              </button>

              {hasNationwide && (
                <p className="mt-3 text-sm leading-relaxed text-[#e40000]">
                  Nationwide coverage includes all locations. Remove it if you&apos;d like to
                  select specific states, cities, or regions instead.
                </p>
              )}

              {zones.length === 0 ? (
                <p className="mt-3 rounded-xl bg-[#f6f7fa] px-4 py-3 text-center text-sm text-[#6c727f]">
                  No coverage zones configured yet.
                </p>
              ) : (
                <div className="mt-3 flex flex-col gap-2">
                  {zones.map((zone) => (
                    <div
                      key={zone.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#ebebeb] p-4"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#5da919]">
                          {ZONE_TYPE_LABEL[zone.type]}
                        </p>
                        <p className="mt-0.5 truncate text-sm font-medium text-[#0a1429]">
                          {zone.label}
                        </p>
                      </div>
                      <button
                        onClick={() => setZones((prev) => prev.filter((z) => z.id !== zone.id))}
                        aria-label="Remove zone"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f6f7fa] text-[#e40000] transition-colors hover:bg-[#fef2f2]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <CoverageZoneModal
              open={zoneModalOpen}
              onClose={() => setZoneModalOpen(false)}
              onAdd={(zone) => setZones((prev) => [...prev, zone])}
            />
          </div>
        )}

        <button
          onClick={canContinue ? saveStep : undefined}
          disabled={!canContinue}
          className={cn(
            "mt-8 h-12 w-full rounded-xl text-sm font-medium text-white transition-opacity",
            canContinue ? "bg-[#86d845] hover:opacity-90" : "bg-[#c8ec9d]"
          )}
        >
          {step === TOTAL_LISTING_STEPS ? "Looks good — save business" : "Continue"}
        </button>
      </div>
    </div>
  );
}
