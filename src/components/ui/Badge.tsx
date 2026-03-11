import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type BadgeVariant = "default" | "accent" | "positive" | "negative";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-stone-100 text-stone-600 border border-stone-200",
  accent: "bg-stone-800 text-white border border-stone-800",
  positive: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  negative: "bg-rose-50 text-rose-700 border border-rose-200",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={twMerge(
        clsx(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
          variantClasses[variant],
          className
        )
      )}
    >
      {children}
    </span>
  );
}
