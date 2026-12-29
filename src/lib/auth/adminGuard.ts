import { NextResponse } from "next/server";
import { hasPermission, type PermissionCode } from "@/lib/auth/rbac";
import { getCurrentAdminSession, type AdminSessionPayload } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { redactAuditMetadata } from "@/lib/security/sanitize";

export type AdminGuardResult =
  | { ok: true; session: AdminSessionPayload }
  | { ok: false; response: NextResponse };

/**
 * Enforces server-side authentication and granular RBAC permissions on protected
 * administrative API endpoints.
 */
export async function requireAdminPermission(
  permission: PermissionCode
): Promise<AdminGuardResult> {
  const session = await getCurrentAdminSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Authentication required. Please sign in as an administrator." },
        { status: 401 }
      ),
    };
  }

  if (!hasPermission(session, permission)) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: `Forbidden: Missing required permission (${permission}).` },
        { status: 403 }
      ),
    };
  }

  return { ok: true, session };
}

/**
 * Records an immutable administrative audit entry with automatic secret/PII redaction.
 */
export async function recordAdminAudit(params: {
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  if (!process.env.DATABASE_URL) return;
  try {
    const safeMeta = redactAuditMetadata(params.metadata);
    await prisma.adminAuditLog.create({
      data: {
        actorId: params.actorId,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId,
        summary: params.summary,
        metadata: safeMeta ? JSON.parse(JSON.stringify(safeMeta)) : undefined,
      },
    });
  } catch {
    // Non-blocking audit failure guard
  }
}
