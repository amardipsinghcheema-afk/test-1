import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const updateEnquirySchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "RESOLVED", "ARCHIVED"]).optional(),
  adminNotes: z.string().trim().max(4000).optional().nullable(),
  assignedToId: z.string().cuid().optional().nullable(),
  followUpDate: z.string().datetime().optional().nullable(),
  isArchived: z.boolean().optional(),
  communicationLog: z
    .object({
      channel: z.enum(["EMAIL", "PHONE", "WHATSAPP", "INTERNAL_NOTE"]),
      direction: z.enum(["OUTBOUND", "INBOUND", "INTERNAL"]).default("INTERNAL"),
      subject: z.string().trim().max(200).optional(),
      body: z.string().trim().min(2).max(4000),
    })
    .optional(),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("ENQUIRY_MANAGE");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = updateEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid update payload.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const existing = await prisma.customerEnquiry.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: "Enquiry not found." }, { status: 404 });
    }

    const { communicationLog, followUpDate, ...updates } = parsed.data;

    const updated = await prisma.customerEnquiry.update({
      where: { id },
      data: {
        ...updates,
        ...(followUpDate !== undefined
          ? { followUpDate: followUpDate ? new Date(followUpDate) : null }
          : {}),
        ...(typeof updates.isArchived === "boolean"
          ? { archivedAt: updates.isArchived ? new Date() : null }
          : {}),
      },
    });

    if (updates.status && updates.status !== existing.status) {
      await prisma.enquiryStatusHistory.create({
        data: {
          enquiryId: id,
          fromStatus: existing.status,
          toStatus: updates.status,
          changedById: guard.session.sub,
          note: updates.adminNotes ?? undefined,
        },
      });
    }

    if (communicationLog) {
      await prisma.communicationRecord.create({
        data: {
          enquiryId: id,
          channel: communicationLog.channel,
          direction: communicationLog.direction,
          subject: communicationLog.subject ?? null,
          body: communicationLog.body,
          sentById: guard.session.sub,
          deliveryStatus: "RECORDED",
        },
      });
    }

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "UPDATE_CUSTOMER_ENQUIRY",
      entityType: "CustomerEnquiry",
      entityId: id,
      summary: `Updated enquiry ${existing.referenceCode} (status=${updated.status})`,
    });

    return NextResponse.json({ ok: true, enquiry: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to update enquiry." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("ENQUIRY_MANAGE");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  try {
    const deleted = await prisma.customerEnquiry.delete({ where: { id } });
    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "DELETE_CUSTOMER_ENQUIRY",
      entityType: "CustomerEnquiry",
      entityId: id,
      summary: `Securely deleted customer enquiry ${deleted.referenceCode}`,
    });
    return NextResponse.json({ ok: true, deletedId: id });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to delete enquiry." }, { status: 500 });
  }
}
