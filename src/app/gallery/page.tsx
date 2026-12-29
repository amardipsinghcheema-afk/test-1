import { Compass } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FarmMediaGalleryExplorer } from "@/components/farm/FarmMediaGalleryExplorer";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import { getFarmGalleryMedia } from "@/lib/farm/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Farm Gallery",
  description: `Explore photographs, dairy packaging visuals, and farm videos from ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const { items, dataSource } = await getFarmGalleryMedia();

  return (
    <div className="bg-obsidian">
      <section className="border-b border-gold/20 bg-gradient-to-b from-[#0E1511] via-obsidian to-obsidian py-16 lg:py-22">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-12">
          <SectionHeading
            eyebrow={`Visual Chronicle • ${BRAND_INFO.businessName}`}
            title="Farm Photography & Video Gallery"
            subtitle="Browse Our Cows, Our Buffaloes, Farm Landscapes, Dairy Products, Farm Facilities, Packaging Concepts, and Farm Videos in Masonry, Grid, or List view with fullscreen zoom and swipe navigation."
          />
          <Link href="/virtual-tour">
            <Button variant="primary" size="md">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Launch Virtual Farm Tour</span>
            </Button>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
        <FarmMediaGalleryExplorer items={items} dataSource={dataSource} />
      </section>
    </div>
  );
}
