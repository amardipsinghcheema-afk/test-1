"use client";

import { motion } from "framer-motion";
import { ArrowRight, Eye, FlaskConical, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TiltCard } from "@/components/home/TiltCard";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FilterBar } from "@/components/ui/FilterBar";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import type { HomepageProductItem } from "@/lib/homepage/getHomepageData";
import { fadeUpLuxury, staggerContainer } from "@/lib/motion";

export interface DairyProductsShowcaseProps {
  products: HomepageProductItem[];
  onSelectProductForEnquiry: (productName: string) => void;
}

export function DairyProductsShowcase({
  products,
  onSelectProductForEnquiry,
}: DairyProductsShowcaseProps) {
  const { isPunjabi, dict, href } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeDetail, setActiveDetail] = useState<HomepageProductItem | null>(null);

  const translateProductTerm = (name: string) => {
    if (!isPunjabi) return name;
    const map: Record<string, string> = {
      "Cow Milk": dict.products.cowMilk,
      "Buffalo Milk": dict.products.buffaloMilk,
      Paneer: dict.products.paneer,
      "Fresh Paneer": dict.products.paneer,
      Curd: dict.products.curd,
      "Dahi / Curd": dict.products.curd,
      "Desi Ghee": dict.products.desiGhee,
      Butter: dict.products.butter,
      "Farm Butter": dict.products.butter,
      Lassi: dict.products.lassi,
      Buttermilk: dict.products.buttermilk,
      Cream: dict.products.cream,
      Khoya: dict.products.khoya,
    };
    return map[name] ?? name;
  };

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.categoryName)));
    const map: Record<string, string> = {
      "Cow Milk": dict.products.cowMilk,
      "Buffalo Milk": dict.products.buffaloMilk,
      Paneer: dict.products.paneer,
      "Fresh Paneer": dict.products.paneer,
      Curd: dict.products.curd,
      "Dahi / Curd": dict.products.curd,
      "Desi Ghee": dict.products.desiGhee,
      Butter: dict.products.butter,
      "Farm Butter": dict.products.butter,
      Lassi: dict.products.lassi,
      Buttermilk: dict.products.buttermilk,
      Cream: dict.products.cream,
      Khoya: dict.products.khoya,
    };
    return [
      { value: "all", label: isPunjabi ? "ਸਾਰੇ ਉਤਪਾਦ" : "All Offerings", count: products.length },
      ...unique.map((cat) => ({
        value: cat,
        label: isPunjabi ? (map[cat] ?? cat) : cat,
        count: products.filter((p) => p.categoryName === cat).length,
      })),
    ];
  }, [products, isPunjabi, dict.products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter((p) => p.categoryName === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <section
      id="dairy-products"
      aria-label="Highlighted Dairy Products"
      className="relative bg-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={dict.products.sectionEyebrow}
            title={dict.products.sectionTitle}
            subtitle={dict.products.sectionSubtitle}
          />

          <div className="flex flex-wrap items-center gap-3">
            <Link href={href("/products")}>
              <Button variant="secondary" size="sm">
                <span>{dict.products.exploreAll}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Owner Quality Pride Ribbon (Punjabi + English) */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 rounded-md border border-emerald/40 bg-gradient-to-r from-[#0C1912] via-charcoal to-obsidian px-5 py-3.5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <p lang="pa" className="font-punjabi text-sm font-medium text-gold-light sm:text-base">
              {BRAND_INFO.qualityPledgePa}
            </p>
          </div>
          <span className="text-xs italic text-ivory-muted">
            {BRAND_INFO.qualityPledgeEn}
          </span>
        </div>

        {/* Interactive Category Filter */}
        <div className="mt-6">
          <FilterBar
            options={categoryOptions}
            selectedValue={selectedCategory}
            onSelect={setSelectedCategory}
            showReset={selectedCategory !== "all"}
            onReset={() => setSelectedCategory("all")}
          />
        </div>

        {/* 4-Column Responsive Luxury Product Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={fadeUpLuxury} className="h-full">
              <TiltCard className="flex h-full flex-col">
                {/* Product Photograph Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-gold/15 bg-obsidian">
                  <Image
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-obsidian/30"
                  />
                  <div className="absolute inset-x-3 top-3 z-10 flex flex-wrap items-center justify-between gap-1.5">
                    <Badge variant={product.availabilityVariant} showDot>
                      {product.availabilityLabel}
                    </Badge>
                    {product.has360View && <Badge variant="gold">360° Concept</Badge>}
                  </div>
                </div>

                {/* Product Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                    {translateProductTerm(product.categoryName)}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-ivory">
                    {translateProductTerm(product.name)}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ivory-muted">
                    {isPunjabi ? dict.products.availabilityNote : product.shortDescription}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="mb-4 flex items-center justify-between border-t border-gold/15 pt-3 text-xs">
                      <span className="tracking-[0.06em] text-ivory-subtle uppercase">
                        {product.formattedPrice ?? dict.products.priceOnEnquiry}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setActiveDetail(product)}
                      >
                        <Eye className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{dict.nav.viewDetails}</span>
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onSelectProductForEnquiry(translateProductTerm(product.name))}
                      >
                        {dict.nav.enquireNow}
                      </Button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Product Quick Details Modal */}
      <Modal
        open={Boolean(activeDetail)}
        onClose={() => setActiveDetail(null)}
        title={activeDetail?.name ?? ""}
        subtitle={activeDetail?.categoryName}
      >
        {activeDetail && (
          <div className="space-y-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold/25 bg-obsidian">
              <Image
                src={activeDetail.imageUrl}
                alt={activeDetail.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={activeDetail.availabilityVariant} showDot>
                {activeDetail.availabilityLabel}
              </Badge>
              {activeDetail.isIllustrative && (
                <Badge variant="gold">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Illustrative Packaging Concept
                </Badge>
              )}
            </div>

            <p className="text-sm leading-relaxed text-ivory-muted">
              {activeDetail.shortDescription}
            </p>

            <div className="rounded-sm border border-gold/15 bg-obsidian/70 p-4 text-xs text-ivory-muted">
              <strong className="text-ivory">Pricing &amp; Availability Notice:</strong>{" "}
              {activeDetail.formattedPrice
                ? activeDetail.formattedPrice
                : "Pricing, packaging sizes, and confirmed availability will be published once verified by Ranja Dairy Farmer. Use the enquiry button below to contact the farm directly."}
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <Link href={href(`/products/${activeDetail.slug}`)} onClick={() => setActiveDetail(null)}>
                <Button variant="secondary" size="sm">
                  {dict.nav.viewDetails}
                </Button>
              </Link>
              {activeDetail.has360View && (
                <Link
                  href="#interactive-3d-packaging"
                  onClick={() => setActiveDetail(null)}
                >
                  <Button variant="secondary" size="sm">
                    View 360° 3D Concept
                  </Button>
                </Link>
              )}
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const chosen = activeDetail.name;
                  setActiveDetail(null);
                  onSelectProductForEnquiry(chosen);
                }}
              >
                Enquire for {activeDetail.name}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
