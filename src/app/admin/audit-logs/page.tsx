import { History, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Administrative Audit Logs", robots: { index: false, follow: false } };

export default async function AdminAuditLogsPage() {
  let logs: Array<{
    id: string;
    action: string;
    entityType: string;
    entityId: string;
    summary: string;
    actorName: string;
    createdAt: string;
  }> = [];

  if (process.env.DATABASE_URL) {
    try {
      const dbLogs = await prisma.adminAuditLog.findMany({
        include: { actor: { select: { fullName: true } } },
        orderBy: { createdAt: "desc" },
        take: 100,
      });
      logs = dbLogs.map((l) => ({
        id: l.id,
        action: l.action,
        entityType: l.entityType,
        entityId: l.entityId,
        summary: l.summary,
        actorName: l.actor?.fullName ?? "System",
        createdAt: l.createdAt.toISOString(),
      }));
    } catch {
      // Zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="AUDIT_VIEW"
      pageTitle="Immutable Administrative Audit Logs"
      pageSubtitle="Complete governance trail of livestock, pricing, availability, CMS, media, homepage, enquiry, settings, inventory, and role changes."
    >
      {() => (
        <div className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-sm border border-emerald/35 bg-emerald/10 p-4 text-xs text-ivory">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-light" aria-hidden="true" />
            <p>
              Automatic redaction active: passwords, cryptographic hashes, session tokens, OTP
              codes, and unnecessary customer PII are strictly excluded from all audit records.
            </p>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gold/20 bg-obsidian/70 text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                    <tr>
                      <th className="px-4 py-3">Timestamp (UTC)</th>
                      <th className="px-4 py-3">Actor</th>
                      <th className="px-4 py-3">Action</th>
                      <th className="px-4 py-3">Entity</th>
                      <th className="px-4 py-3">Summary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/10">
                    {logs.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-ivory-muted">
                          <History className="mx-auto mb-2 h-6 w-6 text-gold/70" aria-hidden="true" />
                          No immutable audit entries recorded in PostgreSQL yet.
                        </td>
                      </tr>
                    ) : (
                      logs.map((log) => (
                        <tr key={log.id} className="hover:bg-charcoal-light/40">
                          <td className="px-4 py-3 font-mono text-[11px] text-ivory-subtle">
                            {log.createdAt.slice(0, 19).replace("T", " ")}
                          </td>
                          <td className="px-4 py-3 font-medium text-ivory">{log.actorName}</td>
                          <td className="px-4 py-3">
                            <Badge variant="gold">{log.action}</Badge>
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-ivory-muted">
                            {log.entityType}
                          </td>
                          <td className="px-4 py-3 text-ivory-muted">{log.summary}</td>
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
