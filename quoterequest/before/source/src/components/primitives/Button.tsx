"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary-green" | "primary-orange" | "secondary" | "disabled";

interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  onPress?: () => void;
  className?: string;
  type?: "button" | "submit";
}

const variantClasses: Record<ButtonVariant, string> = {
  "primary-green": "bg-brand-green-500-alt border-brand-green-50 text-white",
  "primary-orange": "bg-brand-orange-500 border-brand-gray-50 text-white",
  secondary: "bg-brand-gray-50 border-brand-gray-50 text-black",
  disabled: "bg-brand-gray-50 border-brand-gray-50 text-brand-gray-200 cursor-not-allowed",
};

export default function Button({
  label,
  variant = "primary-green",
  onPress,
  className,
  type = "button",
}: ButtonProps) {
  const isDisabled = variant === "disabled";

  return (
    <motion.button
      type={type}
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      onClick={isDisabled ? undefined : onPress}
      disabled={isDisabled}
      className={cn(
        "h-11 rounded-3xl px-4 flex items-center justify-center border-b text-sm font-semibold leading-tight transition-colors",
        variantClasses[variant],
        className
      )}
    >
      {label}
    </motion.button>
  );
}
