import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { productCategorySchema } from "@/lib/validation/product";

export async function GET() {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const categories = await prisma.productCategory.findMany({
      orderBy: [{ displayOrder: "asc" }, { nameEn: "asc" }],
      include: { _count: { select: { products: true } } },
    });
    return NextResponse.json({ ok: true, categories });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for product category management." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = productCategorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const created = await prisma.productCategory.create({ data: parsed.data });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "CREATE_PRODUCT_CATEGORY",
      entityType: "ProductCategory",
      entityId: created.id,
      summary: `Created product category "${created.nameEn}" (${created.categoryGroup})`,
    });

    revalidatePath("/products");
    return NextResponse.json({ ok: true, category: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to create product category." },
      { status: 500 }
    );
  }
}
