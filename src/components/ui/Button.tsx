import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-medium tracking-[0.04em]",
    "transition-all duration-200 ease-out cursor-pointer",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
    "disabled:pointer-events-none disabled:opacity-45",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-gold text-obsidian hover:bg-gold-light active:scale-[0.99] shadow-[0_6px_24px_rgba(214,182,110,0.22)]",
        secondary:
          "border border-gold/60 bg-transparent text-ivory hover:border-gold hover:bg-gold/10",
        emerald:
          "bg-emerald text-ivory hover:bg-emerald-light active:scale-[0.99] shadow-[0_6px_22px_rgba(20,122,80,0.28)]",
        ghost: "bg-transparent text-ivory-muted hover:bg-white/5 hover:text-ivory",
        danger:
          "border border-red-500/40 bg-red-950/40 text-red-200 hover:bg-red-900/60",
      },
      size: {
        sm: "h-9 rounded-sm px-4 text-xs",
        md: "h-11 rounded-sm px-6 text-sm",
        lg: "h-12 rounded-sm px-8 text-sm sm:h-13 sm:text-base",
        pill: "h-10 rounded-full px-5 text-xs uppercase tracking-[0.12em]",
        icon: "h-11 w-11 rounded-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
