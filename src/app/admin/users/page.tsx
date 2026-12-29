import { ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { ENTERPRISE_ROLES } from "@/lib/auth/rbac";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Users & 7-Role RBAC", robots: { index: false, follow: false } };

export default async function AdminUsersPage() {
  let admins: Array<{
    id: string;
    email: string;
    fullName: string;
    roleName: string;
    roleCode: string;
    isActive: boolean;
    twoFactorEnabled: boolean;
    lastLoginAt: string | null;
  }> = [];

  if (process.env.DATABASE_URL) {
    try {
      const dbAdmins = await prisma.administrator.findMany({
        include: { role: { select: { code: true, name: true } } },
        orderBy: { createdAt: "desc" },
      });
      admins = dbAdmins.map((a) => ({
        id: a.id,
        email: a.email,
        fullName: a.fullName,
        roleName: a.role.name,
        roleCode: a.role.code,
        isActive: a.isActive,
        twoFactorEnabled: a.twoFactorEnabled,
        lastLoginAt: a.lastLoginAt?.toISOString() ?? null,
      }));
    } catch {
      // Zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="USER_MANAGE"
      pageTitle="Administrators & 7-Role RBAC Matrix"
      pageSubtitle="Granular server-enforced role-based access control across all 7 enterprise staff roles."
    >
      {() => (
        <div className="space-y-6">
          {/* 7-Role Matrix */}
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-serif text-xl text-ivory">
                  Enterprise 7-Role Permission Matrix (Server-Enforced)
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {ENTERPRISE_ROLES.map((role) => (
                  <div
                    key={role.code}
                    className="space-y-2.5 rounded-sm border border-gold/20 bg-obsidian/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-base text-ivory">{role.name}</h3>
                      <Badge variant={role.code === "SUPER_ADMIN" ? "gold" : "neutral"}>
                        {role.permissions.length} perms
                      </Badge>
                    </div>
                    <p className="text-[11px] leading-relaxed text-ivory-muted">{role.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {role.permissions.map((perm) => (
                        <span
                          key={perm}
                          className="rounded-sm border border-gold/15 bg-charcoal px-1.5 py-0.5 font-mono text-[10px] text-ivory-subtle"
                        >
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Registered Administrators Table */}
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-serif text-xl text-ivory">Registered Administrator Accounts</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gold/20 bg-obsidian/70 text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                    <tr>
                      <th className="px-4 py-3">Administrator</th>
                      <th className="px-4 py-3">Assigned Role</th>
                      <th className="px-4 py-3">Optional 2FA</th>
                      <th className="px-4 py-3">Last Login</th>
                      <th className="px-4 py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/10">
                    {admins.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-10 text-center text-ivory-muted">
                          No PostgreSQL administrator rows provisioned yet. Manage accounts via{" "}
                          <code className="text-gold">/api/admin/users</code> or{" "}
                          <code className="text-gold">pnpm db:seed</code> with your own credentials.
                        </td>
                      </tr>
                    ) : (
                      admins.map((a) => (
                        <tr key={a.id}>
                          <td className="px-4 py-3">
                            <p className="font-medium text-ivory">{a.fullName}</p>
                            <p className="text-[11px] text-ivory-subtle">{a.email}</p>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="gold">{a.roleName}</Badge>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant={a.twoFactorEnabled ? "emerald" : "neutral"}>
                              {a.twoFactorEnabled ? "TOTP Enabled" : "Optional"}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-ivory-subtle">
                            {a.lastLoginAt ? a.lastLoginAt.slice(0, 16).replace("T", " ") : "Never"}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Badge variant={a.isActive ? "emerald" : "neutral"} showDot>
                              {a.isActive ? "Active" : "Suspended"}
                            </Badge>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AdminProtectedLayout>
  );
}
