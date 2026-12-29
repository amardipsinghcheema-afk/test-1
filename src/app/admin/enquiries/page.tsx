import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { AdminEnquiryDashboard } from "@/components/admin/AdminEnquiryDashboard";
import { DEFAULT_COMMUNICATION_TEMPLATES } from "@/lib/communications/templates";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Customer Enquiries CRM",
  robots: { index: false, follow: false },
};

export default async function AdminEnquiriesPage() {
  let summary = {
    totalEnquiries: 0,
    newEnquiries: 0,
    pendingEnquiries: 0,
    resolvedEnquiries: 0,
    productEnquiries: 0,
    bulkSupplyEnquiries: 0,
    farmVisitEnquiries: 0,
    feedbackCount: 0,
  };
  let rows: Array<{
    id: string;
    referenceCode: string;
    enquiryType: string;
    customerName: string;
    phone: string;
    status: string;
    createdAt: string;
    message: string;
  }> = [];

  if (process.env.DATABASE_URL) {
    try {
      const [enquiries, bulkCount, visitCount, feedbackCount] = await Promise.all([
        prisma.customerEnquiry.findMany({
          where: { isArchived: false },
          orderBy: { createdAt: "desc" },
          take: 100,
        }),
        prisma.bulkSupplyEnquiry.count({ where: { isArchived: false } }),
        prisma.farmVisitEnquiry.count(),
        prisma.customerFeedback.count(),
      ]);

      summary = {
        totalEnquiries: enquiries.length + bulkCount + visitCount,
        newEnquiries: enquiries.filter((e) => e.status === "NEW").length,
        pendingEnquiries: enquiries.filter((e) => e.status === "IN_PROGRESS").length,
        resolvedEnquiries: enquiries.filter((e) => e.status === "RESOLVED").length,
        productEnquiries: enquiries.filter((e) => e.enquiryType !== "GENERAL").length,
        bulkSupplyEnquiries: bulkCount,
        farmVisitEnquiries: visitCount,
        feedbackCount,
      };

      rows = enquiries.map((e) => ({
        id: e.id,
        referenceCode: e.referenceCode,
        enquiryType: e.enquiryType,
        customerName: e.customerName,
        phone: e.phone,
        status: e.status,
        createdAt: e.createdAt.toISOString(),
        message: e.message,
      }));
    } catch {
      // Actual zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="ENQUIRY_MANAGE"
      pageTitle="Customer Enquiries & Commercial CRM"
      pageSubtitle="Centralized management for general, dairy product, livestock, bulk supply, distributor, and private feedback records."
    >
      {(session) => (
        <AdminEnquiryDashboard
          summary={summary}
          enquiries={rows}
          templates={DEFAULT_COMMUNICATION_TEMPLATES}
          adminName={session.fullName}
        />
      )}
    </AdminProtectedLayout>
  );
}
