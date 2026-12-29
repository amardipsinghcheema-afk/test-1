"use client";

import { AlertTriangle, CheckCircle2, Languages, Save } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface TranslationItem {
  namespace: "UI" | "PRODUCT" | "LIVESTOCK" | "BREED" | "PAGE" | "TEMPLATE";
  key: string;
  textEn: string;
  textPa: string;
  status: "DRAFT" | "REVIEW" | "APPROVED" | "PUBLISHED";
}

export function TranslationManagerModule({
  initialEntries,
}: {
  initialEntries: TranslationItem[];
}) {
  const [entries, setEntries] = useState(initialEntries);
  const [namespaceFilter, setNamespaceFilter] = useState<string>("ALL");
  const [missingOnly, setMissingOnly] = useState(false);
  const [selectedKey, setSelectedKey] = useState(initialEntries[0]?.key ?? "");

  const filtered = entries.filter((e) => {
    if (namespaceFilter !== "ALL" && e.namespace !== namespaceFilter) return false;
    if (missingOnly && e.textPa.trim().length > 0 && e.status === "PUBLISHED") return false;
    return true;
  });

  const active = entries.find((e) => e.key === selectedKey) ?? filtered[0] ?? entries[0];

  const [textEn, setTextEn] = useState(active?.textEn ?? "");
  const [textPa, setTextPa] = useState(active?.textPa ?? "");
  const [status, setStatus] = useState<TranslationItem["status"]>(active?.status ?? "DRAFT");
  const [changeSummary, setChangeSummary] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const missingCount = entries.filter((e) => !e.textPa.trim()).length;
  const reviewCount = entries.filter((e) => e.status === "DRAFT" || e.status === "REVIEW").length;

  function pickEntry(entry: TranslationItem) {
    setSelectedKey(entry.key);
    setTextEn(entry.textEn);
    setTextPa(entry.textPa);
    setStatus(entry.status);
    setFeedback(null);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!active) return;

    if (textPa.includes("ਛਾਛ")) {
      setFeedback({
        type: "err",
        text: 'Official Terminology Lock: Use "ਮੱਖਣੀ" as the official Punjabi name for Buttermilk (never "ਛਾਛ").',
      });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/translations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          namespace: active.namespace,
          key: active.key,
          textEn,
          textPa,
          status,
          changeSummary: changeSummary || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "err", text: data.error || "Unable to save translation." });
        return;
      }
      setEntries((prev) =>
        prev.map((item) =>
          item.key === active.key ? { ...item, textEn, textPa, status } : item
        )
      );
      setChangeSummary("");
      setFeedback({
        type: "ok",
        text: `Saved bilingual revision v${data.versionNumber} for "${active.key}".`,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Official Terminology & Missing Translation Report Strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-emerald/35">
          <CardContent className="flex items-start gap-3 pt-5 text-xs">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-light" aria-hidden="true" />
            <div>
              <p className="font-semibold text-ivory">Official Terminology Enforced</p>
              <p className="mt-1 text-ivory-muted">
                Buttermilk = <strong className="font-punjabi text-gold">ਮੱਖਣੀ</strong> • Desi Ghee ={" "}
                <strong className="font-punjabi text-gold">ਦੇਸੀ ਘਿਉ</strong> • Tagline ={" "}
                <span className="font-punjabi text-ivory">ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।</span>
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5">
            <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">
              Missing Punjabi Translations
            </p>
            <p className="mt-1 font-serif text-3xl text-gold tabular-nums">{missingCount}</p>
            <p className="text-xs text-ivory-muted">Keys currently falling back to English</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5">
            <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">
              Draft / Awaiting Owner Review
            </p>
            <p className="mt-1 font-serif text-3xl text-ivory tabular-nums">{reviewCount}</p>
            <p className="text-xs text-ivory-muted">Entries in Draft or Review approval state</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {["ALL", "UI", "PRODUCT", "LIVESTOCK", "PAGE", "TEMPLATE"].map((ns) => (
            <button
              key={ns}
              type="button"
              onClick={() => setNamespaceFilter(ns)}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium cursor-pointer ${
                namespaceFilter === ns
                  ? "bg-gold text-obsidian"
                  : "border border-gold/25 text-ivory-muted hover:text-ivory"
              }`}
            >
              {ns}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-ivory-muted cursor-pointer">
          <input
            type="checkbox"
            checked={missingOnly}
            onChange={(e) => setMissingOnly(e.target.checked)}
            className="h-4 w-4 accent-gold"
          />
          Show Missing / Pending Review Only
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Keys List */}
        <Card className="xl:col-span-5">
          <CardContent className="max-h-[540px] space-y-2 overflow-y-auto pt-5">
            {filtered.map((item) => {
              const isMissing = !item.textPa.trim();
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => pickEntry(item)}
                  className={`flex w-full items-start justify-between gap-2 rounded-sm border px-3 py-2.5 text-left text-xs transition cursor-pointer ${
                    active?.key === item.key
                      ? "border-gold/60 bg-gold/12 text-ivory"
                      : "border-gold/15 bg-obsidian/55 text-ivory-muted hover:border-gold/35"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[11px] text-gold">{item.key}</p>
                    <p className="mt-0.5 truncate text-xs text-ivory">{item.textEn}</p>
                    <p lang="pa" className="font-punjabi truncate text-xs text-ivory-subtle">
                      {item.textPa || "— Missing Punjabi translation —"}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge variant={isMissing ? "gold" : item.status === "PUBLISHED" ? "emerald" : "neutral"}>
                      {isMissing ? "Missing PA" : item.status}
                    </Badge>
                    <span className="font-mono text-[10px] text-ivory-subtle">{item.namespace}</span>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Bilingual EN / PA Editor & Live Preview */}
        <Card className="xl:col-span-7">
          <CardContent className="pt-6">
            {active && (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 pb-3">
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4 text-gold" aria-hidden="true" />
                    <h2 className="font-mono text-sm text-gold">{active.key}</h2>
                  </div>
                  <Badge variant="neutral">{active.namespace}</Badge>
                </div>

                {feedback && (
                  <div
                    role="status"
                    className={`flex items-start gap-2 rounded-sm border px-3.5 py-2.5 text-xs ${
                      feedback.type === "ok"
                        ? "border-emerald/45 bg-emerald/15 text-ivory"
                        : "border-red-500/40 bg-red-950/30 text-red-200"
                    }`}
                  >
                    {feedback.type === "err" && (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs text-ivory-muted">English Content (EN)</label>
                  <textarea
                    rows={3}
                    required
                    value={textEn}
                    onChange={(e) => setTextEn(e.target.value)}
                    className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-ivory-muted">
                    Punjabi Content — ਪੰਜਾਬੀ (Gurmukhi PA)
                  </label>
                  <textarea
                    rows={3}
                    lang="pa"
                    value={textPa}
                    onChange={(e) => setTextPa(e.target.value)}
                    placeholder="ਕੁਦਰਤੀ ਗੁਰਮੁਖੀ ਪੰਜਾਬੀ ਵਿੱਚ ਅਨੁਵਾਦ ਲਿਖੋ..."
                    className="font-punjabi w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-sm text-ivory"
                  />
                </div>

                {/* Live Bilingual Typography Preview */}
                <div className="grid grid-cols-1 gap-3 rounded-sm border border-gold/20 bg-obsidian/80 p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] tracking-[0.16em] text-gold uppercase">EN Preview</p>
                    <p className="mt-1 font-serif text-base text-ivory">{textEn || "—"}</p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.16em] text-emerald-light uppercase">
                      PA Gurmukhi Preview
                    </p>
                    <p lang="pa" className="font-punjabi mt-1 text-base font-medium text-gold-light">
                      {textPa || "(Falls back to English)"}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-ivory-muted">Approval Workflow</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as TranslationItem["status"])}
                      className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="REVIEW">Awaiting Owner Review</option>
                      <option value="APPROVED">Owner Approved</option>
                      <option value="PUBLISHED">Published Live</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-ivory-muted">Revision Summary</label>
                    <input
                      type="text"
                      value={changeSummary}
                      onChange={(e) => setChangeSummary(e.target.value)}
                      placeholder="e.g. Verified Gurmukhi phrasing"
                      className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" variant="primary" size="sm" disabled={saving}>
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{saving ? "Saving..." : "Save Bilingual Revision"}</span>
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
