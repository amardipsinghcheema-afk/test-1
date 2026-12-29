"use client";

import { useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw, Sparkles, ZoomIn, ZoomOut } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, type ReactNode, useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ShowcaseModelType } from "./ProductBottle3DCanvas";

const ProductBottle3DCanvas = dynamic(() => import("./ProductBottle3DCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-obsidian/60">
      <div className="space-y-2 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
        <p className="text-xs tracking-[0.18em] text-gold uppercase">Loading 3D Packaging Stage</p>
      </div>
    </div>
  ),
});

class WebGLErrorBoundary extends Component<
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

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function InteractiveProduct3DShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [modelType, setModelType] = useState<ShowcaseModelType>("milk-bottle");
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglReady, setWebglReady] = useState(false);
  const [useStaticView, setUseStaticView] = useState(false);

  useEffect(() => {
    const supported = detectWebGLSupport();
    setWebglReady(supported);
    if (!supported) {
      setUseStaticView(true);
    }
    if (prefersReducedMotion) {
      setAutoRotate(false);
    }
  }, [prefersReducedMotion]);

  const handleReset = () => {
    setZoomLevel(1);
    setResetSignal((n) => n + 1);
  };

  const fallbackImage =
    modelType === "milk-bottle" ? "/images/product-cow-milk.jpg" : "/images/product-desi-ghee.jpg";

  const staticFallback = (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-obsidian">
      <Image
        src={fallbackImage}
        alt={
          modelType === "milk-bottle"
            ? "Conceptual natural glass milk bottle packaging for Ranja Dairy Farmer"
            : "Conceptual natural glass Desi Ghee jar packaging for Ranja Dairy Farmer"
        }
        fill
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-contain p-6"
      />
    </div>
  );

  return (
    <section
      id="interactive-3d-packaging"
      aria-label="Interactive 3D Dairy Product Presentation"
      className="border-y border-gold/20 bg-gradient-to-b from-obsidian via-[#0E1310] to-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive 3D Stage (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-md border border-gold/30 bg-obsidian shadow-[0_28px_80px_rgba(0,0,0,0.68)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 bg-charcoal/85 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Badge variant="gold" showDot>
                    360° Interactive Concept
                  </Badge>
                  <span className="hidden text-xs text-ivory-subtle sm:inline">
                    Drag to rotate • Pinch or use buttons to zoom
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setModelType("milk-bottle")}
                    aria-pressed={modelType === "milk-bottle"}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                      modelType === "milk-bottle"
                        ? "bg-gold text-obsidian"
                        : "border border-gold/25 text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    Glass Milk Bottle
                  </button>
                  <button
                    type="button"
                    onClick={() => setModelType("ghee-jar")}
                    aria-pressed={modelType === "ghee-jar"}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                      modelType === "ghee-jar"
                        ? "bg-gold text-obsidian"
                        : "border border-gold/25 text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    Desi Ghee Jar
                  </button>
                </div>
              </div>

              <div className="relative h-[380px] w-full sm:h-[460px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(214,182,110,0.12),transparent_65%)]"
                />
                {!useStaticView && webglReady ? (
                  <WebGLErrorBoundary fallback={staticFallback}>
                    <ProductBottle3DCanvas
                      modelType={modelType}
                      autoRotate={autoRotate}
                      zoomLevel={zoomLevel}
                      resetSignal={resetSignal}
                    />
                  </WebGLErrorBoundary>
                ) : (
                  staticFallback
                )}
              </div>

              {/* Touch-Friendly 3D Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/15 bg-charcoal/90 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  {!useStaticView && webglReady && (
                    <>
                      <button
                        type="button"
                        onClick={() => setZoomLevel((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                        aria-label="Zoom in 3D product"
                        className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory transition hover:border-gold hover:text-gold cursor-pointer"
                      >
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Zoom In</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setZoomLevel((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                        aria-label="Zoom out 3D product"
                        className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory transition hover:border-gold hover:text-gold cursor-pointer"
                      >
                        <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Zoom Out</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAutoRotate((r) => !r)}
                        aria-pressed={autoRotate}
                        className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory transition hover:border-gold hover:text-gold cursor-pointer"
                      >
                        {autoRotate ? (
                          <Pause className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        ) : (
                          <Play className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        )}
                        <span>{autoRotate ? "Pause Spin" : "Auto Spin"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Reset 3D camera view"
                        className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory transition hover:border-gold hover:text-gold cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset View</span>
                      </button>
                    </>
                  )}
                </div>

                {webglReady && (
                  <button
                    type="button"
                    onClick={() => setUseStaticView((s) => !s)}
                    className="text-xs text-gold underline-offset-4 hover:underline cursor-pointer"
                  >
                    {useStaticView ? "Switch to Interactive 3D" : "Switch to Static Photo"}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Packaging Narrative (5 cols) */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="Interactive 3D Packaging Showcase"
              title="Natural Glass Purity. Signature Presentation."
              subtitle="Inspect our conceptual crystal-clear glass bottle and Desi Ghee jar in full 360°—designed to reveal the authentic natural color of fresh farm dairy paired with brushed Champagne Gold lids and Jet Black & Emerald heritage labels."
            />

            <div className="space-y-3 rounded-md border border-gold/20 bg-charcoal/80 p-5 text-sm text-ivory-muted">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <p>
                  <strong className="font-medium text-ivory">Conceptual Packaging Disclosure:</strong>{" "}
                  This interactive 3D presentation illustrates our proposed natural-glass visual
                  direction and will be updated to match the final physical packaging confirmed by
                  Ranja Dairy Farmer.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="#enquiry">
                <Button variant="primary" size="lg">
                  Enquire About Dairy Products
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="secondary" size="lg">
                  Explore Product Categories
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
