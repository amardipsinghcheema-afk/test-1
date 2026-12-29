import { Mail, MessageSquareText, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { DEFAULT_COMMUNICATION_TEMPLATES } from "@/lib/communications/templates";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Business Communications", robots: { index: false, follow: false } };

export default async function AdminCommunicationsPage() {
  const emailActive = process.env.EMAIL_PROVIDER_ENABLED === "true";
  const whatsappActive = process.env.NEXT_PUBLIC_WHATSAPP_ACTIVE === "true";

  return (
    <AdminProtectedLayout
      permission="ENQUIRY_MANAGE"
      pageTitle="Business Communication Management"
      pageSubtitle="Bilingual English & Punjabi email templates, WhatsApp response scripts, and consent-governed announcement policies."
    >
      {() => (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <CardContent className="flex items-start justify-between gap-3 pt-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-ivory-subtle uppercase">
                    Optional Email Provider
                  </p>
                  <p className="mt-1 font-serif text-xl text-ivory">
                    {emailActive ? "Configured & Active" : "Safely Disabled by Default"}
                  </p>
                  <p className="mt-1 text-xs text-ivory-muted">
                    No automated promotional blasts are sent without explicit customer consent and SMTP/provider setup.
                  </p>
                </div>
                <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-start justify-between gap-3 pt-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-ivory-subtle uppercase">
                    WhatsApp Business Integration
                  </p>
                  <p className="mt-1 font-serif text-xl text-ivory">
                    {whatsappActive ? "Active" : "Prepared & Gated"}
                  </p>
                  <p className="mt-1 text-xs text-ivory-muted">
                    Pre-filled enquiry messages activate once country code &amp; WhatsApp support on 2366328231 are confirmed.
                  </p>
                </div>
                <MessageSquareText className="h-5 w-5 shrink-0 text-emerald-light" aria-hidden="true" />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {DEFAULT_COMMUNICATION_TEMPLATES.map((tpl) => (
              <Card key={tpl.slug}>
                <CardContent className="space-y-3 pt-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="gold">{tpl.category}</Badge>
                    <span className="font-mono text-[11px] text-ivory-subtle">{tpl.slug}</span>
                  </div>
                  <h2 className="font-serif text-lg text-ivory">{tpl.titleEn}</h2>
                  {tpl.titlePa && <p className="text-xs text-ivory-subtle">{tpl.titlePa}</p>}
                  <p className="text-xs font-medium text-gold-light">Subject: {tpl.subjectEn}</p>
                  <pre className="whitespace-pre-wrap rounded-sm border border-gold/15 bg-obsidian/80 p-3 font-sans text-xs leading-relaxed text-ivory-muted">
                    {tpl.bodyEn}
                  </pre>
                  {tpl.bodyPa && (
                    <pre className="whitespace-pre-wrap rounded-sm border border-emerald/25 bg-emerald/10 p-3 font-sans text-xs leading-relaxed text-ivory">
                      {tpl.bodyPa}
                    </pre>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-ivory-subtle">
            <ShieldCheck className="h-4 w-4 text-emerald-light" aria-hidden="true" />
            <span>
              Editable via protected <code className="text-gold">/api/admin/templates</code> endpoint with full audit logging.
            </span>
          </div>
        </div>
      )}
    </AdminProtectedLayout>
  );
}
