"use client";

import { FileText, History, Save, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface CmsPageItem {
  pageKey: string;
  titleEn: string;
  titlePa: string | null;
  publishStatus: "DRAFT" | "SCHEDULED" | "PUBLISHED" | "ARCHIVED";
  seoTitleEn?: string | null;
  seoDescEn?: string | null;
  bodyHtmlEn?: string;
  bodyHtmlPa?: string;
  revisionCount?: number;
}

export function CmsManagerModule({ initialPages }: { initialPages: CmsPageItem[] }) {
  const [pages, setPages] = useState(initialPages);
  const [activeKey, setActiveKey] = useState(initialPages[0]?.pageKey ?? "about-our-farm");
  const active = pages.find((p) => p.pageKey === activeKey) ?? pages[0];

  const [titleEn, setTitleEn] = useState(active?.titleEn ?? "");
  const [titlePa, setTitlePa] = useState(active?.titlePa ?? "");
  const [bodyHtmlEn, setBodyHtmlEn] = useState(active?.bodyHtmlEn ?? "");
  const [bodyHtmlPa, setBodyHtmlPa] = useState(active?.bodyHtmlPa ?? "");
  const [seoTitleEn, setSeoTitleEn] = useState(active?.seoTitleEn ?? "");
  const [seoDescEn, setSeoDescEn] = useState(active?.seoDescEn ?? "");
  const [publishStatus, setPublishStatus] = useState<CmsPageItem["publishStatus"]>(
    active?.publishStatus ?? "DRAFT"
  );
  const [changeSummary, setChangeSummary] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function selectPage(page: CmsPageItem) {
    setActiveKey(page.pageKey);
    setTitleEn(page.titleEn);
    setTitlePa(page.titlePa ?? "");
    setBodyHtmlEn(page.bodyHtmlEn ?? "");
    setBodyHtmlPa(page.bodyHtmlPa ?? "");
    setSeoTitleEn(page.seoTitleEn ?? "");
    setSeoDescEn(page.seoDescEn ?? "");
    setPublishStatus(page.publishStatus);
    setStatusMsg(null);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey: activeKey,
          titleEn,
          titlePa: titlePa || null,
          bodyHtmlEn,
          bodyHtmlPa: bodyHtmlPa || null,
          seoTitleEn: seoTitleEn || null,
          seoDescEn: seoDescEn || null,
          publishStatus,
          changeSummary: changeSummary || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatusMsg(data.error || "Unable to save CMS page.");
        return;
      }
      setPages((prev) =>
        prev.map((p) =>
          p.pageKey === activeKey
            ? { ...p, titleEn, titlePa, publishStatus, revisionCount: data.versionNumber }
            : p
        )
      );
      setChangeSummary("");
      setStatusMsg(`Saved sanitized revision v${data.versionNumber} for "${titleEn}".`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* Page Selector Sidebar */}
      <Card className="xl:col-span-4">
        <CardContent className="space-y-2 pt-5">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
            Approved Website Pages
          </p>
          {pages.map((page) => (
            <button
              key={page.pageKey}
              type="button"
              onClick={() => selectPage(page)}
              className={`flex w-full items-center justify-between rounded-sm border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                page.pageKey === activeKey
                  ? "border-gold/55 bg-gold/12 text-ivory"
                  : "border-gold/15 bg-obsidian/50 text-ivory-muted hover:border-gold/35"
              }`}
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{page.titleEn}</p>
                <p className="truncate font-mono text-[10px] text-ivory-subtle">{page.pageKey}</p>
              </div>
              <Badge variant={page.publishStatus === "PUBLISHED" ? "emerald" : "gold"}>
                {page.publishStatus}
              </Badge>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Sanitized Editorial & SEO Editor */}
      <Card className="xl:col-span-8">
        <CardContent className="pt-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-serif text-xl text-ivory">{active?.titleEn}</h2>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-light">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Server-side XSS &amp; script sanitization enforced</span>
              </div>
            </div>

            {statusMsg && (
              <div role="status" className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-2.5 text-xs text-ivory">
                {statusMsg}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Page Title (English)</label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Page Title (Punjabi)</label>
                <input
                  type="text"
                  value={titlePa}
                  onChange={(e) => setTitlePa(e.target.value)}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-ivory-muted">
                Editorial Rich Content (English — unsafe scripts stripped automatically)
              </label>
              <textarea
                rows={5}
                value={bodyHtmlEn}
                onChange={(e) => setBodyHtmlEn(e.target.value)}
                placeholder="Enter verified farm content, history, or legal policy copy..."
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 font-mono text-xs text-ivory"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-ivory-muted">
                Editorial Rich Content (Punjabi / Gurmukhi — Optional)
              </label>
              <textarea
                rows={3}
                value={bodyHtmlPa}
                onChange={(e) => setBodyHtmlPa(e.target.value)}
                placeholder="ਪੰਜਾਬੀ ਸਮੱਗਰੀ (ਵਿਕਲਪਿਕ)..."
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-gold/15 pt-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">SEO Meta Title</label>
                <input
                  type="text"
                  value={seoTitleEn}
                  onChange={(e) => setSeoTitleEn(e.target.value)}
                  placeholder="Ranja Dairy Farmer | ..."
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Publication Workflow State</label>
                <select
                  value={publishStatus}
                  onChange={(e) => setPublishStatus(e.target.value as CmsPageItem["publishStatus"])}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                >
                  <option value="DRAFT">Draft (Awaiting Owner Review)</option>
                  <option value="SCHEDULED">Scheduled Publication</option>
                  <option value="PUBLISHED">Approved &amp; Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-ivory-muted">SEO Meta Description</label>
              <input
                type="text"
                value={seoDescEn}
                onChange={(e) => setSeoDescEn(e.target.value)}
                placeholder="Accurate meta description without fabricated claims..."
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-ivory-subtle">
                <History className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <input
                  type="text"
                  value={changeSummary}
                  onChange={(e) => setChangeSummary(e.target.value)}
                  placeholder="Revision note (e.g. Updated farm story)"
                  className="w-64 rounded-sm border border-gold/20 bg-obsidian px-2.5 py-1.5 text-xs text-ivory"
                />
              </div>
              <Button type="submit" variant="primary" size="sm" disabled={saving}>
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{saving ? "Saving Revision..." : "Save Sanitized Revision"}</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
