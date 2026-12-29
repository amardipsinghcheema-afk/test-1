"use client";

import { useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, type ReactNode, useEffect, useState } from "react";
import type { ShowcaseModelType } from "@/components/home/ProductBottle3DCanvas";
import { Badge } from "@/components/ui/Badge";

const ProductBottle3DCanvas = dynamic(
  () => import("@/components/home/ProductBottle3DCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-obsidian">
        <div className="space-y-2 text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Preparing 3D Packaging Model
          </p>
        </div>
      </div>
    ),
  }
);

class StageErrorBoundary extends Component<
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

export interface Product3DPreviewProps {
  defaultModel?: ShowcaseModelType;
  allowModelSwitch?: boolean;
  fallbackImageUrl?: string;
  fallbackImageAlt?: string;
  heightClass?: string;
}

export function Product3DPreview({
  defaultModel = "milk-bottle",
  allowModelSwitch = true,
  fallbackImageUrl = "/images/product-cow-milk.jpg",
  fallbackImageAlt = "Ranja Dairy Farmer proposed natural clear glass packaging concept",
  heightClass = "h-[360px] sm:h-[430px]",
}: Product3DPreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [modelType, setModelType] = useState<ShowcaseModelType>(defaultModel);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglReady, setWebglReady] = useState(false);
  const [staticMode, setStaticMode] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const ok = Boolean(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
      setWebglReady(ok);
      if (!ok) setStaticMode(true);
    } catch {
      setWebglReady(false);
      setStaticMode(true);
    }
    if (prefersReducedMotion) setAutoRotate(false);
  }, [prefersReducedMotion]);

  const staticFallback = (
    <div className="relative flex h-full w-full items-center justify-center bg-obsidian">
      <Image
        src={fallbackImageUrl}
        alt={fallbackImageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-contain p-4"
      />
    </div>
  );

  return (
    <div className="overflow-hidden rounded-md border border-gold/30 bg-obsidian shadow-[0_24px_70px_rgba(0,0,0,0.62)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 bg-charcoal/90 px-4 py-3">
        <Badge variant="gold" showDot>
          360° Packaging Concept
        </Badge>

        {allowModelSwitch && (
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "milk-bottle", label: "Milk Bottle" },
                { id: "ghee-jar", label: "Ghee Jar" },
                { id: "curd-jar", label: "Curd / Paneer Jar" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setModelType(opt.id)}
                aria-pressed={modelType === opt.id}
                className={`rounded-sm px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                  modelType === opt.id
                    ? "bg-gold text-obsidian"
                    : "border border-gold/25 text-ivory-muted hover:text-ivory"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={`relative w-full ${heightClass}`}>
        {!staticMode && webglReady ? (
          <StageErrorBoundary fallback={staticFallback}>
            <ProductBottle3DCanvas
              modelType={modelType}
              autoRotate={autoRotate}
              zoomLevel={zoomLevel}
              resetSignal={resetSignal}
            />
          </StageErrorBoundary>
        ) : (
          staticFallback
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/15 bg-charcoal/90 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {!staticMode && webglReady && (
            <>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in 3D packaging"
                className="inline-flex h-8 items-center gap-1 rounded-sm border border-gold/25 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                <span>Zoom In</span>
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out 3D packaging"
                className="inline-flex h-8 items-center gap-1 rounded-sm border border-gold/25 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
              >
                <ZoomOut className="h-3.5 w-3.5" />
                <span>Zoom Out</span>
              </button>
              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                aria-pressed={autoRotate}
                className="inline-flex h-8 items-center gap-1 rounded-sm border border-gold/25 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5 text-gold" /> : <Play className="h-3.5 w-3.5 text-gold" />}
                <span>{autoRotate ? "Pause" : "Spin"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomLevel(1);
                  setResetSignal((n) => n + 1);
                }}
                aria-label="Reset 3D view"
                className="inline-flex h-8 items-center gap-1 rounded-sm border border-gold/25 bg-obsidian px-2.5 text-xs text-ivory hover:border-gold hover:text-gold cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </>
          )}
        </div>
        {webglReady && (
          <button
            type="button"
            onClick={() => setStaticMode((s) => !s)}
            className="text-xs text-gold underline-offset-4 hover:underline cursor-pointer"
          >
            {staticMode ? "Interactive 3D" : "Static Photo"}
          </button>
        )}
      </div>
    </div>
  );
}
