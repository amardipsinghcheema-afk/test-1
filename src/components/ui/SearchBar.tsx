"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SearchBarProps {
  value: string;
  onChange: (nextValue: string) => void;
  placeholder?: string;
  resultCount?: number;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  resultCount,
  className,
}: SearchBarProps) {
  return (
    <div role="search" className={cn("relative w-full", className)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold/80"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-11 w-full rounded-sm border border-gold/25 bg-charcoal/95 pl-11 pr-10 text-sm text-ivory placeholder:text-ivory-subtle transition focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/60"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm text-ivory-muted hover:bg-white/10 hover:text-ivory"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      {typeof resultCount === "number" && (
        <span className="sr-only" aria-live="polite">
          {resultCount} matching results
        </span>
      )}
    </div>
  );
}
