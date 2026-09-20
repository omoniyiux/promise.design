"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronLeft,
  Copy,
  Lock,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingCart,
} from "lucide-react";
import Modal from "@/components/dashboard/Modal";
import ConfettiBurst from "@/components/shared/ConfettiBurst";
import { useCartStore, formatNaira } from "@/store/useCartStore";
import { useVendorStore, getActiveBusiness } from "@/store/useVendorStore";
import CreditCardIcon from "@/assets/icons/bank_card_filled.svg";
import BankIcon from "@/assets/icons/bank_filled.svg";

const pad2 = (n: number) => String(n).padStart(2, "0");

// Demo rewards balance: 10,000 pts ≡ ₦5,000 (2 points = ₦1),
// split across the two point types.
const REGULAR_POINTS = 6000;
const PREMIUM_POINTS = 4000;
const POINTS_BALANCE = REGULAR_POINTS + PREMIUM_POINTS;
const NAIRA_PER_POINT = 0.5;

// Demo discount codes: code -> naira off.
const DISCOUNT_CODES: Record<string, number> = {
  CN5000OFF: 5000,
};

/** Pulls the code/username out of a pasted referral link, or returns it as-is. */
function extractReferralCode(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/\/ref\/([^/?#\s]+)/i);
  return match?.[1] || trimmed;
}

const TRANSFER_DETAILS = {
  bank: "Access Bank",
  accountName: "Connect Nigeria Info Tech Limited.",
  accountNumber: "1477614835",
  whatsapp: "+234 809 800 5000",
  whatsappHref: "https://wa.me/2348098005000",
};

/** Inline copy-to-clipboard button with a brief "Copied" confirmation. */
function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copy ${label}`}
      onClick={() => {
        navigator.clipboard?.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-sm font-semibold text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

/**
 * "My Cart" checkout from the Figma quote-payment designs: item row with a
 * quantity stepper, order summary, and the two green pay tiles. Paying
 * activates the plan on the vendor's business and empties the cart.
 */
export default function CartView({
  backHref,
  doneHref,
}: {
  backHref: string;
  doneHref: string;
}) {
  const router = useRouter();
  const item = useCartStore((s) => s.item);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);
  const clear = useCartStore((s) => s.clear);
  const setPlan = useVendorStore((s) => s.setPlan);
  const addBusiness = useVendorStore((s) => s.addBusiness);
  const recordPayment = useVendorStore((s) => s.recordPayment);
  const referredByCode = useVendorStore((s) => s.referredByCode);
  const setReferredByCode = useVendorStore((s) => s.setReferredByCode);
  const [activatedName, setActivatedName] = useState<string | null>(null);
  const [method, setMethod] = useState<"card" | "transfer" | null>(null);
  const [usePoints, setUsePoints] = useState(false);
  const [pointsInput, setPointsInput] = useState("");
  const [referralInput, setReferralInput] = useState("");
  const [discountInput, setDiscountInput] = useState("");
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [discountError, setDiscountError] = useState<string | null>(null);

  const applyReferral = () => {
    const code = extractReferralCode(referralInput);
    if (!code) return;
    setReferredByCode(code);
    setReferralInput("");
  };

  const applyDiscount = () => {
    const code = discountInput.trim().toUpperCase();
    if (!code) return;
    if (DISCOUNT_CODES[code]) {
      setDiscountCode(code);
      setDiscountInput("");
      setDiscountError(null);
    } else {
      setDiscountError("Invalid discount code");
    }
  };

  const removeDiscount = () => {
    setDiscountCode(null);
    setDiscountError(null);
  };

  const total = item ? item.price * item.qty : 0;

  // Points can cover at most the whole order — never more than the balance.
  const maxUsablePoints = Math.min(POINTS_BALANCE, Math.floor(total / NAIRA_PER_POINT));
  const pointsUsed = usePoints ? Math.min(Number(pointsInput) || 0, maxUsablePoints) : 0;
  const pointsDiscount = Math.floor(pointsUsed * NAIRA_PER_POINT);
  const discountAmount = discountCode
    ? Math.min(DISCOUNT_CODES[discountCode] ?? 0, total)
    : 0;
  const payable = Math.max(0, total - pointsDiscount - discountAmount);

  const pay = () => {
    if (!item) return;
    // A plan needs a business to attach to — create one if this is a fresh account.
    const id = getActiveBusiness() ? undefined : addBusiness();
    setPlan(item.planId, item.planName, id);
    recordPayment(
      {
        planId: item.planId,
        planName: item.planName,
        amount: method === "card" ? payable : total,
        qty: item.qty,
        method: method ?? "transfer",
      },
      id
    );
    setActivatedName(item.planName);
    setMethod(null);
    setUsePoints(false);
    setPointsInput("");
    setDiscountCode(null);
    setDiscountInput("");
    setDiscountError(null);
    clear();
  };

  const finish = () => {
    setActivatedName(null);
    router.push(doneHref);
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <Link
        href={backHref}
        className="flex items-center gap-1 self-start rounded-lg border border-[#e0e0e0] bg-white py-2 pl-2 pr-3 text-sm font-medium text-[#0a1429] transition-colors hover:bg-[#f6f7fa]"
      >
        <ChevronLeft className="h-5 w-5" />
        Back
      </Link>

      {!item && !activatedName ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#e9e9e9] bg-[#f8f8f8] px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
            <ShoppingCart className="h-6 w-6 text-[#6c727f]" />
          </span>
          <p className="text-base font-semibold text-[#0a1429]">Your cart is empty</p>
          <p className="text-sm text-[#6c727f]">Choose a plan to add it to your cart.</p>
          <Link
            href={backHref}
            className="mt-2 flex h-11 items-center rounded-xl bg-[#86d845] px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Browse plans
          </Link>
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
            My Cart ({pad2(item?.qty ?? 0)})
          </h1>

          <div className="flex w-full flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e9e9e9] bg-[#f8f8f8] p-6">
              <div className="flex flex-col gap-1.5">
                <p className="text-lg font-semibold text-[#0a1429]">{item?.planName} Plan</p>
                <p className="text-base font-medium text-[#606060]">
                  {formatNaira(item?.price ?? 0)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={decrement}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#e0e0e0] bg-white text-[#0a1429] transition-colors hover:bg-[#f6f7fa] active:scale-95"
                >
                  <Minus className="h-5 w-5" strokeWidth={2.5} />
                </button>
                <span className="min-w-[1.5rem] text-center text-xl font-semibold text-[#0a1429]">
                  {item?.qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={increment}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#e0e0e0] bg-white text-[#0a1429] transition-colors hover:bg-[#f6f7fa] active:scale-95"
                >
                  <Plus className="h-5 w-5" strokeWidth={2.5} />
                </button>
              </div>
              <p className="text-xl font-bold text-[#0a1429]">{formatNaira(total)}</p>
            </div>

            <div className="rounded-2xl border border-[#e9e9e9] bg-[#f8f8f8] p-6">
              <h2 className="text-xl font-medium text-[#0a1429]">Order Summary</h2>
              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-[#e0e0e0] pb-4">
                  <span className="text-base text-[#606060]">{item?.planName} Plan</span>
                  <span className="text-base font-bold text-[#5da919]">
                    {formatNaira(item?.price ?? 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#e0e0e0] py-4">
                  <span className="text-base text-[#606060]">Quantity</span>
                  <span className="text-base font-bold text-[#5da919]">
                    {pad2(item?.qty ?? 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between pb-2 pt-4">
                  <span className="text-base font-bold text-[#0a1429]">Total</span>
                  <span className="text-base font-bold text-[#0a1429]">{formatNaira(total)}</span>
                </div>
              </div>

              {/* Payment methods — big, filling the full card width */}
              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#e0e0e0] pt-5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setMethod("card")}
                  className="flex h-24 w-full items-center justify-center gap-3 rounded-2xl bg-[#86d845] px-6 text-white transition-all hover:opacity-90 active:scale-[0.98] sm:h-32 lg:h-40"
                >
                  <CreditCardIcon className="h-8 w-8 shrink-0 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
                  <span className="text-lg font-semibold leading-tight sm:text-xl lg:text-2xl">
                    Pay with card
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMethod("transfer")}
                  className="flex h-24 w-full items-center justify-center gap-3 rounded-2xl bg-[#86d845] px-6 text-white transition-all hover:opacity-90 active:scale-[0.98] sm:h-32 lg:h-40"
                >
                  <BankIcon className="h-8 w-8 shrink-0 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
                  <span className="text-lg font-semibold leading-tight sm:text-xl lg:text-2xl">
                    Bank transfer
                  </span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Pay with card — payment breakdown */}
      <Modal open={method === "card"} onClose={() => setMethod(null)}>
        <div className="flex flex-col gap-5">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3fbe9] text-[#5da919]">
              <CreditCardIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
              Payment breakdown
            </h2>
            <p className="mt-1 text-sm text-[#6c727f]">
              Review your order, then pay securely with Paystack.
            </p>
          </div>

          <div className="rounded-2xl bg-[#f8f9fb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
              Order summary
            </p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-[#6c727f]">
                {item?.planName} Plan × {item?.qty}
              </span>
              <span className="font-medium text-[#0a1429]">{formatNaira(total)}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#f8f9fb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
              Discount code
            </p>
            {discountCode ? (
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center text-sm text-[#5da919]">
                  <Check className="mr-1 h-4 w-4" strokeWidth={3} />
                  <span className="font-semibold">{discountCode}</span> applied — −
                  {formatNaira(discountAmount)}
                </div>
                <button
                  type="button"
                  onClick={removeDiscount}
                  className="shrink-0 text-sm font-medium text-[#9aa0ab] underline underline-offset-2 hover:text-[#6c727f]"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="mt-3 flex flex-col gap-2">
                <label htmlFor="discount-code" className="text-sm text-[#6c727f]">
                  Have a discount code? Enter it below to get money off your order.
                </label>
                <div className="flex gap-2">
                  <div className="flex h-11 flex-1 items-center rounded-xl border border-[#e0e0e0] bg-white px-3 focus-within:border-[#86d845]">
                    <input
                      id="discount-code"
                      value={discountInput}
                      onChange={(e) => {
                        setDiscountInput(e.target.value);
                        if (discountError) setDiscountError(null);
                      }}
                      placeholder="e.g. CN5000OFF"
                      className="w-full bg-transparent text-sm font-medium uppercase text-[#0a1429] outline-none placeholder:normal-case placeholder:text-[#9aa0ab]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={applyDiscount}
                    disabled={!discountInput.trim()}
                    className="h-11 shrink-0 rounded-xl bg-[#86d845] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Apply
                  </button>
                </div>
                {discountError && (
                  <p className="text-xs font-medium text-[#e0473e]">{discountError}</p>
                )}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#f8f9fb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
              Referral
            </p>
            {referredByCode ? (
              <div className="mt-3 flex items-center text-sm text-[#5da919]">
                <Check className="mr-1 h-4 w-4" strokeWidth={3} />
                Referred by <span className="ml-1 font-semibold">{referredByCode}</span>
              </div>
            ) : (
              <div className="mt-3 flex flex-col gap-2">
                <label htmlFor="referral-code" className="text-sm text-[#6c727f]">
                  Were you referred by someone? Enter their referral link or username.
                </label>
                <div className="flex gap-2">
                  <div className="flex h-11 flex-1 items-center rounded-xl border border-[#e0e0e0] bg-white px-3 focus-within:border-[#86d845]">
                    <input
                      id="referral-code"
                      value={referralInput}
                      onChange={(e) => setReferralInput(e.target.value)}
                      placeholder="e.g. quoterequest.ng/ref/Omoniyiux"
                      className="w-full bg-transparent text-sm font-medium text-[#0a1429] outline-none placeholder:text-[#9aa0ab]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={applyReferral}
                    disabled={!referralInput.trim()}
                    className="h-11 shrink-0 rounded-xl bg-[#86d845] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#f8f9fb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
              Redeem points
            </p>
            <div className="mt-3 flex flex-col gap-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#6c727f]">Regular points</span>
                <span className="font-medium text-[#0a1429]">
                  {REGULAR_POINTS.toLocaleString("en-NG")} pts
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6c727f]">Premium points</span>
                <span className="font-medium text-[#0a1429]">
                  {PREMIUM_POINTS.toLocaleString("en-NG")} pts
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-[#d9dce3] pt-2.5">
                <span className="font-medium text-[#0a1429]">Total available points</span>
                <span className="font-bold text-[#5da919]">
                  {POINTS_BALANCE.toLocaleString("en-NG")} pts ≈{" "}
                  {formatNaira(Math.floor(POINTS_BALANCE * NAIRA_PER_POINT))}
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#e9e9e9] pt-4">
              <p className="text-sm font-semibold text-[#0a1429]">Use points</p>
              <button
                type="button"
                role="switch"
                aria-checked={usePoints}
                aria-label="Use points"
                onClick={() => {
                  setUsePoints(!usePoints);
                  setPointsInput("");
                }}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  usePoints ? "bg-[#86d845]" : "bg-[#d3d2d3]"
                }`}
              >
                <span
                  className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-all duration-200 ${
                    usePoints ? "left-[23px]" : "left-[3px]"
                  }`}
                />
              </button>
            </div>

            {usePoints && (
              <div className="mt-4 border-t border-[#e9e9e9] pt-4">
                <label
                  htmlFor="points-to-use"
                  className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]"
                >
                  How many points do you want to use?
                </label>
                <div className="mt-2 flex gap-2">
                  <div className="flex h-11 flex-1 items-center rounded-xl border border-[#e0e0e0] bg-white px-3 focus-within:border-[#86d845]">
                    <input
                      id="points-to-use"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={maxUsablePoints}
                      placeholder="0"
                      value={pointsInput}
                      onChange={(e) => {
                        const n = Math.max(0, Math.floor(Number(e.target.value) || 0));
                        setPointsInput(e.target.value === "" ? "" : String(Math.min(n, maxUsablePoints)));
                      }}
                      className="w-full bg-transparent text-sm font-semibold text-[#0a1429] outline-none placeholder:text-[#9aa0ab]"
                    />
                    <span className="shrink-0 text-xs font-medium text-[#9aa0ab]">pts</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPointsInput(String(maxUsablePoints))}
                    className="h-11 shrink-0 rounded-xl border border-[#c8ec9d] bg-[#f3fbe9] px-4 text-sm font-semibold text-[#5da919] transition-colors hover:bg-[#e9f7d8]"
                  >
                    Use all
                  </button>
                </div>
                <p className="mt-2 text-xs text-[#6c727f]">
                  {pointsUsed.toLocaleString("en-NG")} pts = {formatNaira(pointsDiscount)}
                  {maxUsablePoints < POINTS_BALANCE &&
                    ` · max ${maxUsablePoints.toLocaleString("en-NG")} pts for this order`}
                </p>
                {pointsDiscount > 0 && (
                  <p className="mt-3 rounded-xl bg-[#f3fbe9] px-3.5 py-2.5 text-sm leading-relaxed text-[#3e7212]">
                    You won&apos;t pay the full {formatNaira(total)} — your points cover{" "}
                    <span className="font-semibold">{formatNaira(pointsDiscount)}</span>, so
                    you&apos;ll pay{" "}
                    <span className="font-bold">{formatNaira(payable)}</span>.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#f8f9fb] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
              Payment summary
            </p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-[#6c727f]">Subtotal</span>
              <span className="font-medium text-[#0a1429]">{formatNaira(total)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-[#6c727f]">Discount code ({discountCode})</span>
                <span className="font-semibold text-[#5da919]">
                  −{formatNaira(discountAmount)}
                </span>
              </div>
            )}
            {pointsDiscount > 0 && (
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-[#6c727f]">
                  Points discount ({pointsUsed.toLocaleString("en-NG")} pts)
                </span>
                <span className="font-semibold text-[#5da919]">
                  −{formatNaira(pointsDiscount)}
                </span>
              </div>
            )}
            <div className="mt-3 flex items-center justify-between border-t border-[#e9e9e9] pt-3">
              <span className="text-sm font-semibold text-[#0a1429]">Total payable</span>
              <span className="flex items-baseline gap-2">
                {(pointsDiscount > 0 || discountAmount > 0) && (
                  <span className="text-sm font-medium text-[#9aa0ab] line-through">
                    {formatNaira(total)}
                  </span>
                )}
                <span className="text-xl font-bold text-[#0a1429]">{formatNaira(payable)}</span>
              </span>
            </div>
          </div>

          <div>
            <button
              onClick={pay}
              className="h-12 w-full rounded-xl bg-[#86d845] text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Pay {formatNaira(payable)} via Paystack
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#9aa0ab]">
              <Lock className="h-3.5 w-3.5" /> Secured by Paystack
            </p>
          </div>
        </div>
      </Modal>

      {/* Pay with bank transfer — company account details */}
      <Modal open={method === "transfer"} onClose={() => setMethod(null)}>
        <div className="flex flex-col gap-5">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3fbe9] text-[#5da919]">
              <BankIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
              Pay via transfer
            </h2>
            <p className="mt-1 text-sm text-[#6c727f]">
              Use the company account below to make your bank transfer.
            </p>
          </div>

          <div className="divide-y divide-[#eceef2] rounded-2xl bg-[#f8f9fb] px-5">
            <div className="py-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
                Selected plan
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0a1429]">
                {item?.planName} Plan × {item?.qty}
              </p>
            </div>
            <div className="flex items-end justify-between gap-3 py-3.5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
                  Amount to transfer
                </p>
                <p className="mt-1 text-lg font-bold text-[#0a1429]">{formatNaira(total)}</p>
              </div>
              <CopyButton value={String(total)} label="amount" />
            </div>
            <div className="py-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">Bank</p>
              <p className="mt-1 text-sm font-semibold text-[#0a1429]">{TRANSFER_DETAILS.bank}</p>
            </div>
            <div className="py-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
                Account name
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0a1429]">
                {TRANSFER_DETAILS.accountName}
              </p>
            </div>
            <div className="flex items-end justify-between gap-3 py-3.5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9aa0ab]">
                  Account number
                </p>
                <p className="mt-1 text-lg font-bold tracking-wide text-[#0a1429]">
                  {TRANSFER_DETAILS.accountNumber}
                </p>
              </div>
              <CopyButton value={TRANSFER_DETAILS.accountNumber} label="account number" />
            </div>
          </div>

          <div className="rounded-2xl border border-[#f5e6c8] bg-[#fffaf0] p-4">
            <div className="flex gap-2.5">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b98900]" />
              <p className="text-sm leading-relaxed text-[#8a6d1d]">
                After making payment, contact an admin via WhatsApp so your transfer can be
                verified and your purchase activated.
              </p>
            </div>
            <a
              href={TRANSFER_DETAILS.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 flex items-center gap-2 text-sm font-semibold text-[#0a1429] underline underline-offset-2 hover:text-[#5da919]"
            >
              <Phone className="h-4 w-4" />
              WhatsApp: {TRANSFER_DETAILS.whatsapp}
            </a>
          </div>

          <button
            onClick={pay}
            className="h-12 w-full rounded-xl bg-[#86d845] text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Payment made
          </button>
        </div>
      </Modal>

      {/* Payment success */}
      {activatedName !== null && <ConfettiBurst />}
      <Modal open={activatedName !== null} onClose={finish}>
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#86d845]">
            <Check className="h-8 w-8 text-white" strokeWidth={3} />
          </span>
          <h2 className="text-2xl font-semibold text-[#0a1429]">Payment successful!</h2>
          <p className="text-sm leading-relaxed text-[#6c727f]">
            The {activatedName} plan is active. Matched quote requests from customers in your
            service area will appear in your Request tab.
          </p>
          <button
            onClick={finish}
            className="mt-2 h-12 w-full rounded-xl bg-[#86d845] text-sm font-medium text-white hover:opacity-90"
          >
            Done
          </button>
        </div>
      </Modal>
    </div>
  );
}
