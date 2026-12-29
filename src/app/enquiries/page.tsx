import type { Metadata } from "next";
import { ContactCommunicationHub } from "@/components/contact/ContactCommunicationHub";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import { queryPublicProducts } from "@/lib/products/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Customer Enquiries",
  description: `Submit dairy product, livestock, bulk commercial supply, farm visit, or private feedback enquiries directly to ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/enquiries" },
};

interface EnquiriesPageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function EnquiriesPage({ searchParams }: EnquiriesPageProps) {
  const { tab } = await searchParams;
  const { items } = await queryPublicProducts({ pageSize: 24 });
  const initialTab =
    tab === "bulk" || tab === "visit" || tab === "feedback" ? tab : "product";

  return (
    <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
      <SectionHeading
        eyebrow={`${BRAND_INFO.businessName} • Centralized Customer Desk`}
        title="Customer Enquiries & Commercial Requests"
        subtitle="Select your enquiry type below—from household dairy milk & ghee questions to bulk commercial supply, farm visits, and private service feedback."
      />
      <ContactCommunicationHub
        productNames={items.map((p) => p.nameEn)}
        initialTab={initialTab}
      />
    </div>
  );
}
