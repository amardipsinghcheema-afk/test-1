import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const updateRelationsSchema = z.object({
  relatedProductIds: z.array(z.string().cuid()).max(8),
  relationType: z.enum(["CATEGORY", "COLLECTION", "EDITORIAL"]).default("EDITORIAL"),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = updateRelationsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid related products payload." },
        { status: 400 }
      );
    }

    const filteredIds = parsed.data.relatedProductIds.filter((rid) => rid !== id);
    await prisma.productRelation.deleteMany({ where: { sourceProductId: id } });
    if (filteredIds.length > 0) {
      await prisma.productRelation.createMany({
        data: filteredIds.map((relatedProductId, idx) => ({
          sourceProductId: id,
          relatedProductId,
          relationType: parsed.data.relationType,
          sortOrder: idx,
        })),
      });
    }

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "UPDATE_RELATED_PRODUCTS",
      entityType: "DairyProduct",
      entityId: id,
      summary: `Updated ${filteredIds.length} related products for product ${id}`,
    });

    revalidatePath("/products");
    return NextResponse.json({ ok: true, count: filteredIds.length });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update related products." },
      { status: 500 }
    );
  }
}
