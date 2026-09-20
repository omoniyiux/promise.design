"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import AuthShell from "@/components/layout/AuthShell";
import Button from "@/components/primitives/Button";
import RightRegular from "@/assets/icons/right_regular.svg";

export default function OnboardingPage() {
  const router = useRouter();

  return (
    <AuthShell>
      <div className="flex flex-col gap-5">
        <Image
          src="/images/logo-full.png"
          alt="Quote Request"
          width={182}
          height={96}
          className="h-10 w-auto self-start"
        />
        <h1 className="text-3xl font-normal leading-[1.4] tracking-tight text-black">
          Create an account to start requesting or responding to jobs
        </h1>
        <button
          onClick={() => router.push("/consumer")}
          className="flex items-center gap-2 self-start text-left"
        >
          <span className="text-xl font-medium leading-[1.4] text-brand-green-600">
            Continue as guest
          </span>
          <RightRegular width={24} height={24} className="text-brand-green-600" />
        </button>
      </div>

      <div className="mt-12 flex flex-col gap-4">
        <Button label="Log In" variant="primary-orange" onPress={() => router.push("/login")} />
        <Button label="Sign Up" variant="primary-green" onPress={() => router.push("/role-selector")} />
      </div>
    </AuthShell>
  );
}
