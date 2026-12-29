"use client";

import { useReducedMotion } from "framer-motion";
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Expand,
  Image as ImageIcon,
  Pause,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import type { CameraAnglePreset } from "@/components/products/three/DairyPackagingCanvas";
import { Badge } from "@/components/ui/Badge";
import {
  DAIRY_3D_ASSET_REGISTRY,
  detectAdaptive3DConfig,
  type Adaptive3DConfig,
  type DairyModel3DKey,
} from "@/lib/products/adaptive3D";
import type { PublicProductMedia } from "@/lib/products/queries";

const DairyPackagingCanvas = dynamic(
  () => import("@/components/products/three/DairyPackagingCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-obsidian">
        <div className="space-y-2 text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Loading Adaptive 3D Studio
          </p>
        </div>
      </div>
    ),
  }
);

class WebGLGuard extends Component<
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

export interface ProductStudioStageProps {
  productTitle: string;
  modelKey: DairyModel3DKey;
  liquidTintHex?: string;
  media: PublicProductMedia[];
  overrideImageUrl?: string | null;
}

const ZOOM_STEPS = [1, 1.55, 2.2] as const;

export function ProductStudioStage({
  productTitle,
  modelKey,
  liquidTintHex,
  media,
  overrideImageUrl,
}: ProductStudioStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [viewMode, setViewMode] = useState<"3d" | "gallery">("3d");
  const [activeModel, setActiveModel] = useState<DairyModel3DKey>(modelKey);
  const [anglePreset, setAnglePreset] = useState<CameraAnglePreset>("hero");
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom3D, setZoom3D] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglReady, setWebglReady] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [fullscreen3D, setFullscreen3D] = useState(false);
  const [adaptiveConfig, setAdaptiveConfig] = useState<Adaptive3DConfig>({
    tier: "standard",
    tierLabel: "Balanced Studio 3D",
    dpr: [1, 1.5],
    radialSegments: 44,
    enableEnvironment: true,
    enableContactShadows: true,
    defaultStaticOnMobile: false,
  });

  // Gallery state
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [imgZoomIdx, setImgZoomIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveModel(modelKey);
  }, [modelKey]);

  useEffect(() => {
    setAdaptiveConfig(detectAdaptive3DConfig());
    try {
      const c = document.createElement("canvas");
      const ok = Boolean(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
      setWebglReady(ok);
      if (!ok) setViewMode("gallery");
    } catch {
      setWebglReady(false);
      setViewMode("gallery");
    }
    if (prefersReducedMotion) setAutoRotate(false);
  }, [prefersReducedMotion]);

  // Off-screen 3D rendering suspension via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const galleryItems: PublicProductMedia[] = overrideImageUrl
    ? [
        {
          id: "variation-active",
          url: overrideImageUrl,
          altText: `${productTitle} selected packaging variation`,
          caption: "Selected Packaging Variation",
          mediaRole: "PACKAGING",
          isProposedConcept: true,
          isPrimary: true,
        },
        ...media.filter((m) => m.url !== overrideImageUrl),
      ]
    : media;

  const activeImage = galleryItems[activeImgIdx] ?? galleryItems[0];
  const imgZoomScale = ZOOM_STEPS[imgZoomIdx] ?? 1;
  const assetInfo = DAIRY_3D_ASSET_REGISTRY[activeModel];

  const goPrevImg = useCallback(() => {
    setImgZoomIdx(0);
    setActiveImgIdx((p) => (p - 1 + galleryItems.length) % galleryItems.length);
  }, [galleryItems.length]);

  const goNextImg = useCallback(() => {
    setImgZoomIdx(0);
    setActiveImgIdx((p) => (p + 1) % galleryItems.length);
  }, [galleryItems.length]);

  useEffect(() => {
    if (!lightboxOpen && !fullscreen3D) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setFullscreen3D(false);
        setImgZoomIdx(0);
      } else if (lightboxOpen && e.key === "ArrowRight") {
        goNextImg();
      } else if (lightboxOpen && e.key === "ArrowLeft") {
        goPrevImg();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, fullscreen3D, goNextImg, goPrevImg]);

  const staticFallback = activeImage ? (
    <div className="relative h-full w-full bg-obsidian">
      <Image
        src={activeImage.url}
        alt={activeImage.altText}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-contain p-4"
      />
    </div>
  ) : null;

  const render3DCanvas = (inModal = false) => (
    <WebGLGuard fallback={staticFallback}>
      <DairyPackagingCanvas
        modelKey={activeModel}
        productTitle={productTitle}
        liquidTintHex={liquidTintHex}
        autoRotate={autoRotate}
        zoomLevel={zoom3D}
        anglePreset={anglePreset}
        resetSignal={resetSignal}
        isInView={inModal ? true : isInView}
        adaptiveConfig={adaptiveConfig}
      />
    </WebGLGuard>
  );

  return (
    <div ref={containerRef} className="space-y-4">
      <div className="overflow-hidden rounded-md border border-gold/30 bg-obsidian shadow-[0_28px_80px_rgba(0,0,0,0.68)]">
        {/* Top Stage Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 bg-charcoal/90 px-4 py-3">
          <div className="flex items-center gap-1.5">
            {webglReady && (
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                aria-pressed={viewMode === "3d"}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  viewMode === "3d"
                    ? "bg-gold text-obsidian"
                    : "border border-gold/25 text-ivory-muted hover:text-ivory"
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>360° 3D Packaging</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              aria-pressed={viewMode === "gallery"}
              className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                viewMode === "gallery"
                  ? "bg-gold text-obsidian"
                  : "border border-gold/25 text-ivory-muted hover:text-ivory"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Photo Gallery ({galleryItems.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="neutral">
              {viewMode === "3d"
                ? adaptiveConfig.tierLabel
                : activeImage?.isProposedConcept
                ? "Proposed Packaging Concept"
                : "Verified Photograph"}
            </Badge>
          </div>
        </div>

        {/* Interactive Viewport */}
        {viewMode === "3d" && webglReady ? (
          <>
            <div className="relative h-[400px] w-full sm:h-[470px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(214,182,110,0.12),transparent_65%)]"
              />
              {render3DCanvas(false)}

              {/* Camera Angle Presets Overlay */}
              <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "hero", label: "45° Hero" },
                    { id: "front", label: "Front" },
                    { id: "side", label: "Side" },
                    { id: "top", label: "Top Lid" },
                  ] as const
                ).map((ang) => (
                  <button
                    key={ang.id}
                    type="button"
                    onClick={() => setAnglePreset(ang.id)}
                    aria-pressed={anglePreset === ang.id}
                    className={`rounded-sm px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm transition cursor-pointer ${
                      anglePreset === ang.id
                        ? "bg-gold text-obsidian"
                        : "border border-gold/30 bg-obsidian/75 text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    {ang.label}
                  </button>
                ))}
              </div>

              {/* Fullscreen 3D Trigger */}
              <button
                type="button"
                onClick={() => setFullscreen3D(true)}
                aria-label="Open fullscreen 3D packaging viewer"
                className="absolute right-3.5 top-3.5 z-10 inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/40 bg-obsidian/80 px-3 text-xs font-medium text-gold backdrop-blur-sm transition hover:bg-gold hover:text-obsidian cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Fullscreen 3D</span>
              </button>
            </div>

            {/* 3D Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/15 bg-charcoal/90 px-4 py-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom3D((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                  aria-label="Zoom in 3D packaging"
                  className="inline-flex h-9 items-center gap-1 rounded-sm border border-gold/30 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>Zoom In</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoom3D((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out 3D packaging"
                  className="inline-flex h-9 items-center gap-1 rounded-sm border border-gold/30 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                  <span>Zoom Out</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  aria-pressed={autoRotate}
                  className="inline-flex h-9 items-center gap-1 rounded-sm border border-gold/30 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
                >
                  {autoRotate ? <Pause className="h-3.5 w-3.5 text-gold" /> : <Play className="h-3.5 w-3.5 text-gold" />}
                  <span>{autoRotate ? "Pause" : "Rotate"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom3D(1);
                    setAnglePreset("hero");
                    setResetSignal((n) => n + 1);
                  }}
                  aria-label="Reset 3D camera"
                  className="inline-flex h-9 items-center gap-1 rounded-sm border border-gold/30 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Packaging Vessel Switcher (All 7 Formats Accessible) */}
              <select
                aria-label="Preview packaging concept model"
                value={activeModel}
                onChange={(e) => setActiveModel(e.target.value as DairyModel3DKey)}
                className="h-9 rounded-sm border border-gold/30 bg-obsidian px-2.5 text-xs text-gold focus:border-gold focus:outline-none"
              >
                {Object.values(DAIRY_3D_ASSET_REGISTRY).map((item) => (
                  <option key={item.key} value={item.key}>
                    3D Concept: {item.label}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          /* Interactive Studio Image Gallery */
          activeImage && (
            <div
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || galleryItems.length <= 1) return;
                const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) > 45) {
                  if (delta > 0) goPrevImg();
                  else goNextImg();
                }
              }}
              className="relative h-[400px] w-full overflow-hidden bg-obsidian sm:h-[470px]"
            >
              <Image
                src={activeImage.url}
                alt={activeImage.altText}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                style={{ transform: `scale(${imgZoomScale})` }}
                className="object-contain p-4 transition-transform duration-300"
              />

              <div className="absolute right-3.5 top-3.5 z-10 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setImgZoomIdx((z) => Math.max(0, z - 1))}
                  disabled={imgZoomIdx === 0}
                  aria-label="Zoom out product image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/35 bg-obsidian/80 text-ivory hover:text-gold disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setImgZoomIdx((z) => Math.min(ZOOM_STEPS.length - 1, z + 1))}
                  disabled={imgZoomIdx === ZOOM_STEPS.length - 1}
                  aria-label="Zoom in product image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/35 bg-obsidian/80 text-ivory hover:text-gold disabled:opacity-40 cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open fullscreen product gallery"
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/45 bg-obsidian/85 px-3 text-xs font-medium text-gold hover:bg-gold hover:text-obsidian cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </button>
              </div>

              {galleryItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevImg}
                    aria-label="Previous product photo"
                    className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-gold hover:bg-gold hover:text-obsidian cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextImg}
                    aria-label="Next product photo"
                    className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-gold hover:bg-gold hover:text-obsidian cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-obsidian/90 to-transparent px-4 py-3 text-xs text-ivory-muted">
                <span>{activeImage.caption || activeImage.altText}</span>
                <span className="text-gold">
                  {activeImgIdx + 1} / {galleryItems.length}
                </span>
              </div>
            </div>
          )
        )}
      </div>

      {/* Thumbnail Navigation Strip + Asset Provenance Note */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {galleryItems.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => {
                setViewMode("gallery");
                setActiveImgIdx(idx);
                setImgZoomIdx(0);
              }}
              aria-label={`View media ${idx + 1}: ${img.caption || img.altText}`}
              className={`relative h-16 w-20 overflow-hidden rounded-sm border bg-obsidian transition cursor-pointer ${
                viewMode === "gallery" && idx === activeImgIdx
                  ? "border-gold ring-1 ring-gold/60"
                  : "border-gold/20 opacity-75 hover:border-gold/60 hover:opacity-100"
              }`}
            >
              <Image src={img.url} alt={img.altText} fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
        <p className="text-[11px] text-ivory-subtle">
          {assetInfo.isProposedConcept
            ? `Concept Proposal • ${assetInfo.ownershipRecord}`
            : assetInfo.ownershipRecord}
        </p>
      </div>

      {/* Fullscreen 3D Modal */}
      {fullscreen3D && webglReady && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen 3D viewer for ${productTitle}`}
          className="fixed inset-0 z-50 flex flex-col bg-obsidian/96 p-4 backdrop-blur-xl sm:p-6"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                360° Fullscreen Packaging Concept
              </p>
              <h2 className="font-serif text-2xl text-ivory">{productTitle}</h2>
            </div>
            <button
              type="button"
              onClick={() => setFullscreen3D(false)}
              aria-label="Close fullscreen 3D viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory hover:border-gold hover:text-gold cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex-1 overflow-hidden rounded-md border border-gold/30 bg-obsidian">
            {render3DCanvas(true)}
          </div>
        </div>
      )}

      {/* Fullscreen Image Lightbox */}
      {lightboxOpen && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen image gallery for ${productTitle}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian/96 p-4 backdrop-blur-xl sm:p-8"
        >
          <button
            type="button"
            onClick={() => {
              setLightboxOpen(false);
              setImgZoomIdx(0);
            }}
            aria-label="Close fullscreen lightbox"
            className="fixed right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-ivory hover:text-gold cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative h-[70vh] w-full max-w-4xl overflow-hidden rounded-md border border-gold/30 bg-charcoal">
            <Image
              src={activeImage.url}
              alt={activeImage.altText}
              fill
              sizes="90vw"
              style={{ transform: `scale(${imgZoomScale})` }}
              className="object-contain transition-transform duration-300"
            />
          </div>
          <p className="mt-4 text-xs text-ivory-muted">
            {activeImage.caption || activeImage.altText} ({activeImgIdx + 1} / {galleryItems.length})
          </p>
        </div>
      )}
    </div>
  );
}
