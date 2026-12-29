import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import { queryPublicProducts } from "@/lib/products/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Compare Dairy Products",
  description: `Compare verified dairy products, packaging options, storage guidance, and availability at ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/products/compare" },
};

export default async function CompareProductsPage() {
  const { items } = await queryPublicProducts({ pageSize: 24 });

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gold/20 pb-8">
        <SectionHeading
          eyebrow={`${BRAND_INFO.businessName} • Product Comparison`}
          title="Compare Dairy Products"
          subtitle="Select up to three dairy offerings side-by-side to inspect verified packaging options, storage guidance, allergen info, and direct farm availability."
        />
        <Link href="/products">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Back to Dairy Catalogue</span>
          </Button>
        </Link>
      </div>

      <ProductComparisonTable allProducts={items} />
    </div>
  );
}
