"use client";

import { Archive, CheckSquare, Plus, Search, Sparkles, Upload } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

export interface AdminLivestockRow {
  id: string;
  slug: string;
  nameEn: string;
  namePa: string | null;
  tagCode: string | null;
  breedName: string;
  isFeatured: boolean;
  isPublished: boolean;
  isArchived: boolean;
  updatedAt: string;
}

export function LivestockManagerModule({
  species,
  initialRows,
  breeds,
}: {
  species: "COW" | "BUFFALO";
  initialRows: AdminLivestockRow[];
  breeds: Array<{ id: string; nameEn: string }>;
}) {
  const [rows, setRows] = useState(initialRows);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT">("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [createOpen, setCreateOpen] = useState(false);
  const [confirmBulkOp, setConfirmBulkOp] = useState<
    null | "PUBLISH" | "UNPUBLISH" | "FEATURE" | "ARCHIVE"
  >(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Create form state
  const [nameEn, setNameEn] = useState("");
  const [namePa, setNamePa] = useState("");
  const [tagCode, setTagCode] = useState("");
  const [breedId, setBreedId] = useState("");
  const [ageLabelEn, setAgeLabelEn] = useState("");
  const [summaryEn, setSummaryEn] = useState("");
  const [publishNow, setPublishNow] = useState(false);

  const label = species === "COW" ? "Cow" : "Buffalo";
  const labelPlural = species === "COW" ? "Cows" : "Buffaloes";

  const filtered = rows.filter((row) => {
    if (statusFilter === "PUBLISHED" && !row.isPublished) return false;
    if (statusFilter === "DRAFT" && row.isPublished) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${row.nameEn} ${row.tagCode ?? ""} ${row.breedName}`.toLowerCase().includes(q);
  });

  function toggleSelect(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const slug = `${species.toLowerCase()}-${nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}-${Date.now().toString(36).slice(-4)}`;
      const res = await fetch("/api/admin/livestock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          species,
          slug,
          nameEn,
          namePa: namePa || undefined,
          tagCode: tagCode || undefined,
          breedId: breedId || undefined,
          ageLabelEn: ageLabelEn || undefined,
          verifiedSummaryEn: summaryEn || undefined,
          isPublished: publishNow,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "err", text: data.error || `Unable to create ${label.toLowerCase()} profile.` });
        return;
      }
      setRows((prev) => [
        {
          id: data.record?.id ?? slug,
          slug,
          nameEn,
          namePa: namePa || null,
          tagCode: tagCode || null,
          breedName: breeds.find((b) => b.id === breedId)?.nameEn ?? "Unassigned",
          isFeatured: false,
          isPublished: publishNow,
          isArchived: false,
          updatedAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      setCreateOpen(false);
      setNameEn("");
      setNamePa("");
      setTagCode("");
      setAgeLabelEn("");
      setSummaryEn("");
      setFeedback({ type: "ok", text: `Saved verified ${label.toLowerCase()} profile "${nameEn}".` });
    } catch {
      setFeedback({ type: "err", text: "Network error while saving profile." });
    } finally {
      setSubmitting(false);
    }
  }

  async function executeBulk(operation: "PUBLISH" | "UNPUBLISH" | "FEATURE" | "ARCHIVE") {
    if (selectedIds.length === 0) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/livestock/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ species, ids: selectedIds, operation }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "err", text: data.error || "Bulk update failed." });
        return;
      }
      setRows((prev) =>
        prev
          .map((row) => {
            if (!selectedIds.includes(row.id)) return row;
            if (operation === "PUBLISH") return { ...row, isPublished: true };
            if (operation === "UNPUBLISH") return { ...row, isPublished: false };
            if (operation === "FEATURE") return { ...row, isFeatured: true };
            return { ...row, isArchived: true, isPublished: false };
          })
          .filter((row) => !row.isArchived)
      );
      setSelectedIds([]);
      setFeedback({ type: "ok", text: `Completed bulk ${operation} on ${data.updatedCount} record(s).` });
    } catch {
      setFeedback({ type: "err", text: "Network error during bulk operation." });
    } finally {
      setConfirmBulkOp(null);
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ivory-subtle" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${labelPlural.toLowerCase()} by name, tag, or breed...`}
              className="w-72 rounded-sm border border-gold/25 bg-charcoal py-2 pr-3 pl-9 text-xs text-ivory placeholder:text-ivory-subtle focus:border-gold focus:outline-none"
            />
          </div>
          {(["ALL", "PUBLISHED", "DRAFT"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-sm px-3 py-2 text-xs font-medium cursor-pointer ${
                statusFilter === tab
                  ? "bg-gold text-obsidian"
                  : "border border-gold/25 text-ivory-muted hover:text-ivory"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <Button type="button" variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Verified {label} Profile</span>
        </Button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-sm border px-4 py-2.5 text-xs ${
            feedback.type === "ok"
              ? "border-emerald/45 bg-emerald/15 text-ivory"
              : "border-red-500/40 bg-red-950/30 text-red-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-xs">
          <span className="flex items-center gap-2 font-medium text-gold-light">
            <CheckSquare className="h-4 w-4" aria-hidden="true" />
            {selectedIds.length} {label.toLowerCase()} profile(s) selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" variant="secondary" onClick={() => setConfirmBulkOp("PUBLISH")}>
              Publish Selected
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={() => setConfirmBulkOp("UNPUBLISH")}>
              Move to Draft
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={() => setConfirmBulkOp("FEATURE")}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Feature
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={() => setConfirmBulkOp("ARCHIVE")}>
              <Archive className="h-3.5 w-3.5" aria-hidden="true" />
              Archive
            </Button>
          </div>
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gold/20 bg-obsidian/70 text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                <tr>
                  <th className="px-4 py-3">Select</th>
                  <th className="px-4 py-3">Public Identifier</th>
                  <th className="px-4 py-3">Name (EN / PA)</th>
                  <th className="px-4 py-3">Verified Breed</th>
                  <th className="px-4 py-3">Homepage</th>
                  <th className="px-4 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/10">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-ivory-muted">
                      No registered {labelPlural.toLowerCase()} records in PostgreSQL yet. Only
                      farm-verified public profiles are ever published—private veterinary and
                      internal records are excluded by design.
                    </td>
                  </tr>
                ) : (
                  filtered.map((row) => (
                    <tr key={row.id} className="hover:bg-charcoal-light/50">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(row.id)}
                          onChange={() => toggleSelect(row.id)}
                          aria-label={`Select ${row.nameEn}`}
                          className="h-4 w-4 accent-gold"
                        />
                      </td>
                      <td className="px-4 py-3 font-mono text-gold">{row.tagCode || row.slug}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-ivory">{row.nameEn}</p>
                        {row.namePa && <p className="text-[11px] text-ivory-subtle">{row.namePa}</p>}
                      </td>
                      <td className="px-4 py-3 text-ivory-muted">{row.breedName}</td>
                      <td className="px-4 py-3">
                        {row.isFeatured ? <Badge variant="gold">Featured</Badge> : <span className="text-ivory-subtle">Standard</span>}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Badge variant={row.isPublished ? "emerald" : "neutral"} showDot>
                          {row.isPublished ? "Published" : "Draft"}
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

      <div className="flex items-center gap-2 text-[11px] text-ivory-subtle">
        <Upload className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        <span>
          Upload verified animal photographs via the centralized{" "}
          <strong className="text-ivory-muted">Media Library</strong> to attach multi-angle galleries.
        </span>
      </div>

      {/* Add Profile Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={`Add Verified ${label} Profile`}
        description="Publish only owner-confirmed public details. Never include private veterinary records."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Name / Identifier (EN) *</label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder={`e.g. Ranja ${label} #01`}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Name (Punjabi)</label>
              <input
                type="text"
                value={namePa}
                onChange={(e) => setNamePa(e.target.value)}
                placeholder="ਪੰਜਾਬੀ ਨਾਮ (ਵਿਕਲਪਿਕ)"
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Public Tag Code</label>
              <input
                type="text"
                value={tagCode}
                onChange={(e) => setTagCode(e.target.value)}
                placeholder="RDF-LVS-001"
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Verified Breed</label>
              <select
                value={breedId}
                onChange={(e) => setBreedId(e.target.value)}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              >
                <option value="">Select verified breed...</option>
                {breeds.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-ivory-muted">Verified Age (Optional)</label>
            <input
              type="text"
              value={ageLabelEn}
              onChange={(e) => setAgeLabelEn(e.target.value)}
              placeholder="Only enter if confirmed by farm records"
              className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-ivory-muted">Public Verified Summary</label>
            <textarea
              rows={3}
              value={summaryEn}
              onChange={(e) => setSummaryEn(e.target.value)}
              placeholder="Verified public summary without fabricated milk yields or private records..."
              className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-ivory-muted">
            <input
              type="checkbox"
              checked={publishNow}
              onChange={(e) => setPublishNow(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            Publish immediately to the public {labelPlural} catalogue
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={submitting}>
              {submitting ? "Saving..." : `Save ${label} Profile`}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Bulk Confirmation Dialog */}
      <Modal
        open={Boolean(confirmBulkOp)}
        onClose={() => setConfirmBulkOp(null)}
        title={`Confirm Bulk ${confirmBulkOp ?? ""}`}
        description={`You are about to execute ${confirmBulkOp} on ${selectedIds.length} selected ${label.toLowerCase()} profile(s). This action is recorded in the immutable audit log.`}
      >
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="secondary" size="sm" onClick={() => setConfirmBulkOp(null)}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={submitting}
            onClick={() => confirmBulkOp && executeBulk(confirmBulkOp)}
          >
            Confirm &amp; Execute
          </Button>
        </div>
      </Modal>
    </div>
  );
}
