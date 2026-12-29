"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomepageGalleryItem } from "@/lib/homepage/getHomepageData";
import { fadeUpLuxury, staggerContainer } from "@/lib/motion";

export interface FarmGalleryPreviewProps {
  items: HomepageGalleryItem[];
}

export function FarmGalleryPreview({ items }: FarmGalleryPreviewProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="farm-gallery"
      aria-label="Farm Gallery Preview"
      className="border-b border-gold/15 bg-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Visual Chronicle"
            title="Farm Gallery Preview"
            subtitle="Explore glimpses of dairy cows, buffaloes, morning landscapes, farm grounds, and natural glass dairy presentations. Full photography galleries and the virtual farm tour launch in Phase 7."
          />

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/gallery">
              <Button variant="secondary" size="md">
                <span>View Gallery</span>
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/virtual-tour">
              <Button variant="primary" size="md">
                <span>Virtual Farm Tour</span>
              </Button>
            </Link>
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item, idx) => (
            <motion.div key={item.id} variants={fadeUpLuxury}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Preview image: ${item.title}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md border border-gold/20 bg-charcoal text-left shadow-[0_14px_38px_rgba(0,0,0,0.45)] transition hover:border-gold/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-obsidian/20 to-transparent transition-opacity duration-300 group-hover:opacity-95"
                />
                {item.assetType === "VIDEO" ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/75 bg-obsidian/80 text-gold shadow-[0_0_24px_rgba(214,182,110,0.35)] transition group-hover:scale-110 group-hover:bg-gold group-hover:text-obsidian">
                      <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                ) : (
                  <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-obsidian/70 text-gold opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl text-ivory">{item.title}</h3>
                </div>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Interactive Accessible Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery preview"
            className="fixed right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory transition hover:border-gold hover:text-gold cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="fixed left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal/90 text-gold transition hover:bg-gold hover:text-obsidian sm:inline-flex cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="w-full max-w-4xl space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-gold/30 bg-charcoal">
              {activeItem.assetType === "VIDEO" ? (
                activeItem.videoUrl ? (
                  <video
                    src={activeItem.videoUrl}
                    poster={activeItem.imageUrl}
                    controls
                    playsInline
                    className="h-full w-full"
                  />
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center p-6 text-center">
                    <Image
                      src={activeItem.imageUrl}
                      alt={activeItem.imageAlt}
                      fill
                      sizes="900px"
                      className="object-cover opacity-30"
                    />
                    <div className="relative z-10 max-w-md space-y-2 rounded-md border border-gold/30 bg-obsidian/90 p-6">
                      <Badge variant="gold" showDot>
                        Featured Farm Video Slot
                      </Badge>
                      <p className="font-serif text-xl text-ivory">{activeItem.title}</p>
                      <p className="text-xs text-ivory-muted">
                        Ready for authorized farm video upload via the Phase 7 Media Management API (click-to-play, zero autoplay sound).
                      </p>
                    </div>
                  </div>
                )
              ) : (
                <Image
                  src={activeItem.imageUrl}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                  {activeItem.category}
                </p>
                <h3 className="font-serif text-2xl text-ivory">{activeItem.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                {activeItem.isIllustrative && (
                  <Badge variant="neutral">Illustrative Visual — Pending Farm Photos</Badge>
                )}
                <span className="text-xs text-ivory-subtle">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="fixed right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal/90 text-gold transition hover:bg-gold hover:text-obsidian sm:inline-flex cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
