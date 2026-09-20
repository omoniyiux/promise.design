"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import AuthShell from "@/components/layout/AuthShell";
import FormField from "@/components/primitives/FormField";
import Input from "@/components/primitives/Input";
import ErrorBanner from "@/components/primitives/ErrorBanner";
import ArrowLeftLine from "@/assets/icons/arrow_left_line.svg";
import { useVendorStore, getActiveBusiness } from "@/store/useVendorStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { useConsumerStore } from "@/store/useConsumerStore";
import { usePendingRequestStore } from "@/store/usePendingRequestStore";
import { cn } from "@/lib/utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"consumer" | "vendor">("consumer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  const clearError = (key: string) => setFieldErrors((e) => ({ ...e, [key]: false }));

  const handleLogin = () => {
    const fe: Record<string, boolean> = {};
    let msg = "";
    if (!email.trim()) fe.email = true;
    else if (!EMAIL_REGEX.test(email)) {
      fe.email = true;
      msg = "Please enter a valid email";
    }
    if (!password.trim()) fe.password = true;
    if (Object.keys(fe).length > 0) {
      setFieldErrors(fe);
      setError(msg || "Email and password are required");
      return;
    }
    setError("");
    setFieldErrors({});

    if (role === "vendor") {
      const store = useVendorStore.getState();
      const activeBiz = getActiveBusiness();
      if (activeBiz && !activeBiz.verificationDeadline) {
        const d = new Date();
        d.setDate(d.getDate() + 14);
        store.setVerificationDeadline(d.toISOString());
      }
      useAuthStore.getState().signIn("vendor");
      router.push("/dashboard");
    } else {
      useAuthStore.getState().signIn("consumer");
      // If login was triggered from the last step of the guest quote
      // request wizard, submit that draft now that we're signed in.
      const pending = usePendingRequestStore.getState();
      if (pending.draft) {
        const displayName = useConsumerStore.getState().profile.displayName || "Promise";
        useConsumerRequestsStore.getState().addRequest({
          ...pending.draft,
          customerName: displayName,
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

      <h1 className="text-3xl font-semibold text-black">Log in</h1>
      <p className="mt-2 text-sm text-brand-gray-500">
        Welcome back — log in to manage your requests or your business.
      </p>

      <AnimatePresence>
        {error && (
          <div className="mt-4">
            <ErrorBanner key={error} message={error} onDismiss={() => setError("")} />
          </div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex gap-[3px] rounded-3xl border border-brand-gray-100 bg-brand-gray-50 p-[3px]">
        <button
          onClick={() => setRole("consumer")}
          className={cn(
            "flex-1 rounded-3xl py-2.5 text-sm font-medium transition-colors",
            role === "consumer"
              ? "bg-white font-semibold text-black shadow-sm"
              : "text-brand-gray-500"
          )}
        >
          Consumer
        </button>
        <button
          onClick={() => setRole("vendor")}
          className={cn(
            "flex-1 rounded-3xl py-2.5 text-sm font-medium transition-colors",
            role === "vendor"
              ? "bg-white font-semibold text-black shadow-sm"
              : "text-brand-gray-500"
          )}
        >
          Vendor / Business
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-4">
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

        <button
          onClick={() => router.push("/password-reset")}
          className="self-end text-sm font-medium text-brand-green-600"
        >
          Forgot password?
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <button
          onClick={handleLogin}
          className="h-12 rounded-3xl border-b border-brand-gray-50 bg-brand-orange-500 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-600"
        >
          Log In
        </button>
      </div>

      <p className="mt-8 text-center text-sm text-brand-gray-500">
        New here?{" "}
        <Link href="/signup" className="font-semibold text-brand-green-600 hover:text-brand-green-500">
          Create an account
        </Link>{" "}
        ·{" "}
        <Link href="/signup?role=vendor" className="font-semibold text-brand-green-600 hover:text-brand-green-500">
          Become a vendor
        </Link>
      </p>
    </AuthShell>
  );
}
