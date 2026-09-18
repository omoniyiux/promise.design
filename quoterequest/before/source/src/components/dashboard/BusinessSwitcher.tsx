"use client";

import { useRouter } from "next/navigation";
import { Briefcase, Check, Plus } from "lucide-react";
import Modal from "@/components/dashboard/Modal";
import { useVendorStore } from "@/store/useVendorStore";
import { cn } from "@/lib/utils";

/**
 * "Your Businesses" switcher, ported from the mobile app's bottom sheet.
 * Lists every business on the account, switches the active one, and lets
 * the vendor add another (which drops them into the listing wizard).
 */
export default function BusinessSwitcher({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const businesses = useVendorStore((s) => s.businesses);
  const activeBusinessId = useVendorStore((s) => s.activeBusinessId);
  const switchBusiness = useVendorStore((s) => s.switchBusiness);
  const addBusiness = useVendorStore((s) => s.addBusiness);

  const addAnother = () => {
    addBusiness();
    onClose();
    router.push("/dashboard/listings/edit");
  };

  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Your Businesses</h2>

      <div className="mt-4 flex flex-col divide-y divide-[#f4f4f4]">
        {businesses.length === 0 && (
          <p className="py-4 text-sm text-[#6c727f]">
            No businesses yet — add your first one to start receiving matched requests.
          </p>
        )}
        {businesses.map((b) => {
          const active = b.id === activeBusinessId;
          return (
            <button
              key={b.id}
              onClick={() => {
                switchBusiness(b.id);
                onClose();
              }}
              className="flex w-full items-center gap-3 py-3.5 text-left transition-colors hover:bg-[#fdfdfd]"
            >
              <span
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                  active ? "bg-[#e9f7d8]" : "bg-[#f3fbe9]"
                )}
              >
                <Briefcase className="h-5 w-5 text-[#5da919]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-base font-semibold text-[#0a1429]">
                  {b.businessName || "Unnamed business"}
                </span>
                <span className="block truncate text-sm text-[#6c727f]">
                  {b.categoryId || "No category yet"}
                </span>
              </span>
              {active && (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#86d845]">
                  <Check className="h-4 w-4 text-white" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-2 border-t border-[#f4f4f4] pt-4">
        <button
          onClick={addAnother}
          className="flex w-full items-center gap-3 text-left transition-opacity hover:opacity-80"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#86d845] bg-[#f9fdf4]">
            <Plus className="h-5 w-5 text-[#5da919]" />
          </span>
          <span className="text-base font-semibold text-[#5da919]">Add another business</span>
        </button>
      </div>
    </Modal>
  );
}
