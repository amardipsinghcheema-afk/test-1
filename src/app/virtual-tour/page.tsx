import type { Metadata } from "next";
import { VirtualFarmTourExperience } from "@/components/farm/VirtualFarmTourExperience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import { getVirtualTourLocations } from "@/lib/farm/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Virtual Farm Tour",
  description: `Experience the interactive 360-degree virtual farm tour and golden-sunrise 3D visualization of ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/virtual-tour" },
};

export default async function VirtualTourPage() {
  const { zones } = await getVirtualTourLocations();

  return (
    <div className="bg-obsidian">
      <section className="border-b border-gold/20 bg-gradient-to-b from-[#0E1612] via-obsidian to-obsidian py-16 lg:py-22">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <SectionHeading
            eyebrow={`Immersive 360° Experience • ${BRAND_INFO.businessName}`}
            title="Interactive Virtual Farm Tour"
            subtitle="Navigate configurable public farm viewpoints—from the Farm Entrance and sunlit Cow & Buffalo Pastures to our Dairy Display Area—with full 360° camera control, interactive hotspots, and mobile-friendly static views."
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
        <VirtualFarmTourExperience zones={zones} />
      </section>
    </div>
  );
}
