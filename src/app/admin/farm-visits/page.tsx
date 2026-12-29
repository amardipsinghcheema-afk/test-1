import { CalendarCheck2, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Farm Visit Management", robots: { index: false, follow: false } };

export default async function AdminFarmVisitsPage() {
  let visits: Array<{
    id: string;
    referenceCode: string;
    visitorName: string;
    phone: string;
    preferredDate: string;
    visitorCount: number;
    purpose: string;
    status: string;
    createdAt: string;
  }> = [];

  if (process.env.DATABASE_URL) {
    try {
      const dbVisits = await prisma.farmVisitEnquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
      });
      visits = dbVisits.map((v) => ({
        id: v.id,
        referenceCode: v.referenceCode,
        visitorName: v.visitorName,
        phone: v.phone,
        preferredDate: v.preferredDate,
        visitorCount: v.visitorCount,
        purpose: v.purpose,
        status: v.status,
        createdAt: v.createdAt.toISOString(),
      }));
    } catch {
      // Actual zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="VISIT_MANAGE"
      pageTitle="Farm Visit Management"
      pageSubtitle="Review, approve, decline, or complete customer farm visit requests — visits are never automatically confirmed."
    >
      {() => (
        <div className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-sm border border-gold/30 bg-gold/10 p-4 text-xs text-ivory">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <p className="font-semibold text-gold-light">Manual Owner Approval Policy</p>
              <p className="mt-0.5 text-ivory-muted">
                All incoming requests enter as <code className="text-gold">RECEIVED</code> and move
                through <code className="text-gold">UNDER_REVIEW → APPROVED / DECLINED → COMPLETED / CANCELLED</code>{" "}
                only upon explicit farm owner action via <code className="text-gold">/api/admin/farm-visits</code>.
              </p>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gold/20 bg-obsidian/70 text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                    <tr>
                      <th className="px-4 py-3">Reference</th>
                      <th className="px-4 py-3">Visitor &amp; Contact</th>
                      <th className="px-4 py-3">Preferred Date</th>
                      <th className="px-4 py-3">Group Size</th>
                      <th className="px-4 py-3">Purpose</th>
                      <th className="px-4 py-3 text-right">Approval Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/10">
                    {visits.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-ivory-muted">
                          <CalendarCheck2 className="mx-auto mb-2 h-6 w-6 text-gold/70" aria-hidden="true" />
                          No farm visit requests stored in PostgreSQL yet. Submissions from{" "}
                          <code className="text-gold">/about</code> and <code className="text-gold">/contact</code>{" "}
                          appear here for manual approval.
                        </td>
                      </tr>
                    ) : (
                      visits.map((v) => (
                        <tr key={v.id} className="hover:bg-charcoal-light/40">
                          <td className="px-4 py-3 font-mono text-gold">{v.referenceCode}</td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-ivory">{v.visitorName}</p>
                            <p className="text-[11px] text-ivory-subtle">{v.phone}</p>
                          </td>
                          <td className="px-4 py-3 text-ivory-muted">{v.preferredDate}</td>
                          <td className="px-4 py-3 font-mono text-ivory">{v.visitorCount}</td>
                          <td className="px-4 py-3 text-ivory-muted">{v.purpose}</td>
                          <td className="px-4 py-3 text-right">
                            <Badge variant={v.status === "APPROVED" || v.status === "COMPLETED" ? "emerald" : "gold"} showDot>
                              {v.status.replace(/_/g, " ")}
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
