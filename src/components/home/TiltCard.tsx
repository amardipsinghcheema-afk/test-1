"use client";

import { useReducedMotion } from "framer-motion";
import { useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Interactive 3D perspective card wrapper with subtle Champagne Gold hover sheen.
 * Automatically degrades to clean static elevation when prefers-reduced-motion is active.
 */
export function TiltCard({ children, className }: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7;
    const rotateX = (0.5 - py) * 7;
    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`);
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg)");
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: prefersReducedMotion ? undefined : transform }}
      className={cn(
        "group relative overflow-hidden rounded-md border border-[rgba(214,182,110,0.22)] bg-charcoal shadow-[0_18px_48px_rgba(0,0,0,0.5)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-gold/65 hover:shadow-[0_0_32px_rgba(214,182,110,0.16)]",
        className
      )}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          style={{
            opacity: glare.active ? 1 : 0,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(214,182,110,0.14), rgba(20,122,80,0.06) 40%, transparent 72%)`,
          }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        />
      )}
      {children}
    </div>
  );
}
