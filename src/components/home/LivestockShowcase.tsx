"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/home/TiltCard";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomepageLivestockItem } from "@/lib/homepage/getHomepageData";
import { fadeUpLuxury } from "@/lib/motion";

export interface LivestockShowcaseProps {
  cows: HomepageLivestockItem[];
  buffaloes: HomepageLivestockItem[];
  recentAnimals?: HomepageLivestockItem[];
  confirmedBreeds?: Array<{ slug: string; nameEn: string; species: "COW" | "BUFFALO" }>;
}

export function LivestockShowcase({
  cows,
  buffaloes,
  recentAnimals = [],
  confirmedBreeds = [],
}: LivestockShowcaseProps) {
  const { isPunjabi, dict, href } = useLocale();
  const featuredCow = cows[0];
  const featuredBuffalo = buffaloes[0];

  return (
    <div className="bg-obsidian">
      {/* SECTION 8A: OUR COWS */}
      <section
        id="our-cows"
        aria-label="Our Cows Showcase"
        className="border-b border-gold/15 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              variants={fadeUpLuxury}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              className="space-y-6 lg:col-span-5"
            >
              <SectionHeading
                eyebrow={dict.livestock.eyebrow}
                title={dict.livestock.cowsTitle}
                subtitle={dict.livestock.cowsSubtitle}
              />

              {featuredCow?.breedName && (
                <div className="inline-flex items-center gap-2 rounded-sm border border-gold/30 bg-charcoal px-4 py-2 text-xs text-ivory">
                  <span className="tracking-[0.14em] text-gold uppercase">Confirmed Breed:</span>
                  <span className="font-medium">{featuredCow.breedName}</span>
                </div>
              )}

              <p className="text-sm leading-relaxed text-ivory-muted">
                {isPunjabi ? dict.livestock.cowsSubtitle : featuredCow?.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href={href("/cows")}>
                  <Button variant="primary" size="lg">
                    <span>{dict.livestock.exploreCows}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpLuxury}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {cows.map((cow) => (
                  <TiltCard key={cow.id}>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={cow.imageUrl}
                        alt={cow.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent"
                      />
                      <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
                        <Badge variant="gold" showDot>
                          {dict.nav.ourCows}
                        </Badge>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-6">
                        <div>
                          <h3 className="font-serif text-2xl text-ivory">{cow.name}</h3>
                          {cow.breedName && (
                            <p className="mt-1 text-xs tracking-[0.14em] text-gold uppercase">
                              Verified Breed: {cow.breedName}
                            </p>
                          )}
                        </div>
                        <Link
                          href={href(`/cows/${cow.slug}`)}
                          className="shrink-0 rounded-sm border border-gold/55 bg-obsidian/75 px-3.5 py-2 text-xs font-medium text-gold backdrop-blur-sm transition hover:bg-gold hover:text-obsidian"
                        >
                          {dict.nav.viewDetails}
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 8B: OUR BUFFALOES */}
      <section
        id="our-buffaloes"
        aria-label="Our Buffaloes Showcase"
        className="border-b border-gold/15 bg-gradient-to-b from-obsidian via-[#0B120E] to-obsidian py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              variants={fadeUpLuxury}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              className="order-2 lg:order-1 lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-6">
                {buffaloes.map((buffalo) => (
                  <TiltCard key={buffalo.id}>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={buffalo.imageUrl}
                        alt={buffalo.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent"
                      />
                      <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
                        <Badge variant="emerald" showDot>
                          {dict.nav.ourBuffaloes}
                        </Badge>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-6">
                        <div>
                          <h3 className="font-serif text-2xl text-ivory">{buffalo.name}</h3>
                          {buffalo.breedName && (
                            <p className="mt-1 text-xs tracking-[0.14em] text-emerald-light uppercase">
                              Verified Breed: {buffalo.breedName}
                            </p>
                          )}
                        </div>
                        <Link
                          href={href(`/buffaloes/${buffalo.slug}`)}
                          className="shrink-0 rounded-sm border border-emerald/70 bg-obsidian/75 px-3.5 py-2 text-xs font-medium text-ivory backdrop-blur-sm transition hover:bg-emerald hover:text-ivory"
                        >
                          {dict.nav.viewDetails}
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpLuxury}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              className="order-1 space-y-6 lg:order-2 lg:col-span-5"
            >
              <SectionHeading
                eyebrow={dict.livestock.eyebrow}
                title={dict.livestock.buffaloesTitle}
                subtitle={dict.livestock.buffaloesSubtitle}
              />

              {featuredBuffalo?.breedName && (
                <div className="inline-flex items-center gap-2 rounded-sm border border-emerald/45 bg-charcoal px-4 py-2 text-xs text-ivory">
                  <span className="tracking-[0.14em] text-emerald-light uppercase">
                    Confirmed Breed:
                  </span>
                  <span className="font-medium">{featuredBuffalo.breedName}</span>
                </div>
              )}

              <p className="text-sm leading-relaxed text-ivory-muted">
                {isPunjabi ? dict.livestock.buffaloesSubtitle : featuredBuffalo?.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href={href("/buffaloes")}>
                  <Button variant="emerald" size="lg">
                    <span>{dict.livestock.exploreBuffaloes}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href={href("/livestock")}>
                  <Button variant="secondary" size="lg">
                    <span>{dict.nav.completeLivestock}</span>
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Dynamic Confirmed Breeds & Recently Added Strip */}
          {(confirmedBreeds.length > 0 || recentAnimals.length > 0) && (
            <div className="mt-14 border-t border-gold/15 pt-10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                    Live Catalogue Integration
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-ivory">
                    Recently Added &amp; Breed Guides
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {confirmedBreeds.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/breeds/${b.slug}`}
                      className="rounded-full border border-emerald/55 bg-emerald/15 px-3.5 py-1 text-xs text-ivory transition hover:border-gold"
                    >
                      {b.nameEn}
                    </Link>
                  ))}
                  <Link
                    href="/breeds"
                    className="rounded-full border border-gold/35 px-3.5 py-1 text-xs text-gold transition hover:bg-gold hover:text-obsidian"
                  >
                    Explore All 21 Dairy Breeds →
                  </Link>
                </div>
              </div>

              {recentAnimals.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {recentAnimals.map((item) => (
                    <Link
                      key={item.id}
                      href={item.species === "BUFFALO" ? `/buffaloes/${item.slug}` : `/cows/${item.slug}`}
                      className="group flex items-center gap-3.5 rounded-md border border-gold/20 bg-charcoal/85 p-3 transition hover:border-gold/65"
                    >
                      <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-sm border border-gold/20">
                        <Image
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">
                          {item.species === "BUFFALO" ? "Buffalo" : "Cow"}
                        </span>
                        <p className="truncate font-serif text-base text-ivory group-hover:text-gold">
                          {item.name}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
