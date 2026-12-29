"use client";

import {
  Compass,
  Expand,
  Info,
  MapPin,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import type { VirtualTourZoneItem } from "@/lib/farm/queries";

const Illustrative3DFarmCanvas = dynamic(
  () => import("@/components/farm/Illustrative3DFarmCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-obsidian">
        <div className="space-y-2 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
          <p className="text-xs tracking-[0.2em] text-gold uppercase">
            Preparing Virtual Farm Environment
          </p>
        </div>
      </div>
    ),
  }
);

class TourWebGLGuard extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function VirtualFarmTourExperience({ zones }: { zones: VirtualTourZoneItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlug, setActiveSlug] = useState(zones[0]?.slug ?? "farm-entrance");
  const [zoomLevel, setZoomLevel] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglReady, setWebglReady] = useState(false);
  const [staticFallbackMode, setStaticFallbackMode] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [activePopover, setActivePopover] = useState<
    VirtualTourZoneItem["hotspots"][number] | null
  >(null);

  const activeZone = zones.find((z) => z.slug === activeSlug) ?? zones[0]!;

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const ok = Boolean(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
      setWebglReady(ok);
      if (!ok) setStaticFallbackMode(true);
    } catch {
      setWebglReady(false);
      setStaticFallbackMode(true);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreen]);

  const staticPreview = (
    <div className="relative h-full w-full bg-obsidian">
      <Image
        src={activeZone.previewImageUrl}
        alt={activeZone.nameEn}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/30" />
      <div className="absolute bottom-5 left-5 right-5 rounded-md border border-gold/30 bg-obsidian/85 p-4 backdrop-blur-md">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
          Static Viewpoint Preview
        </p>
        <p className="mt-1 font-serif text-xl text-ivory">{activeZone.nameEn}</p>
        <p className="mt-1 text-xs text-ivory-muted">{activeZone.descriptionEn}</p>
      </div>
    </div>
  );

  const handleSelectHotspot = (hs: VirtualTourZoneItem["hotspots"][number]) => {
    setActivePopover(hs);
  };

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Mandatory Artistic Visualization Disclosure Banner (Section 9 & 11) */}
      <div className="flex items-start gap-3 rounded-md border border-gold/35 bg-charcoal/90 p-5 text-sm text-ivory-muted">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
        <p>
          <strong className="text-ivory">
            {activeZone.panoramaUrl
              ? "360° Verified Farm Panorama Active:"
              : "Artistic Brand Visualization Notice:"}
          </strong>{" "}
          {activeZone.panoramaUrl
            ? "Viewing verified 360° panoramic photography of Ranja Dairy Farmer."
            : "Actual 360° farm panoramas from Ranjeetpur have not been uploaded yet. This interactive 3D sunrise farm scene is an original artistic visualization designed for navigation preview—it is not presented as a 1:1 physical scan of the farm."}
        </p>
      </div>

      {/* Viewpoint Navigation Chips */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Virtual Farm Tour Locations">
        {zones.map((zone) => {
          const active = zone.slug === activeZone.slug;
          return (
            <button
              key={zone.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveSlug(zone.slug);
                setActivePopover(null);
                setZoomLevel(1);
              }}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                active
                  ? "border-gold bg-gold text-obsidian shadow-[0_6px_20px_rgba(214,182,110,0.3)]"
                  : "border-gold/25 bg-charcoal text-ivory-muted hover:border-gold/60 hover:text-ivory"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{zone.nameEn}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive 360° / 3D Viewport */}
      <div className="overflow-hidden rounded-md border border-gold/30 bg-obsidian shadow-[0_28px_80px_rgba(0,0,0,0.7)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 bg-charcoal/90 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="gold" showDot>
              <Compass className="h-3 w-3" aria-hidden="true" />
              {activeZone.nameEn}
            </Badge>
            <span lang="pa" className="font-punjabi text-xs text-gold-light">
              {activeZone.namePa}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {webglReady && (
              <button
                type="button"
                onClick={() => setStaticFallbackMode((s) => !s)}
                className="text-xs text-gold underline-offset-4 hover:underline cursor-pointer"
              >
                {staticFallbackMode ? "Launch 3D Tour" : "Static Photo Mode"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              aria-label="Open fullscreen virtual tour"
              className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-gold/40 bg-obsidian px-2.5 text-xs text-gold hover:bg-gold hover:text-obsidian cursor-pointer"
            >
              <Expand className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>

        <div className="relative h-[420px] w-full sm:h-[520px]">
          {!staticFallbackMode && webglReady ? (
            <TourWebGLGuard fallback={staticPreview}>
              <Illustrative3DFarmCanvas
                activeZone={activeZone}
                zoomLevel={zoomLevel}
                resetSignal={resetSignal}
                isInView={isInView}
                onSelectHotspot={handleSelectHotspot}
              />
            </TourWebGLGuard>
          ) : (
            staticPreview
          )}

          {/* Accessible Hotspot Controls Overlay (Synchronized with 3D Glowing Orbs) */}
          {activeZone.hotspots.length > 0 && (
            <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
              {activeZone.hotspots.map((hs) => (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => handleSelectHotspot(hs)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/75 bg-obsidian/90 px-3 py-1.5 text-[11px] font-medium text-gold shadow-[0_0_18px_rgba(214,182,110,0.3)] backdrop-blur-md transition hover:bg-gold hover:text-obsidian cursor-pointer"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-light" />
                  <span>{hs.titleEn}</span>
                </button>
              ))}
            </div>
          )}

          {/* Hotspot Info Popover */}
          {activePopover && (
            <div className="absolute bottom-4 left-4 right-4 z-20 max-w-md rounded-md border border-gold/45 bg-obsidian/94 p-4 shadow-2xl backdrop-blur-lg sm:right-auto">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-lg text-gold-light">{activePopover.titleEn}</h3>
                <button
                  type="button"
                  onClick={() => setActivePopover(null)}
                  aria-label="Close hotspot popover"
                  className="text-ivory-muted hover:text-ivory cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted">
                {activePopover.descriptionEn}
              </p>
              {activePopover.targetLocationSlug && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveSlug(activePopover.targetLocationSlug!);
                    setActivePopover(null);
                  }}
                  className="mt-3 text-xs font-medium text-gold underline-offset-4 hover:underline cursor-pointer"
                >
                  Move to Next Viewpoint →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Tour Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/15 bg-charcoal/90 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            {!staticFallbackMode && webglReady && (
              <>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>Zoom In</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                  <span>Zoom Out</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel(1);
                    setResetSignal((n) => n + 1);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset View</span>
                </button>
              </>
            )}
          </div>
          <span className="text-xs text-ivory-subtle">
            Drag to orbit 360° • Click glowing gold hotspots for details
          </span>
        </div>
      </div>

      {/* Active Zone Details & Next Action */}
      <Card>
        <CardContent className="flex flex-col justify-between gap-5 pt-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
              Current Viewpoint
            </p>
            <h2 className="font-serif text-2xl text-ivory">{activeZone.nameEn}</h2>
            <p className="text-sm leading-relaxed text-ivory-muted">{activeZone.descriptionEn}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/about#visit-enquiry">
              <Button variant="primary" size="md">
                Enquire for a Farm Visit
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="secondary" size="md">
                Farm Gallery
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Fullscreen Virtual Tour Overlay */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Virtual Farm Tour"
          className="fixed inset-0 z-50 flex flex-col bg-obsidian/96 p-4 backdrop-blur-xl sm:p-6"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                Virtual Farm Tour • {activeZone.nameEn}
              </p>
              <p className="text-xs text-ivory-muted">
                Artistic Brand Visualization — Drag to orbit 360°
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Exit fullscreen virtual tour"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory hover:text-gold cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex-1 overflow-hidden rounded-md border border-gold/30 bg-obsidian">
            {!staticFallbackMode && webglReady ? (
              <TourWebGLGuard fallback={staticPreview}>
                <Illustrative3DFarmCanvas
                  activeZone={activeZone}
                  zoomLevel={zoomLevel}
                  resetSignal={resetSignal}
                  isInView
                  onSelectHotspot={handleSelectHotspot}
                />
              </TourWebGLGuard>
            ) : (
              staticPreview
            )}
          </div>
        </div>
      )}
    </div>
  );
}
