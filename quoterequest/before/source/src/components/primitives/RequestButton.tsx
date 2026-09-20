import { cn } from "@/lib/utils";

type RequestButtonVariant = "primary" | "disabled" | "secondary";

const variantClasses: Record<RequestButtonVariant, string> = {
  primary: "bg-brand-green-500 border-brand-green-400 text-white",
  disabled: "bg-brand-gray-50 border-brand-gray-50 text-brand-gray-200 cursor-not-allowed",
  secondary: "bg-brand-gray-50 border-brand-gray-50 text-black",
};

export default function RequestButton({
  label,
  variant = "primary",
  onPress,
}: {
  label: string;
  variant?: RequestButtonVariant;
  onPress?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={variant === "disabled" ? undefined : onPress}
      disabled={variant === "disabled"}
      className={cn(
        "h-11 w-full rounded-[20px] border-b px-4 text-sm font-semibold leading-tight transition-colors",
        variantClasses[variant]
      )}
    >
      {label}
    </button>
  );
}
