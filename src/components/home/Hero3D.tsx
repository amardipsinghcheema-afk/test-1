"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Compass } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { LUXURY_EASE } from "@/lib/motion";

export interface Hero3DProps {
  eyebrow: string;
  headline: string;
  headlinePa: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export function Hero3D({
  eyebrow,
  headline,
  headlinePa,
  subtitle,
  imageUrl,
  imageAlt,
}: Hero3DProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { isPunjabi, dict } = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * -14, y: ny * -10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Ranja Dairy Farmer Hero"
      className="relative isolate flex min-h-[82vh] w-full items-center overflow-hidden border-b border-gold/20 bg-obsidian lg:min-h-[88vh]"
    >
      {/* Multi-Layer Parallax & 3D Depth Farm Background */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        animate={
          prefersReducedMotion
            ? undefined
            : { x: tilt.x, y: tilt.y }
        }
        transition={{ type: "spring", stiffness: 65, damping: 22 }}
        className="pointer-events-none absolute -inset-6 -z-20"
      >
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] sm:object-center"
        />
      </motion.div>

      {/* Editorial Left-to-Right Scrim + Warm Golden Sunrise Atmospheric Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(96deg, rgba(8,10,9,0.93) 0%, rgba(8,10,9,0.78) 38%, rgba(8,10,9,0.34) 68%, rgba(8,10,9,0.22) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_24%,rgba(214,182,110,0.22),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent"
      />

      {/* Subtle Floating Golden Morning Dust Motes (Disabled when reduced-motion is set) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {[
            { left: "14%", top: "24%", size: 4, delay: 0, dur: 7 },
            { left: "34%", top: "66%", size: 3, delay: 1.2, dur: 9 },
            { left: "58%", top: "30%", size: 5, delay: 0.6, dur: 8 },
            { left: "78%", top: "48%", size: 3, delay: 2.1, dur: 10 },
            { left: "86%", top: "22%", size: 4, delay: 1.6, dur: 7.5 },
          ].map((mote, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0.15, y: 0 }}
              animate={{ opacity: [0.15, 0.55, 0.15], y: [-12, 12, -12] }}
              transition={{
                duration: mote.dur,
                delay: mote.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
              }}
              className="absolute rounded-full bg-gold shadow-[0_0_12px_rgba(214,182,110,0.8)]"
            />
          ))}
        </div>
      )}

      {/* Hero Foreground Content */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-12 lg:py-28"
      >
        <div className="max-w-2xl space-y-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
              {isPunjabi
                ? `${dict.brand.name} • ${dict.brand.established} • ${dict.brand.address}`
                : eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: LUXURY_EASE }}
            className="font-serif text-4xl leading-[1.12] tracking-[-0.02em] text-ivory sm:text-5xl lg:text-[62px]"
          >
            {isPunjabi ? dict.brand.tagline : headline}
          </motion.h1>

          <motion.p
            lang={isPunjabi ? "en" : "pa"}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.13, ease: LUXURY_EASE }}
            className={
              isPunjabi
                ? "font-serif text-lg italic text-gold-light sm:text-xl"
                : "font-punjabi text-lg font-medium tracking-[0.01em] text-gold-light sm:text-xl lg:text-2xl"
            }
          >
            {isPunjabi ? dict.brand.secondaryTagline : headlinePa}
          </motion.p>

          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
            className="h-[1px] w-24 origin-left bg-gradient-to-r from-gold via-emerald to-transparent"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
            className="max-w-xl text-base leading-relaxed text-ivory-muted sm:text-lg"
          >
            {isPunjabi ? dict.farm.storyLead : subtitle}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <Link href="#dairy-products">
              <Button variant="primary" size="lg">
                <span>{dict.nav.exploreProducts}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="#our-farm">
              <Button variant="secondary" size="lg">
                <Compass className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{dict.nav.discoverOurFarm}</span>
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Down Cue */}
      <Link
        href="#dairy-products"
        aria-label="Scroll to Dairy Products"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium tracking-[0.22em] text-gold/80 uppercase transition hover:text-gold sm:inline-flex"
      >
        <span>Dairy Collection</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </section>
  );
}
