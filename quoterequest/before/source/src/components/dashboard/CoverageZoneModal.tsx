"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Flag, Globe2, Map, MapPin } from "lucide-react";
import Modal from "@/components/dashboard/Modal";
import { type CoverageZone, type CoverageZoneType } from "@/store/useVendorStore";
import { cn } from "@/lib/utils";

export const NG_STATES = [
  "Abia", "Abuja", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo",
  "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa",
  "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara",
];

export const NG_REGIONS: { name: string; states: string[] }[] = [
  { name: "North-Central", states: ["Abuja", "Benue", "Kogi", "Kwara", "Nasarawa", "Niger", "Plateau"] },
  { name: "North-East", states: ["Adamawa", "Bauchi", "Borno", "Gombe", "Taraba", "Yobe"] },
  { name: "North-West", states: ["Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Sokoto", "Zamfara"] },
  { name: "South-East", states: ["Abia", "Anambra", "Ebonyi", "Enugu", "Imo"] },
  { name: "South-South", states: ["Akwa Ibom", "Bayelsa", "Cross River", "Delta", "Edo", "Rivers"] },
  { name: "South-West", states: ["Ekiti", "Lagos", "Ogun", "Ondo", "Osun", "Oyo"] },
];

const TYPE_OPTIONS: {
  type: CoverageZoneType;
  Icon: typeof MapPin;
  title: string;
  desc: string;
}[] = [
  { type: "neighborhood", Icon: MapPin, title: "Neighborhood (City)", desc: "Select a specific city within a state" },
  { type: "statewide", Icon: Map, title: "Statewide", desc: "Cover an entire state" },
  { type: "regional", Icon: Globe2, title: "Regional", desc: "Cover a geopolitical region (e.g. South West)" },
  { type: "nationwide", Icon: Flag, title: "Nationwide", desc: "Cover all 36 states and Abuja FCT" },
];

type Screen = "types" | "neighborhood-state" | "neighborhood-city" | "statewide" | "regional" | "nationwide";

/** "Add coverage zone" flow, ported from the mobile app's step-5 sheet. */
export default function CoverageZoneModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (zone: CoverageZone) => void;
}) {
  const [screen, setScreen] = useState<Screen>("types");
  const [selectedType, setSelectedType] = useState<CoverageZoneType | null>(null);
  const [selectedState, setSelectedState] = useState("");
  const [city, setCity] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");

  const reset = () => {
    setScreen("types");
    setSelectedType(null);
    setSelectedState("");
    setCity("");
    setSelectedRegion("");
  };

  const close = () => {
    reset();
    onClose();
  };

  const chooseType = (type: CoverageZoneType) => {
    setSelectedType(type);
    if (type === "neighborhood") setScreen("neighborhood-state");
    else if (type === "statewide") setScreen("statewide");
    else if (type === "regional") setScreen("regional");
    else setScreen("nationwide");
  };

  const canAdd =
    selectedType === "neighborhood"
      ? selectedState.trim().length > 0 && city.trim().length > 0
      : selectedType === "statewide"
      ? selectedState.trim().length > 0
      : selectedType === "regional"
      ? selectedRegion.trim().length > 0
      : selectedType === "nationwide";

  const handleAdd = () => {
    if (!selectedType || !canAdd) return;
    const zone: CoverageZone =
      selectedType === "neighborhood"
        ? { id: `zone_${Date.now()}`, type: "neighborhood", label: `${city.trim()}, ${selectedState}` }
        : selectedType === "statewide"
        ? { id: `zone_${Date.now()}`, type: "statewide", label: selectedState }
        : selectedType === "regional"
        ? { id: `zone_${Date.now()}`, type: "regional", label: selectedRegion }
        : { id: `zone_${Date.now()}`, type: "nationwide", label: "All locations in Nigeria" };
    onAdd(zone);
    close();
  };

  return (
    <Modal open={open} onClose={close}>
      <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Add coverage zone</h2>

      {screen !== "types" && (
        <button
          onClick={() => {
            setScreen("types");
            setSelectedType(null);
          }}
          className="mt-3 flex items-center gap-1 text-sm font-semibold text-[#5da919] hover:opacity-80"
        >
          <ChevronLeft className="h-4 w-4" /> Back to coverage types
        </button>
      )}

      {selectedType && screen !== "types" && (
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[#5da919]">
          Selected type: {selectedType}
        </p>
      )}

      {/* Step 1: coverage type */}
      {screen === "types" && (
        <div className="mt-4 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5da919]">
            Select coverage type
          </p>
          {TYPE_OPTIONS.map(({ type, Icon, title, desc }) => (
            <button
              key={type}
              onClick={() => chooseType(type)}
              className="flex items-center gap-3 rounded-2xl border border-[#ebebeb] p-4 text-left transition-colors hover:border-[#86d845]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3fbe9]">
                <Icon className="h-5 w-5 text-[#5da919]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold text-[#0a1429]">{title}</span>
                <span className="block text-sm text-[#6c727f]">{desc}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-[#a9aeb8]" />
            </button>
          ))}
        </div>
      )}

      {/* Neighborhood: pick state */}
      {screen === "neighborhood-state" && (
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5da919]">State</p>
          <div className="flex max-h-72 flex-col divide-y divide-[#f4f4f4] overflow-y-auto rounded-2xl border border-[#ebebeb]">
            {NG_STATES.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSelectedState(s);
                  setScreen("neighborhood-city");
                }}
                className="p-3.5 text-left text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f9fdf4]"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Neighborhood: enter city */}
      {screen === "neighborhood-city" && (
        <div className="mt-4 flex flex-col gap-2">
          <button
            onClick={() => setScreen("neighborhood-state")}
            className="mb-1 flex items-center gap-1 self-start text-sm font-medium text-[#6c727f] hover:text-[#0a1429]"
          >
            <ChevronLeft className="h-4 w-4" /> Change state ({selectedState})
          </button>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5da919]">City / area</p>
          <input
            autoFocus
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Lekki, 1004 Estates, Wuse 2"
            className="h-12 w-full rounded-xl border border-[#ebebeb] bg-white px-4 text-sm text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
          />
        </div>
      )}

      {/* Statewide: pick state */}
      {screen === "statewide" && (
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5da919]">State</p>
          <div className="flex max-h-72 flex-col divide-y divide-[#f4f4f4] overflow-y-auto rounded-2xl border border-[#ebebeb]">
            {NG_STATES.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedState(s)}
                className={cn(
                  "flex items-center justify-between p-3.5 text-left text-sm font-medium transition-colors",
                  selectedState === s ? "bg-[#f3fbe9] text-[#5da919]" : "text-[#0a1429] hover:bg-[#f9fdf4]"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Regional: grouped multi-region list, single-select */}
      {screen === "regional" && (
        <div className="mt-4 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5da919]">Region</p>
          <div className="flex max-h-96 flex-col gap-3 overflow-y-auto">
            {NG_REGIONS.map((region) => {
              const active = selectedRegion === region.name;
              return (
                <button
                  key={region.name}
                  onClick={() => setSelectedRegion(region.name)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-colors",
                    active ? "border-[#86d845] bg-[#f9fdf4]" : "border-[#ebebeb] hover:border-[#c8ec9d]"
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "flex items-center gap-2 text-base font-semibold",
                        active ? "text-[#5da919]" : "text-[#0a1429]"
                      )}
                    >
                      <MapPin className="h-4 w-4" />
                      {region.name}
                    </span>
                    {active && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#86d845] text-xs font-bold text-white">
                        ✓
                      </span>
                    )}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    {region.states.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-[#f4f4f4] px-2.5 py-1 text-xs font-medium text-[#6c727f]"
                      >
                        {s}
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Nationwide: confirm */}
      {screen === "nationwide" && (
        <div className="mt-4 rounded-2xl border border-[#86d845] bg-[#f3fbe9] p-5">
          <p className="flex items-center gap-2 text-base font-semibold text-[#0a1429]">
            <Flag className="h-5 w-5 text-[#5da919]" /> Nationwide coverage
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5da919]">
            This business will accept quote requests from all 36 states and Abuja FCT. You can
            remove this later to switch to specific states, cities, or regions.
          </p>
        </div>
      )}

      {screen !== "types" && (
        <div className="mt-5 flex gap-3">
          <button
            onClick={close}
            className="h-11 flex-1 rounded-xl border border-[#ebebeb] text-sm font-medium text-[#0a1429] hover:bg-[#f6f7fa]"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={!canAdd}
            className={cn(
              "h-11 flex-1 rounded-xl text-sm font-medium text-white transition-opacity",
              canAdd ? "bg-[#86d845] hover:opacity-90" : "cursor-not-allowed bg-[#c8ec9d]"
            )}
          >
            Add
          </button>
        </div>
      )}
    </Modal>
  );
}
