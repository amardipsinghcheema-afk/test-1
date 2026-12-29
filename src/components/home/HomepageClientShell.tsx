"use client";

import { useState } from "react";
import { BusinessValuesSection } from "@/components/home/BusinessValuesSection";
import { CustomerEnquirySection } from "@/components/home/CustomerEnquirySection";
import { DairyProductsShowcase } from "@/components/home/DairyProductsShowcase";
import { FarmGalleryPreview } from "@/components/home/FarmGalleryPreview";
import { FarmStorySection } from "@/components/home/FarmStorySection";
import { Hero3D } from "@/components/home/Hero3D";
import { InteractiveProduct3DShowcase } from "@/components/home/InteractiveProduct3DShowcase";
import { LivestockShowcase } from "@/components/home/LivestockShowcase";
import type { HomepageData } from "@/lib/homepage/getHomepageData";

export function HomepageClientShell({ data }: { data: HomepageData }) {
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleEnquireForProduct = (productName: string) => {
    setSelectedProduct(productName);
    const el = document.getElementById("enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 1. Full-Width Cinematic 3D Farm Hero */}
      <Hero3D
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        headlinePa={data.hero.headlinePa}
        subtitle={data.hero.subtitle}
        imageUrl={data.hero.imageUrl}
        imageAlt={data.hero.imageAlt}
        isIllustrative={data.hero.isIllustrative}
      />

      {/* 2. Highlighted Dairy Products Showcase (Immediately Below Hero — Mandatory Placement) */}
      <DairyProductsShowcase
        products={data.products}
        onSelectProductForEnquiry={handleEnquireForProduct}
      />

      {/* 3. Interactive 3D Natural Clear Glass Milk Bottle & Desi Ghee Jar Showcase */}
      <InteractiveProduct3DShowcase />

      {/* 4. Our Cows & Our Buffaloes Cinematic Showcases (Phase 4 Integrated) */}
      <LivestockShowcase
        cows={data.cows}
        buffaloes={data.buffaloes}
        recentAnimals={data.recentAnimals}
        confirmedBreeds={data.confirmedBreeds}
      />

      {/* 5. Our Farm Story (Ranja Dairy Farmer • Est. 2017 • Ranjeetpur) */}
      <FarmStorySection story={data.farmStory} business={data.business} />

      {/* 6. Business Values & Quality */}
      <BusinessValuesSection />

      {/* 7. Farm Gallery Preview with Interactive Lightbox */}
      <FarmGalleryPreview items={data.gallery} />

      {/* 8. Customer Enquiry Section */}
      <CustomerEnquirySection
        productNames={data.products.map((p) => p.name)}
        preselectedProduct={selectedProduct}
      />
    </>
  );
}
