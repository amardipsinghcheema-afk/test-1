import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { hashPassword } from "@/lib/auth/password";
import { ENTERPRISE_ROLES } from "@/lib/auth/rbac";
import { prisma } from "@/lib/prisma";

const createAdminSchema = z.object({
  email: z.string().trim().email(),
  fullName: z.string().trim().min(2).max(120),
  roleCode: z.enum([
    "SUPER_ADMIN",
    "FARM_ADMIN",
    "LIVESTOCK_MANAGER",
    "PRODUCT_MANAGER",
    "CONTENT_MANAGER",
    "ENQUIRY_MANAGER",
    "READ_ONLY_STAFF",
  ]),
  password: z
    .string()
    .min(12, "Administrator password must be at least 12 characters.")
    .regex(/[A-Z]/, "Must include an uppercase letter.")
    .regex(/[a-z]/, "Must include a lowercase letter.")
    .regex(/[0-9]/, "Must include a digit."),
});

const patchAdminSchema = z.object({
  id: z.string().min(1),
  roleCode: z
    .enum([
      "SUPER_ADMIN",
      "FARM_ADMIN",
      "LIVESTOCK_MANAGER",
      "PRODUCT_MANAGER",
      "CONTENT_MANAGER",
      "ENQUIRY_MANAGER",
      "READ_ONLY_STAFF",
    ])
    .optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  const guard = await requireAdminPermission("USER_MANAGE");
  if (!guard.ok) return guard.response;

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({
      ok: true,
      databaseConnected: false,
      roles: ENTERPRISE_ROLES,
      administrators: [],
    });
  }

  try {
    const admins = await prisma.administrator.findMany({
      include: { role: { select: { code: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      roles: ENTERPRISE_ROLES,
      administrators: admins.map((a) => ({
        id: a.id,
        email: a.email,
        fullName: a.fullName,
        roleCode: a.role.code,
        roleName: a.role.name,
        isActive: a.isActive,
        twoFactorEnabled: a.twoFactorEnabled,
        lastLoginAt: a.lastLoginAt?.toISOString() ?? null,
        createdAt: a.createdAt.toISOString(),
      })),
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to load administrator roster." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("USER_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = createAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid administrator payload." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to create administrator accounts." },
        { status: 503 }
      );
    }

    const role = await prisma.role.findUnique({ where: { code: parsed.data.roleCode } });
    if (!role) {
      return NextResponse.json({ ok: false, error: "Requested RBAC role not seeded." }, { status: 404 });
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const created = await prisma.administrator.create({
      data: {
        email: parsed.data.email.toLowerCase(),
        fullName: parsed.data.fullName,
        passwordHash,
        roleId: role.id,
        isActive: true,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "ADMIN_ACCOUNT_CREATED",
      entityType: "Administrator",
      entityId: created.id,
      summary: `Created administrator account ${created.email} with role ${role.code}.`,
    });

    return NextResponse.json({
      ok: true,
      administrator: {
        id: created.id,
        email: created.email,
        fullName: created.fullName,
        roleCode: role.code,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to create administrator account (email may already exist)." },
      { status: 409 }
    );
  }
}

export async function PATCH(request: Request) {
  const guard = await requireAdminPermission("USER_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = patchAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid administrator update." }, { status: 400 });
    }

    if (parsed.data.id === guard.session.sub && parsed.data.isActive === false) {
      return NextResponse.json(
        { ok: false, error: "You cannot deactivate your own active Super Administrator account." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to modify roles." },
        { status: 503 }
      );
    }

    let roleId: string | undefined;
    if (parsed.data.roleCode) {
      const role = await prisma.role.findUnique({ where: { code: parsed.data.roleCode } });
      if (!role) return NextResponse.json({ ok: false, error: "Role not found." }, { status: 404 });
      roleId = role.id;
    }

    const updated = await prisma.administrator.update({
      where: { id: parsed.data.id },
      data: {
        ...(roleId ? { roleId } : {}),
        ...(parsed.data.isActive !== undefined ? { isActive: parsed.data.isActive } : {}),
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "ADMIN_PERMISSIONS_UPDATED",
      entityType: "Administrator",
      entityId: updated.id,
      summary: `Updated administrator ${updated.email} (role: ${parsed.data.roleCode ?? "unchanged"}, active: ${updated.isActive}).`,
    });

    return NextResponse.json({ ok: true, id: updated.id, isActive: updated.isActive });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to update administrator." }, { status: 500 });
  }
}
