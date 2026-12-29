"use client";

import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterBarProps {
  options: FilterOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  onReset?: () => void;
  showReset?: boolean;
  className?: string;
}

export function FilterBar({
  options,
  selectedValue,
  onSelect,
  onReset,
  showReset = false,
  className,
}: FilterBarProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)} role="group" aria-label="Filters">
      {options.map((opt) => {
        const active = opt.value === selectedValue;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSelect(opt.value)}
            aria-pressed={active}
            className={cn(
              "inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.06em] transition cursor-pointer",
              active
                ? "border-gold bg-gold text-obsidian shadow-[0_4px_16px_rgba(214,182,110,0.28)]"
                : "border-gold/25 bg-charcoal text-ivory-muted hover:border-gold/60 hover:text-ivory"
            )}
          >
            <span>{opt.label}</span>
            {typeof opt.count === "number" && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px]",
                  active ? "bg-obsidian/15 text-obsidian" : "bg-white/5 text-ivory-subtle"
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
      {showReset && onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 px-3 text-xs text-gold hover:text-gold-light cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      )}
    </div>
  );
}
