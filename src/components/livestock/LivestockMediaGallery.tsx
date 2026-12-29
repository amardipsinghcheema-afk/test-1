"use client";

import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import type { AnimalGalleryImage } from "@/lib/livestock/queries";

export interface LivestockMediaGalleryProps {
  images: AnimalGalleryImage[];
  animalName: string;
  isIllustrative?: boolean;
}

const ZOOM_STEPS = [1, 1.6, 2.25] as const;

/**
 * Interactive Livestock Media Gallery supporting multi-angle thumbnails,
 * fullscreen lightbox, multi-level zoom, touch swipe gestures, and full
 * keyboard navigation (ArrowLeft, ArrowRight, Escape, +, -).
 */
export function LivestockMediaGallery({
  images,
  animalName,
  isIllustrative = false,
}: LivestockMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomIdx, setZoomIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const safeImages = images.length > 0 ? images : [];
  const activeImage = safeImages[activeIndex] ?? safeImages[0];
  const zoomScale = ZOOM_STEPS[zoomIdx] ?? 1;

  const goPrev = useCallback(() => {
    setZoomIdx(0);
    setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  }, [safeImages.length]);

  const goNext = useCallback(() => {
    setZoomIdx(0);
    setActiveIndex((prev) => (prev + 1) % safeImages.length);
  }, [safeImages.length]);

  const zoomIn = useCallback(() => {
    setZoomIdx((prev) => Math.min(ZOOM_STEPS.length - 1, prev + 1));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomIdx((prev) => Math.max(0, prev - 1));
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
        setZoomIdx(0);
      } else if (event.key === "ArrowRight") {
        goNext();
      } else if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "+" || event.key === "=") {
        zoomIn();
      } else if (event.key === "-") {
        zoomOut();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, goNext, goPrev, zoomIn, zoomOut]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null || safeImages.length <= 1) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  if (!activeImage) return null;

  return (
    <div className="space-y-4">
      {/* Primary Interactive Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group relative aspect-[4/3] w-full overflow-hidden rounded-md border border-gold/30 bg-obsidian shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
      >
        <Image
          src={activeImage.url}
          alt={activeImage.altText}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          style={{ transform: `scale(${zoomScale})` }}
          className="object-cover transition-transform duration-500 ease-out"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20"
        />

        {isIllustrative && (
          <div className="absolute left-4 top-4 z-10">
            <Badge variant="neutral">Illustrative Visual — Pending Farm Photography</Badge>
          </div>
        )}

        {/* Top-right Zoom & Fullscreen Controls */}
        <div className="absolute right-3.5 top-3.5 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoomIdx === 0}
            aria-label="Zoom out animal photograph"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/35 bg-obsidian/80 text-ivory backdrop-blur-sm transition hover:border-gold hover:text-gold disabled:opacity-40 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoomIdx === ZOOM_STEPS.length - 1}
            aria-label="Zoom in animal photograph"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/35 bg-obsidian/80 text-ivory backdrop-blur-sm transition hover:border-gold hover:text-gold disabled:opacity-40 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open fullscreen gallery for ${animalName}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/45 bg-obsidian/85 px-3 text-xs font-medium text-gold backdrop-blur-sm transition hover:bg-gold hover:text-obsidian cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
        </div>

        {/* Previous / Next Arrows */}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/75 text-gold backdrop-blur-sm transition hover:bg-gold hover:text-obsidian cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/75 text-gold backdrop-blur-sm transition hover:bg-gold hover:text-obsidian cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Caption & Slide Indicator */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 px-4 py-3 text-xs">
          <span className="truncate text-ivory-muted">
            {activeImage.caption || activeImage.altText}
          </span>
          <span className="shrink-0 rounded-full border border-gold/30 bg-obsidian/75 px-2.5 py-0.5 text-[11px] text-gold">
            {activeIndex + 1} / {safeImages.length}
          </span>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {safeImages.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setZoomIdx(0);
                }}
                aria-label={`View angle ${idx + 1}: ${img.caption || img.altText}`}
                aria-current={isSelected ? "true" : undefined}
                className={`relative aspect-[4/3] overflow-hidden rounded-sm border transition cursor-pointer ${
                  isSelected
                    ? "border-gold ring-1 ring-gold/60"
                    : "border-gold/20 opacity-70 hover:border-gold/55 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.url}
                  alt={img.altText}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Keyboard-Accessible Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen photograph gallery for ${animalName}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian/95 p-4 backdrop-blur-xl sm:p-8"
        >
          <div className="fixed right-4 top-4 z-20 flex items-center gap-2 sm:right-6 sm:top-6">
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoomIdx === 0}
              aria-label="Zoom out"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory transition hover:border-gold hover:text-gold disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={zoomIn}
              disabled={zoomIdx === ZOOM_STEPS.length - 1}
              aria-label="Zoom in"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory transition hover:border-gold hover:text-gold disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setLightboxOpen(false);
                setZoomIdx(0);
              }}
              aria-label="Close fullscreen gallery"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory transition hover:border-gold hover:text-gold cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {safeImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="fixed left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal/90 text-gold transition hover:bg-gold hover:text-obsidian sm:inline-flex cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="fixed right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal/90 text-gold transition hover:bg-gold hover:text-obsidian sm:inline-flex cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="relative h-[68vh] w-full max-w-5xl overflow-hidden rounded-md border border-gold/25 bg-charcoal">
            <Image
              src={activeImage.url}
              alt={activeImage.altText}
              fill
              sizes="90vw"
              style={{ transform: `scale(${zoomScale})` }}
              className="object-contain transition-transform duration-300"
            />
          </div>

          <div className="mt-4 flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 text-xs text-ivory-muted">
            <span>{activeImage.caption || activeImage.altText}</span>
            <span className="text-gold">
              Zoom {Math.round(zoomScale * 100)}% • Slide {activeIndex + 1} of {safeImages.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
