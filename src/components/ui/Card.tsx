import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-[rgba(214,182,110,0.2)] bg-charcoal shadow-[0_18px_48px_rgba(0,0,0,0.45)]",
        interactive &&
          "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold/65 hover:shadow-[0_0_30px_rgba(214,182,110,0.16)]",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pb-3", className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-3", className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center justify-between gap-3 border-t border-gold/15 p-6 pt-4", className)}
      {...props}
    />
  );
}
