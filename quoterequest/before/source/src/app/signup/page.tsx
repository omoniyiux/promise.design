"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import AuthShell from "@/components/layout/AuthShell";
import FormField from "@/components/primitives/FormField";
import Input from "@/components/primitives/Input";
import ErrorBanner from "@/components/primitives/ErrorBanner";
import ArrowLeftLine from "@/assets/icons/arrow_left_line.svg";
import { useConsumerStore } from "@/store/useConsumerStore";
import { useVendorStore } from "@/store/useVendorStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { usePendingRequestStore } from "@/store/usePendingRequestStore";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignUpContent() {
  const router = useRouter();
  const isVendor = useSearchParams().get("role") === "vendor";
  const setProfile = useConsumerStore((s) => s.setProfile);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  const clearError = (key: string) => setFieldErrors((e) => ({ ...e, [key]: false }));

  const handleSubmit = () => {
    const fe: Record<string, boolean> = {};
    let msg = "";
    if (!fullName.trim()) fe.fullName = true;
    if (!email.trim()) fe.email = true;
    else if (!EMAIL_REGEX.test(email)) {
      fe.email = true;
      msg = "Please enter a valid email";
    }
    if (!phone.trim()) fe.phone = true;
    if (!password.trim()) fe.password = true;
    else if (password.length < 8) {
      fe.password = true;
      msg = "Password must be at least 8 characters";
    }
    if (!confirmPassword.trim()) fe.confirmPassword = true;
    else if (password !== confirmPassword) {
      fe.confirmPassword = true;
      msg = "Passwords do not match";
    }
    if (Object.keys(fe).length > 0) {
      setFieldErrors(fe);
      setError(msg || "Please fill in all required fields");
      return;
    }
    setError("");
    setFieldErrors({});
    const code = referralCode.trim() || null;
    setProfile({
      displayName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      referredByCode: code,
    });
    if (isVendor) {
      useVendorStore.getState().setFirstName(fullName.trim().split(" ")[0] ?? "");
      useVendorStore.getState().setReferredByCode(code);
      useAuthStore.getState().signIn("vendor");
      // Vendors always see the pricing step next — they can pay now or skip
      // to the dashboard from there.
      router.push("/onboarding/plans");
    } else {
      useAuthStore.getState().signIn("consumer");
      // If this signup was triggered from the last step of the guest quote
      // request wizard, submit that draft now that the account exists.
      const pending = usePendingRequestStore.getState();
      if (pending.draft) {
        useConsumerRequestsStore.getState().addRequest({
          ...pending.draft,
          customerName: fullName.trim(),
        });
        pending.clearDraft();
      }
      router.push("/consumer");
    }
  };

  return (
    <AuthShell>
      <button
        onClick={() => router.back()}
        aria-label="Go back"
        className="mb-6 flex h-9 w-9 items-center justify-center self-start rounded-full border border-black/[0.08] bg-white shadow-sm"
      >
        <ArrowLeftLine width={20} height={20} className="text-black" />
      </button>

      <h1 className="text-3xl font-semibold text-black">
        {isVendor ? "List your business" : "Sign up"}
      </h1>
      <p className="mt-2 text-sm text-brand-gray-500">
        {isVendor
          ? "Create an account to list your business and receive matched quote requests."
          : "Create an account to post requests and get quotes from verified vendors."}
      </p>

      {error && (
        <div className="mt-4">
          <ErrorBanner key={error} message={error} onDismiss={() => setError("")} />
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4">
        <FormField label="FULL NAME">
          <Input
            placeholder="Enter full name"
            value={fullName}
            onChangeText={(t) => {
              setFullName(t);
              clearError("fullName");
            }}
            variant={fieldErrors.fullName ? "error" : "default"}
          />
        </FormField>
        <FormField label="EMAIL">
          <Input
            placeholder="Enter email"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              clearError("email");
            }}
            variant={fieldErrors.email ? "error" : "default"}
          />
        </FormField>
        <FormField label="PHONE NUMBER">
          <Input
            placeholder="Enter phone number"
            value={phone}
            onChangeText={(t) => {
              setPhone(t);
              clearError("phone");
            }}
            variant={fieldErrors.phone ? "error" : "default"}
          />
        </FormField>
        <FormField label="PASSWORD">
          <Input
            placeholder="Enter password"
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              clearError("password");
            }}
            isPassword
            variant={fieldErrors.password ? "error" : "default"}
          />
        </FormField>
        <FormField label="CONFIRM PASSWORD">
          <Input
            placeholder="Enter confirm password"
            value={confirmPassword}
            onChangeText={(t) => {
              setConfirmPassword(t);
              clearError("confirmPassword");
            }}
            isPassword
            variant={fieldErrors.confirmPassword ? "error" : "default"}
          />
        </FormField>
        <FormField label="REFERRAL CODE (OPTIONAL)">
          <Input
            placeholder="Enter referral code"
            value={referralCode}
            onChangeText={setReferralCode}
          />
        </FormField>
      </div>

      <button
        onClick={handleSubmit}
        className="mt-8 h-12 rounded-3xl border-b border-brand-green-50 bg-brand-green-500-alt text-sm font-semibold text-white transition-colors hover:bg-brand-green-600"
      >
        Get Started
      </button>

      <p className="mt-8 text-center text-sm text-brand-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-green-600 hover:text-brand-green-500">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUpContent />
    </Suspense>
  );
}
