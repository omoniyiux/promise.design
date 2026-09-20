"use client";

import { useState } from "react";
import EyeGroup from "@/assets/icons/eye_group.svg";
import { cn } from "@/lib/utils";

export type InputVariant = "default" | "error";

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string;
  onChangeText?: (text: string) => void;
  variant?: InputVariant;
  isPassword?: boolean;
  rightSvgIcon?: React.ReactNode;
}

export default function Input({
  placeholder,
  value,
  onChangeText,
  variant = "default",
  isPassword = false,
  rightSvgIcon,
  ...rest
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isError = variant === "error";

  return (
    <div
      className={cn(
        "flex h-[47px] items-center justify-between gap-2 rounded-3xl border bg-white px-3.5",
        isError ? "border-red-600" : "border-brand-gray-100"
      )}
    >
      <input
        {...rest}
        type={isPassword && !showPassword ? "password" : "text"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChangeText?.(e.target.value)}
        autoCapitalize="none"
        className={cn(
          "min-w-0 flex-1 bg-transparent text-sm leading-tight outline-none placeholder:text-black",
          isError ? "text-red-600 placeholder:text-red-600" : "text-black"
        )}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          className="shrink-0 p-2 -m-2"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          <EyeGroup width={16} height={16} />
        </button>
      )}
      {!isPassword && rightSvgIcon}
    </div>
  );
}
