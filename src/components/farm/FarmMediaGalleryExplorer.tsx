"use client";

import {
  ChevronLeft,
  ChevronRight,
  Columns3,
  Expand,
  Film,
  LayoutGrid,
  List,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchBar } from "@/components/ui/SearchBar";
import {
  GALLERY_CATEGORY_LABELS,
  type FarmGalleryMediaItem,
  type GalleryCategoryCode,
} from "@/lib/farm/queries";

const ZOOM_STEPS = [1, 1.55, 2.2] as const;

export function FarmMediaGalleryExplorer({
  items,
  dataSource,
}: {
  items: FarmGalleryMediaItem[];
  dataSource: "database" | "illustrative-fallback";
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"masonry" | "grid" | "list">("masonry");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [zoomIdx, setZoomIdx] = useState(0);
  const [activeVideo, setActiveVideo] = useState<FarmGalleryMediaItem | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "ALL" && item.category !== selectedCategory) return false;
      if (q) {
        const hay = `${item.title} ${item.caption} ${GALLERY_CATEGORY_LABELS[item.category]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, selectedCategory, search]);

  const photoItems = useMemo(
    () => filteredItems.filter((i) => i.assetType === "IMAGE"),
    [filteredItems]
  );

  const activePhoto = activePhotoIndex !== null ? photoItems[activePhotoIndex] ?? null : null;
  const zoomScale = ZOOM_STEPS[zoomIdx] ?? 1;

  const goPrev = useCallback(() => {
    setZoomIdx(0);
    setActivePhotoIndex((prev) =>
      prev === null ? null : (prev - 1 + photoItems.length) % photoItems.length
    );
  }, [photoItems.length]);

  const goNext = useCallback(() => {
    setZoomIdx(0);
    setActivePhotoIndex((prev) => (prev === null ? null : (prev + 1) % photoItems.length));
  }, [photoItems.length]);

  useEffect(() => {
    if (activePhotoIndex === null && !activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePhotoIndex(null);
        setActiveVideo(null);
        setZoomIdx(0);
      } else if (activePhotoIndex !== null && e.key === "ArrowRight") {
        goNext();
      } else if (activePhotoIndex !== null && e.key === "ArrowLeft") {
        goPrev();
      } else if (activePhotoIndex !== null && (e.key === "+" || e.key === "=")) {
        setZoomIdx((z) => Math.min(ZOOM_STEPS.length - 1, z + 1));
      } else if (activePhotoIndex !== null && e.key === "-") {
        setZoomIdx((z) => Math.max(0, z - 1));
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhotoIndex, activeVideo, goNext, goPrev]);

  const openMediaItem = (item: FarmGalleryMediaItem) => {
    if (item.assetType === "VIDEO") {
      setActiveVideo(item);
      return;
    }
    const photoIdx = photoItems.findIndex((p) => p.id === item.id);
    if (photoIdx >= 0) {
      setZoomIdx(0);
      setActivePhotoIndex(photoIdx);
    }
  };

  const categoryKeys = Object.keys(GALLERY_CATEGORY_LABELS) as GalleryCategoryCode[];

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Farm Gallery Categories">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "ALL"}
          onClick={() => setSelectedCategory("ALL")}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
            selectedCategory === "ALL"
              ? "border-gold bg-gold text-obsidian"
              : "border-gold/25 bg-charcoal text-ivory-muted hover:border-gold/60 hover:text-ivory"
          }`}
        >
          <span>All Media</span>
          <span className="text-[10px] opacity-80">{items.length}</span>
        </button>

        {categoryKeys.map((catKey) => {
          const count = items.filter((i) => i.category === catKey).length;
          const active = selectedCategory === catKey;
          return (
            <button
              key={catKey}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(catKey)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                active
                  ? "border-gold bg-gold text-obsidian"
                  : "border-gold/25 bg-charcoal text-ivory-muted hover:border-gold/60 hover:text-ivory"
              }`}
            >
              <span>{GALLERY_CATEGORY_LABELS[catKey]}</span>
              <span className="text-[10px] opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Layout Mode Bar */}
      <div className="flex flex-col gap-3 rounded-md border border-gold/20 bg-charcoal/85 p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search farm photographs, livestock, packaging, or videos..."
          resultCount={filteredItems.length}
          className="max-w-md"
        />

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-xs text-ivory-muted">
            <strong className="text-ivory">{filteredItems.length}</strong> items
            {dataSource === "illustrative-fallback" ? " • Illustrative Preview" : ""}
          </span>

          <div
            role="group"
            aria-label="Gallery view mode"
            className="inline-flex rounded-sm border border-gold/25 bg-obsidian p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("masonry")}
              aria-label="Masonry view"
              aria-pressed={viewMode === "masonry"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-sm transition cursor-pointer ${
                viewMode === "masonry" ? "bg-gold text-obsidian" : "text-ivory-muted hover:text-ivory"
              }`}
            >
              <Columns3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-sm transition cursor-pointer ${
                viewMode === "grid" ? "bg-gold text-obsidian" : "text-ivory-muted hover:text-ivory"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-sm transition cursor-pointer ${
                viewMode === "list" ? "bg-gold text-obsidian" : "text-ivory-muted hover:text-ivory"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Media Display */}
      {filteredItems.length === 0 ? (
        <EmptyState
          title="No gallery items match your filter"
          description="Try selecting All Media or clearing your search query."
          action={
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setSelectedCategory("ALL");
                setSearch("");
              }}
            >
              Show All Media
            </Button>
          }
        />
      ) : viewMode === "list" ? (
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openMediaItem(item)}
              className="group flex w-full flex-col overflow-hidden rounded-md border border-gold/20 bg-charcoal text-left transition hover:border-gold/65 sm:flex-row cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 sm:w-56">
                <Image
                  src={item.thumbnailUrl}
                  alt={item.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, 224px"
                  className="object-cover"
                />
                {item.assetType === "VIDEO" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-obsidian/40">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-obsidian">
                      <Play className="ml-0.5 h-5 w-5" />
                    </span>
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-center p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={item.assetType === "VIDEO" ? "emerald" : "gold"}>
                    {GALLERY_CATEGORY_LABELS[item.category]}
                  </Badge>
                  {item.assetType === "VIDEO" && <Badge variant="neutral">Video</Badge>}
                </div>
                <h3 className="mt-2 font-serif text-xl text-ivory group-hover:text-gold">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-ivory-muted">{item.caption}</p>
                <p className="mt-2 text-[11px] text-ivory-subtle">{item.ownershipSource}</p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div
          className={
            viewMode === "masonry"
              ? "columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
              : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openMediaItem(item)}
              aria-label={`Open ${item.assetType === "VIDEO" ? "video" : "photo"}: ${item.title}`}
              className={`group relative block w-full break-inside-avoid overflow-hidden rounded-md border border-gold/20 bg-charcoal text-left shadow-[0_14px_38px_rgba(0,0,0,0.45)] transition hover:border-gold/65 focus-visible:outline-2 focus-visible:outline-gold cursor-pointer ${
                viewMode === "grid"
                  ? "aspect-[4/3]"
                  : idx % 3 === 0
                  ? "aspect-[4/3]"
                  : idx % 3 === 1
                  ? "aspect-[4/5]"
                  : "aspect-[16/11]"
              }`}
            >
              <Image
                src={item.thumbnailUrl}
                alt={item.altText}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent"
              />
              {item.assetType === "VIDEO" ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/70 bg-obsidian/80 text-gold shadow-[0_0_28px_rgba(214,182,110,0.3)] transition group-hover:scale-110 group-hover:bg-gold group-hover:text-obsidian">
                    <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
              ) : (
                <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-obsidian/70 text-gold opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">
                  {GALLERY_CATEGORY_LABELS[item.category]}
                </span>
                <h3 className="mt-1 font-serif text-xl text-ivory">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Photo Lightbox with Zoom, Swipe, Thumbnails & Keyboard */}
      {activePhoto && activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen gallery: ${activePhoto.title}`}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || photoItems.length <= 1) return;
            const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 45) {
              if (delta > 0) goPrev();
              else goNext();
            }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian/96 p-4 backdrop-blur-xl sm:p-6"
        >
          <div className="fixed right-4 top-4 z-20 flex items-center gap-2 sm:right-6 sm:top-6">
            <button
              type="button"
              onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
              disabled={zoomIdx === 0}
              aria-label="Zoom out"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory hover:text-gold disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomIdx((z) => Math.min(ZOOM_STEPS.length - 1, z + 1))}
              disabled={zoomIdx === ZOOM_STEPS.length - 1}
              aria-label="Zoom in"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory hover:text-gold disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePhotoIndex(null);
                setZoomIdx(0);
              }}
              aria-label="Close fullscreen lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory hover:text-gold cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {photoItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="fixed left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal/90 text-gold hover:bg-gold hover:text-obsidian sm:inline-flex cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="fixed right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal/90 text-gold hover:bg-gold hover:text-obsidian sm:inline-flex cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="relative h-[62vh] w-full max-w-5xl overflow-hidden rounded-md border border-gold/25 bg-charcoal">
            <Image
              src={activePhoto.url}
              alt={activePhoto.altText}
              fill
              sizes="90vw"
              style={{ transform: `scale(${zoomScale})` }}
              className="object-contain transition-transform duration-300"
            />
          </div>

          <div className="mt-4 flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <p className="font-serif text-lg text-ivory">{activePhoto.title}</p>
              <p className="text-ivory-muted">{activePhoto.caption}</p>
            </div>
            <span className="text-gold">
              {activePhotoIndex + 1} / {photoItems.length} • Zoom {Math.round(zoomScale * 100)}%
            </span>
          </div>

          {/* Thumbnail Rail */}
          <div className="mt-3 flex max-w-5xl gap-2 overflow-x-auto pb-1">
            {photoItems.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActivePhotoIndex(idx);
                  setZoomIdx(0);
                }}
                aria-label={`Jump to ${p.title}`}
                className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-sm border transition cursor-pointer ${
                  idx === activePhotoIndex ? "border-gold" : "border-gold/20 opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={p.thumbnailUrl} alt={p.altText} fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cinematic Video Player Modal (Click-to-Play, Zero Autoplay Sound) */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Video player: ${activeVideo.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/94 p-4 backdrop-blur-xl sm:p-8"
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-md border border-gold/35 bg-charcoal shadow-2xl">
            <div className="flex items-center justify-between border-b border-gold/15 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Film className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-serif text-xl text-ivory">{activeVideo.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-ivory-muted hover:text-ivory cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-obsidian">
              {activeVideo.url ? (
                <video
                  src={activeVideo.url}
                  poster={activeVideo.thumbnailUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full"
                >
                  {activeVideo.captionsUrl && (
                    <track kind="captions" src={activeVideo.captionsUrl} label="English" />
                  )}
                </video>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <Image
                    src={activeVideo.thumbnailUrl}
                    alt={activeVideo.altText}
                    fill
                    sizes="900px"
                    className="object-cover opacity-30"
                  />
                  <div className="relative z-10 max-w-md space-y-3 rounded-md border border-gold/30 bg-obsidian/88 p-6 backdrop-blur-md">
                    <Badge variant="gold" showDot>
                      Prepared Video Slot
                    </Badge>
                    <h3 className="font-serif text-2xl text-ivory">
                      Awaiting Authorized Farm Video Upload
                    </h3>
                    <p className="text-xs leading-relaxed text-ivory-muted">
                      This responsive HTML5 video player supports MP4/WebM farm footage, caption
                      tracks, and fullscreen playback once uploaded via the Farm Media Admin API.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs text-ivory-muted">
              <span>{activeVideo.caption}</span>
              <span className="text-ivory-subtle">{activeVideo.ownershipSource}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
