import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-[0.04em]",
  {
    variants: {
      variant: {
        emerald: "border-emerald/60 bg-emerald/20 text-ivory",
        gold: "border-gold/55 bg-gold/15 text-gold-light",
        neutral: "border-ivory/20 bg-white/5 text-ivory-muted",
        unavailable: "border-red-400/40 bg-red-950/50 text-red-200",
      },
    },
    defaultVariants: {
      variant: "gold",
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  showDot?: boolean;
}

export function Badge({ className, variant, showDot = false, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {showDot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "emerald" && "bg-emerald-light",
            variant === "gold" && "bg-gold",
            variant === "neutral" && "bg-ivory-muted",
            variant === "unavailable" && "bg-red-400"
          )}
        />
      )}
      {children}
    </span>
  );
}
