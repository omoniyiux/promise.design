"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check, UserPlus } from "lucide-react";
import { motion } from "framer-motion";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { useConsumerStore } from "@/store/useConsumerStore";
import { useAuthStore } from "@/store/useAuthStore";
import { usePendingRequestStore } from "@/store/usePendingRequestStore";
import Modal from "@/components/dashboard/Modal";
import { cn } from "@/lib/utils";

/**
 * The mobile app's 4-step "Request" flow: details → date/time → budget →
 * location → submitted. Rendered both publicly at /request and inside the
 * consumer dashboard at /consumer/request.
 */

const NIGERIAN_CITIES = [
  "Abakaliki", "Abeokuta", "Abuja", "Ado-Ekiti", "Akure", "Asaba", "Awka",
  "Bauchi", "Benin City", "Calabar", "Enugu", "Ibadan", "Ikeja", "Ikorodu",
  "Ilorin", "Jos", "Kaduna", "Kano", "Lagos", "Lekki", "Lokoja", "Maiduguri",
  "Makurdi", "Minna", "Onitsha", "Owerri", "Port Harcourt", "Sokoto",
  "Umuahia", "Uyo", "Warri", "Yenagoa", "Zaria",
].map((c) => `${c}, Nigeria`);

const STEP_LABELS = ["Details", "Date & time", "Budget", "Location"];

function formatDate(iso: string): string {
  if (!iso) return "";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value: string): string {
  if (!value) return "";
  const [h = 0, m = 0] = value.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

function formatBudgetInput(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, "");
  return digits ? Number(digits).toLocaleString("en-NG") : "";
}

const fieldLabel = "text-sm font-semibold uppercase tracking-wide text-[#3f6212]";
const fieldInput =
  "h-13 w-full rounded-2xl border border-[#ebebeb] bg-white px-4 py-3.5 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]";

export default function RequestWizard({
  homeHref = "/consumer",
  requestsHref = "/consumer/quotes",
}: {
  /** Where "Back to Home" on the success screen leads. */
  homeHref?: string;
  /** Where "View My Requests" on the success screen leads. */
  requestsHref?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const serviceName = params.get("service") || "Service";
  const addRequest = useConsumerRequestsStore((s) => s.addRequest);
  const customerName = useConsumerStore((s) => s.profile.displayName) || "Promise";
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setPendingDraft = usePendingRequestStore((s) => s.setDraft);

  const [step, setStep] = useState(0);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [locationFocused, setLocationFocused] = useState(false);

  const citySuggestions = useMemo(() => {
    const q = location.trim().toLowerCase();
    if (!q || NIGERIAN_CITIES.some((c) => c.toLowerCase() === q)) return [];
    return NIGERIAN_CITIES.filter((c) => c.toLowerCase().includes(q)).slice(0, 5);
  }, [location]);

  const canContinue =
    step === 0
      ? description.trim().length > 0
      : step === 1
      ? Boolean(startDate && endDate && startTime && endTime)
      : step === 2
      ? budget.trim().length > 0
      : location.trim().length > 0;

  const handleContinue = () => {
    if (!canContinue) return;
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    // Submit
    const sameDay = startDate === endDate;
    const dateTime = `${formatDate(startDate)}${sameDay ? "" : ` – ${formatDate(endDate)}`} · ${formatTime(startTime)} – ${formatTime(endTime)}`;
    const payload = {
      serviceName,
      description: description.trim(),
      budget: `₦${budget}`,
      location: location.trim().replace(/, Nigeria$/, ""),
      dateTime,
    };

    if (!isAuthenticated) {
      // Guests get to the last step of the request but can't submit it
      // without an account — the draft is stashed and submitted right
      // after signup.
      setPendingDraft(payload);
      setShowAuthModal(true);
      return;
    }

    const id = addRequest({ ...payload, customerName });
    setSubmittedId(id);
  };

  const goToSignUp = () => {
    setShowAuthModal(false);
    router.push("/signup");
  };

  const goToLogin = () => {
    setShowAuthModal(false);
    router.push("/login");
  };

  const handleBack = () => {
    if (step === 0) router.back();
    else setStep(step - 1);
  };

  /* ── Submitted success (mobile "Request Submitted!" screen) ── */
  if (submittedId) {
    return (
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-6 py-10 text-center">
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.4 }}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-[#86d845]"
        >
          <Check className="h-12 w-12 text-white" strokeWidth={3} />
        </motion.span>
        <div>
          <h1 className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">
            Request Submitted!
          </h1>
          <p className="mt-2 text-lg font-medium text-[#ef8c37]">{serviceName}</p>
        </div>

        <div className="w-full rounded-2xl bg-[#f6f7fa] p-6 text-left">
          <p className="text-base font-semibold text-[#0a1429]">What happens next?</p>
          <div className="mt-4 flex flex-col gap-4">
            {[
              "Vendors in your area are notified",
              "Vendors review and send you quotes",
              "Compare quotes and choose the best one",
            ].map((text, i) => (
              <div key={text} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-base text-[#6c727f]">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
          <button
            onClick={() => router.push(requestsHref)}
            className="h-13 w-full rounded-2xl bg-[#86d845] px-6 py-3.5 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            View My Requests
          </button>
          <Link
            href={homeHref}
            className="py-2 text-base font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleBack}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6f7fa] text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-95"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">Request</h1>
      </div>

      {/* Progress */}
      <div className="flex gap-3">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex-1">
            <div
              className={cn(
                "h-2 rounded-full transition-colors duration-300",
                i <= step ? "bg-[#86d845]" : "bg-[#f0f1f5]"
              )}
            />
            <p
              className={cn(
                "mt-1.5 hidden text-xs font-medium sm:block",
                i <= step ? "text-[#5da919]" : "text-[#a9aeb8]"
              )}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-semibold leading-snug tracking-[-0.3px] text-[#0a1429]">
        Request for{" "}
        <span className="text-[#ef8c37] underline decoration-[#ef8c37] underline-offset-4">
          {serviceName}
        </span>
      </h2>

      {/* Step body */}
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex min-h-[260px] flex-col gap-5"
      >
        {step === 0 && (
          <div className="flex flex-col gap-2">
            <span className={fieldLabel}>
              Share details about request <span className="text-red-500">*</span>
            </span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
              rows={6}
              className="w-full resize-none rounded-3xl border border-[#ebebeb] bg-white p-5 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
            />
            <p className="text-sm leading-relaxed text-[#ef8c37]">
              This helps potential skilled workers to know more about what they are to get done
            </p>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <span className={fieldLabel}>Start date</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (!endDate || e.target.value > endDate) setEndDate(e.target.value);
                }}
                className={fieldInput}
              />
            </div>
            <div className="flex flex-col gap-2">
              <span className={fieldLabel}>End date</span>
              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => setEndDate(e.target.value)}
                className={fieldInput}
              />
            </div>
            <div className="flex flex-col gap-2">
              <span className={fieldLabel}>Start time</span>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className={fieldInput}
              />
            </div>
            <div className="flex flex-col gap-2">
              <span className={fieldLabel}>End time</span>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className={fieldInput}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-2">
            <span className={fieldLabel}>Budget</span>
            <div className="flex h-13 items-center gap-2 rounded-2xl border border-[#ebebeb] bg-white px-4 py-3.5 focus-within:border-[#86d845]">
              <span className="text-base font-medium text-[#6c727f]">₦</span>
              <input
                inputMode="numeric"
                value={budget}
                onChange={(e) => setBudget(formatBudgetInput(e.target.value))}
                placeholder="100,000"
                className="min-w-0 flex-1 bg-transparent text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8]"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="relative flex flex-col gap-2">
            <span className={fieldLabel}>Location</span>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onFocus={() => setLocationFocused(true)}
              onBlur={() => setTimeout(() => setLocationFocused(false), 150)}
              placeholder="Where do you stay?"
              className={fieldInput}
            />
            {locationFocused && citySuggestions.length > 0 && (
              <div className="absolute inset-x-0 top-full z-10 mt-1 overflow-hidden rounded-2xl border border-[#ebebeb] bg-white shadow-lg">
                {citySuggestions.map((city) => (
                  <button
                    key={city}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setLocation(city);
                      setLocationFocused(false);
                    }}
                    className="block w-full border-b border-[#f4f4f4] px-4 py-3 text-left text-base text-[#0a1429] transition-colors last:border-0 hover:bg-[#f6f7fa]"
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </motion.div>

      {/* Actions */}
      <div className="flex flex-col gap-3 pt-2">
        <button
          onClick={handleContinue}
          disabled={!canContinue}
          className={cn(
            "h-13 w-full rounded-2xl px-6 py-3.5 text-base font-medium transition-all",
            canContinue
              ? "bg-[#86d845] text-white hover:opacity-90 active:scale-[0.99]"
              : "cursor-not-allowed bg-[#f0f1f5] text-[#a9aeb8]"
          )}
        >
          {step === 3 ? "Submit Request" : "Continue"}
        </button>
        <button
          onClick={handleBack}
          className="h-13 w-full rounded-2xl bg-[#f6f7fa] px-6 py-3.5 text-base font-medium text-[#0a1429] transition-all hover:bg-[#ebebeb] active:scale-[0.99]"
        >
          Back
        </button>
      </div>

      <Modal open={showAuthModal} onClose={() => setShowAuthModal(false)} className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f4fbe6]">
          <UserPlus className="h-6 w-6 text-[#5da919]" />
        </span>
        <h2 className="mt-4 text-xl font-semibold tracking-[-0.24px] text-[#0a1429]">
          Sign in to submit your request
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#6c727f]">
          You need a Quote Request account to submit this request. Your details are saved, so
          sign up or log in and we&apos;ll send it right away.
        </p>
        <button
          onClick={goToSignUp}
          className="mt-6 h-13 w-full rounded-2xl bg-[#86d845] px-6 py-3.5 text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]"
        >
          Sign up
        </button>
        <button
          onClick={goToLogin}
          className="mt-3 h-13 w-full rounded-2xl border border-[#ebebeb] bg-white px-6 py-3.5 text-base font-medium text-[#0a1429] transition-all hover:bg-[#f6f7fa] active:scale-[0.99]"
        >
          I already have an account — Log in
        </button>
        <button
          onClick={() => setShowAuthModal(false)}
          className="mt-3 h-11 w-full text-sm font-medium text-[#6c727f] transition-colors hover:text-[#0a1429]"
        >
          Not now
        </button>
      </Modal>
    </div>
  );
}
