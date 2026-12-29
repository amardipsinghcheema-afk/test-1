import { Lock, ShieldAlert } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { hasPermission, type PermissionCode } from "@/lib/auth/rbac";
import { getCurrentAdminSession, type AdminSessionPayload } from "@/lib/auth/session";

export async function requireAdminPageSession(
  permission: PermissionCode
): Promise<
  | { allowed: true; session: AdminSessionPayload }
  | { allowed: false; reason: "UNAUTHENTICATED" | "FORBIDDEN"; session: AdminSessionPayload | null }
> {
  const session = await getCurrentAdminSession();
  if (!session) {
    return { allowed: false, reason: "UNAUTHENTICATED", session: null };
  }
  if (!hasPermission(session, permission)) {
    return { allowed: false, reason: "FORBIDDEN", session };
  }
  return { allowed: true, session };
}

export function AdminAccessDeniedView({
  reason,
  requiredPermission,
}: {
  reason: "UNAUTHENTICATED" | "FORBIDDEN";
  requiredPermission: PermissionCode;
}) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-obsidian px-4 py-16">
      <Card className="w-full max-w-lg border-gold/35">
        <CardContent className="space-y-6 p-8 text-center sm:p-10">
          <div className="flex justify-center">
            <BrandLogo variant="horizontal" href="/" />
          </div>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-gold">
            {reason === "UNAUTHENTICATED" ? (
              <Lock className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            {reason === "UNAUTHENTICATED"
              ? "Restricted Administrative Portal"
              : "Role Permission Restricted"}
          </p>
          <h1 className="font-serif text-3xl text-ivory">
            {reason === "UNAUTHENTICATED"
              ? "Administrator Sign-In Required"
              : "Insufficient Role Permission"}
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted">
            {reason === "UNAUTHENTICATED"
              ? "All Ranja Dairy Farmer operational modules, customer records, and farm settings are protected by server-side session verification and RBAC."
              : `Your active administrative role does not hold the "${requiredPermission}" permission required for this workspace.`}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {reason === "UNAUTHENTICATED" ? (
              <Link href="/admin/login">
                <Button variant="primary" size="md">
                  Administrator Sign In
                </Button>
              </Link>
            ) : (
              <Link href="/admin">
                <Button variant="primary" size="md">
                  Back to Overview
                </Button>
              </Link>
            )}
            <Link href="/">
              <Button variant="secondary" size="md">
                Return to Website
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export async function AdminProtectedLayout({
  permission,
  pageTitle,
  pageSubtitle,
  children,
}: {
  permission: PermissionCode;
  pageTitle: string;
  pageSubtitle?: string;
  children: (session: AdminSessionPayload) => ReactNode;
}) {
  const check = await requireAdminPageSession(permission);
  if (!check.allowed) {
    return <AdminAccessDeniedView reason={check.reason} requiredPermission={permission} />;
  }

  return (
    <AdminShell
      session={check.session}
      pageTitle={pageTitle}
      pageSubtitle={pageSubtitle}
    >
      {children(check.session)}
    </AdminShell>
  );
}
