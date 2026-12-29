import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { animalBreedSchema } from "@/lib/validation/livestock";

export async function GET() {
  const guard = await requireAdminPermission("LIVESTOCK_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const breeds = await prisma.animalBreed.findMany({
      orderBy: [{ species: "asc" }, { displayOrder: "asc" }],
      include: {
        _count: { select: { cows: true, buffaloes: true } },
      },
    });
    return NextResponse.json({ ok: true, breeds });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for breed management." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("LIVESTOCK_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = animalBreedSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const created = await prisma.animalBreed.create({
      data: parsed.data,
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "CREATE_BREED",
      entityType: "AnimalBreed",
      entityId: created.id,
      summary: `Created breed classification "${created.nameEn}" (${created.species})`,
    });

    revalidatePath("/breeds");
    revalidatePath("/livestock");

    return NextResponse.json({ ok: true, breed: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to save breed classification." },
      { status: 500 }
    );
  }
}
