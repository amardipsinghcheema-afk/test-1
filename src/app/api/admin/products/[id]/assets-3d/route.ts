import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const create3DAssetSchema = z.object({
  assetFormat: z.enum(["PROCEDURAL", "GLB", "GLTF"]).default("GLB"),
  modelUrl: z
    .string()
    .url()
    .refine(
      (url) => url.toLowerCase().endsWith(".glb") || url.toLowerCase().endsWith(".gltf"),
      "3D asset URL must point to a .glb or .gltf file."
    )
    .optional()
    .nullable(),
  proceduralModelKey: z
    .enum([
      "GLASS_BOTTLE",
      "MILK_POUCH",
      "GHEE_JAR",
      "PANEER_PACK",
      "CURD_CONTAINER",
      "BUTTER_PACK",
      "LASSI_BOTTLE",
    ])
    .optional()
    .nullable(),
  previewImageUrl: z.string().url().optional().nullable(),
  compressionMethod: z.string().trim().max(80).optional().nullable(),
  triangleCount: z.number().int().positive().max(250000).optional().nullable(),
  ownershipLicense: z.string().trim().min(3).max(240),
  isProposedConcept: z.boolean().default(true),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  try {
    const assets = await prisma.product3DAsset.findMany({
      where: { productId: id },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ ok: true, assets });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for 3D asset queries." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = create3DAssetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid 3D asset payload.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const created = await prisma.product3DAsset.create({
      data: {
        productId: id,
        ...parsed.data,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "REGISTER_PRODUCT_3D_ASSET",
      entityType: "Product3DAsset",
      entityId: created.id,
      summary: `Registered ${created.assetFormat} 3D asset for product ${id}`,
    });

    revalidatePath("/products");
    return NextResponse.json({ ok: true, asset: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to save 3D product asset." },
      { status: 500 }
    );
  }
}
