"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomepageData } from "@/lib/homepage/getHomepageData";
import { fadeUpLuxury } from "@/lib/motion";

export interface FarmStorySectionProps {
  story: HomepageData["farmStory"];
  business: HomepageData["business"];
}

export function FarmStorySection({ story, business }: FarmStorySectionProps) {
  const { isPunjabi, dict, href } = useLocale();
  return (
    <section
      id="our-farm"
      aria-label="Our Farm Story"
      className="relative overflow-hidden border-b border-gold/15 bg-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Layered Editorial Farm Imagery */}
          <motion.div
            variants={fadeUpLuxury}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-gold/30 shadow-[0_24px_72px_rgba(0,0,0,0.65)]">
              <Image
                src={story.imageUrl}
                alt={story.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/65 via-transparent to-gold/10"
              />
            </div>

            {/* Layered Heritage Emblem Card */}
            <div className="mt-4 rounded-md border border-gold/35 bg-charcoal/95 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.6)] backdrop-blur-md sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                {dict.brand.name}
              </p>
              <p className="mt-1.5 font-serif text-lg italic text-ivory">
                &ldquo;{dict.brand.tagline}&rdquo;
              </p>
              <p
                lang={isPunjabi ? "en" : "pa"}
                className={isPunjabi ? "mt-1 text-xs italic text-gold-light" : "font-punjabi mt-1 text-sm font-medium text-gold-light"}
              >
                {dict.brand.secondaryTagline}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ivory-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {dict.brand.established}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-light" aria-hidden="true" />
                  {dict.brand.address}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative */}
          <motion.div
            variants={fadeUpLuxury}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-6 lg:col-span-6 lg:pl-4"
          >
            <SectionHeading
              eyebrow={isPunjabi ? dict.farm.storyEyebrow : story.eyebrow}
              title={isPunjabi ? dict.farm.storyTitle : story.heading}
            />

            <div className="space-y-4 text-base leading-relaxed text-ivory-muted">
              {isPunjabi ? (
                <p>{dict.farm.storyLead}</p>
              ) : (
                story.paragraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 border-y border-gold/15 py-5">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
                  {isPunjabi ? "ਸਥਾਪਨਾ" : "Established"}
                </p>
                <p className="mt-1 font-serif text-3xl text-ivory">{business.establishedYear}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
                  {isPunjabi ? "ਸਥਾਨ" : "Location"}
                </p>
                <p className="mt-1 font-serif text-3xl text-ivory">{dict.brand.address}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href={href("/about")}>
                <Button variant="primary" size="lg">
                  <span>{dict.farm.learnMore}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href={href("/virtual-tour")}>
                <Button variant="secondary" size="lg">
                  <span>{dict.farm.virtualTourCta}</span>
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
