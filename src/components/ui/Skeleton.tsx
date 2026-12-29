import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-sm bg-gradient-to-r from-charcoal via-gold/10 to-charcoal",
        className
      )}
      {...props}
    />
  );
}
