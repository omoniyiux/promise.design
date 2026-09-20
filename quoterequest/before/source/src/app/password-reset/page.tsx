"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/layout/AuthShell";
import FormField from "@/components/primitives/FormField";
import Input from "@/components/primitives/Input";
import ArrowLeftLine from "@/assets/icons/arrow_left_line.svg";
import MailIcon from "@/assets/icons/mail_fill.svg";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Step = "email" | "confirmation";

export default function PasswordResetPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);

  const handleSend = () => {
    if (!email.trim() || !EMAIL_REGEX.test(email)) {
      setEmailError(true);
      return;
    }
    setEmailError(false);
    setStep("confirmation");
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

      {step === "email" ? (
        <>
          <h1 className="text-3xl font-semibold text-black">Forgot your password?</h1>
          <p className="mt-2 text-sm leading-relaxed text-brand-gray-500">
            Enter your email and we&apos;ll send you a reset link
          </p>

          <div className="mt-6">
            <FormField label="EMAIL ADDRESS">
              <Input
                placeholder="Enter your email"
                value={email}
                onChangeText={(t) => {
                  setEmail(t);
                  setEmailError(false);
                }}
                variant={emailError ? "error" : "default"}
              />
            </FormField>
          </div>

          <button
            onClick={handleSend}
            className="mt-8 h-12 w-full rounded-3xl border-b border-brand-green-400 bg-brand-green-500 text-sm font-semibold text-white transition-colors hover:bg-brand-green-600"
          >
            Send reset link
          </button>
        </>
      ) : (
        <div className="flex flex-col items-center text-center">
          <MailIcon width={48} height={48} className="text-brand-green-500" />
          <h1 className="mt-4 text-3xl font-semibold text-black">Check your inbox</h1>
          <p className="mt-3 text-sm leading-relaxed text-brand-gray-500">
            We sent a password reset link to
            <br />
            <span className="font-semibold text-black">{email}</span>
          </p>
          <button onClick={handleSend} className="mt-3 text-sm text-brand-gray-500">
            Didn&apos;t receive it?{" "}
            <span className="font-semibold text-brand-green-600">Resend</span>
          </button>

          <div className="mt-10 flex w-full flex-col gap-3">
            <button
              onClick={() => router.push("/login")}
              className="h-12 w-full rounded-3xl border-b border-brand-green-400 bg-brand-green-500 text-sm font-semibold text-white transition-colors hover:bg-brand-green-600"
            >
              Back to Login
            </button>
            <button className="py-2 text-sm font-medium text-brand-gray-500">Open email app</button>
          </div>
        </div>
      )}
    </AuthShell>
  );
}
