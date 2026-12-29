"use client";

import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Modal({ open, onClose, title, subtitle, description, children, className }: ModalProps) {
  const effectiveSubtitle = subtitle ?? description;
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ranja-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
      />
      <div
        className={cn(
          "relative z-10 w-full max-w-xl overflow-hidden rounded-md border border-gold/35 bg-charcoal shadow-[0_28px_80px_rgba(0,0,0,0.75)]",
          className
        )}
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="flex items-start justify-between gap-4 border-b border-gold/15 px-6 py-5">
          <div>
            <h2 id="ranja-modal-title" className="font-serif text-2xl text-ivory">
              {title}
            </h2>
            {effectiveSubtitle && <p className="mt-1 text-sm text-ivory-muted">{effectiveSubtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-ivory-muted transition hover:bg-white/5 hover:text-ivory focus-visible:outline-2 focus-visible:outline-gold"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}
