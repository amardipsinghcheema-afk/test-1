import { AlertTriangle, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  variant?: "empty" | "error";
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  variant = "empty",
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const Icon = variant === "error" ? AlertTriangle : Sparkles;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-md border border-gold/20 bg-charcoal/80 px-6 py-14 text-center",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-obsidian text-gold">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl text-ivory">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
