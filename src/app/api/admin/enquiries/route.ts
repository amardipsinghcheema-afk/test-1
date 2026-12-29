import { NextResponse } from "next/server";
import { requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

/**
 * Protected Administrative Enquiry & CRM Summary API (Phase 8 Sections 13, 14, 19).
 * Strictly enforces RBAC ENQUIRY_MANAGE — zero public exposure of customer data.
 */
export async function GET(request: Request) {
  const guard = await requireAdminPermission("ENQUIRY_MANAGE");
  if (!guard.ok) return guard.response;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || undefined;
  const search = (searchParams.get("search") || "").trim();
  const includeArchived = searchParams.get("includeArchived") === "true";

  try {
    const [enquiries, bulkEnquiries, farmVisits, feedbacks] = await Promise.all([
      prisma.customerEnquiry.findMany({
        where: {
          ...(includeArchived ? {} : { isArchived: false }),
          ...(status ? { status: status as "NEW" | "IN_PROGRESS" | "RESOLVED" | "ARCHIVED" } : {}),
          ...(search
            ? {
                OR: [
                  { customerName: { contains: search, mode: "insensitive" } },
                  { referenceCode: { contains: search, mode: "insensitive" } },
                  { message: { contains: search, mode: "insensitive" } },
                ],
              }
            : {}),
        },
        orderBy: { createdAt: "desc" },
        take: 100,
        include: {
          product: { select: { nameEn: true, slug: true } },
          cow: { select: { nameEn: true, slug: true } },
          buffalo: { select: { nameEn: true, slug: true } },
          assignedTo: { select: { fullName: true, email: true } },
          communications: { orderBy: { createdAt: "desc" }, take: 5 },
        },
      }),
      prisma.bulkSupplyEnquiry.findMany({
        where: includeArchived ? {} : { isArchived: false },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.farmVisitEnquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.customerFeedback.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
    ]);

    const summary = {
      totalEnquiries: enquiries.length + bulkEnquiries.length + farmVisits.length,
      newEnquiries:
        enquiries.filter((e) => e.status === "NEW").length +
        bulkEnquiries.filter((b) => b.status === "NEW").length +
        farmVisits.filter((v) => v.status === "RECEIVED").length,
      pendingEnquiries:
        enquiries.filter((e) => e.status === "IN_PROGRESS").length +
        bulkEnquiries.filter((b) => b.status === "IN_PROGRESS").length +
        farmVisits.filter((v) => v.status === "UNDER_REVIEW").length,
      resolvedEnquiries:
        enquiries.filter((e) => e.status === "RESOLVED").length +
        bulkEnquiries.filter((b) => b.status === "RESOLVED").length +
        farmVisits.filter((v) => v.status === "COMPLETED" || v.status === "APPROVED").length,
      productEnquiries: enquiries.filter((e) => e.enquiryType !== "GENERAL").length,
      bulkSupplyEnquiries: bulkEnquiries.length,
      farmVisitEnquiries: farmVisits.length,
      feedbackCount: feedbacks.length,
    };

    return NextResponse.json({
      ok: true,
      summary,
      enquiries,
      bulkEnquiries,
      farmVisits,
      feedbacks,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for CRM enquiry management." },
      { status: 503 }
    );
  }
}
