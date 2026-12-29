"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/cn";

export function LanguageSelector({ className }: { className?: string }) {
  const { locale, switchLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label="Language Selector — English or Punjabi"
      className={cn(
        "inline-flex items-center rounded-sm border border-gold/35 bg-charcoal/90 p-0.5 text-xs shadow-sm",
        className
      )}
    >
      <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-gold sm:inline-block" aria-hidden="true" />
      <button
        type="button"
        onClick={() => switchLocale("en")}
        aria-pressed={locale === "en"}
        lang="en"
        className={cn(
          "rounded-xs px-2.5 py-1.5 font-sans text-xs font-medium transition-colors cursor-pointer",
          locale === "en"
            ? "bg-gold text-obsidian shadow-xs"
            : "text-ivory-muted hover:text-ivory"
        )}
      >
        English
      </button>
      <span aria-hidden="true" className="px-0.5 text-gold/40 select-none">
        |
      </span>
      <button
        type="button"
        onClick={() => switchLocale("pa")}
        aria-pressed={locale === "pa"}
        lang="pa"
        className={cn(
          "rounded-xs px-2.5 py-1.5 font-punjabi text-xs font-medium transition-colors cursor-pointer",
          locale === "pa"
            ? "bg-gold text-obsidian shadow-xs"
            : "text-ivory-muted hover:text-ivory"
        )}
      >
        ਪੰਜਾਬੀ
      </button>
    </div>
  );
}
