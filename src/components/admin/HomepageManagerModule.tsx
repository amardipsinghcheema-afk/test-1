"use client";

import { ArrowDown, ArrowUp, ExternalLink, Eye, EyeOff, Save } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface HomepageSectionRow {
  sectionKey: string;
  titleEn: string;
  titlePa: string | null;
  isVisible: boolean;
  sortOrder: number;
  publishStatus: "DRAFT" | "SCHEDULED" | "PUBLISHED" | "ARCHIVED";
}

export function HomepageManagerModule({
  initialSections,
}: {
  initialSections: HomepageSectionRow[];
}) {
  const [sections, setSections] = useState(initialSections);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  function moveSection(index: number, delta: -1 | 1) {
    // Keep HERO_BANNER locked at slot 1 and DAIRY_PRODUCTS directly below hero (approved blueprint lock)
    const target = index + delta;
    if (index <= 1 || target <= 1 || target >= sections.length) {
      setMessage("Hero Banner (#1) and Dairy Products Showcase (#2) are locked per the approved Ranja Dairy Farmer concept board.");
      return;
    }
    const next = [...sections];
    const [moved] = next.splice(index, 1);
    if (!moved) return;
    next.splice(target, 0, moved);
    setSections(next.map((s, idx) => ({ ...s, sortOrder: idx + 1 })));
  }

  async function saveSection(sec: HomepageSectionRow) {
    setSavingKey(sec.sectionKey);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sec),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setMessage(data.error || "Unable to persist homepage section.");
        return;
      }
      setMessage(`Saved homepage section "${sec.titleEn}" (${sec.publishStatus}).`);
    } finally {
      setSavingKey(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-gold/25 bg-charcoal/80 p-4 text-xs">
        <p className="text-ivory-muted">
          Manage homepage visibility, bilingual headings, scheduled publishing, and section order
          while preserving the approved Hero → Dairy Products Showcase layout hierarchy.
        </p>
        <Link href="/" target="_blank">
          <Button variant="secondary" size="sm">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview Live Homepage</span>
          </Button>
        </Link>
      </div>

      {message && (
        <div role="status" className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-2.5 text-xs text-ivory">
          {message}
        </div>
      )}

      <div className="space-y-3">
        {sections.map((sec, idx) => (
          <Card key={sec.sectionKey}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-gold/30 bg-obsidian font-mono text-xs text-gold">
                  {idx + 1}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-serif text-base text-ivory">{sec.titleEn}</h2>
                    {idx <= 1 && <Badge variant="gold">Blueprint Locked Position</Badge>}
                  </div>
                  <p className="text-[11px] text-ivory-subtle">
                    {sec.titlePa || sec.sectionKey} • Key: <span className="font-mono">{sec.sectionKey}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={sec.publishStatus}
                  onChange={(e) =>
                    setSections((prev) =>
                      prev.map((item) =>
                        item.sectionKey === sec.sectionKey
                          ? { ...item, publishStatus: e.target.value as HomepageSectionRow["publishStatus"] }
                          : item
                      )
                    )
                  }
                  aria-label={`Publish status for ${sec.titleEn}`}
                  className="rounded-sm border border-gold/25 bg-obsidian px-2.5 py-1.5 text-xs text-ivory"
                >
                  <option value="PUBLISHED">Published</option>
                  <option value="DRAFT">Draft</option>
                  <option value="SCHEDULED">Scheduled</option>
                </select>

                <button
                  type="button"
                  onClick={() =>
                    setSections((prev) =>
                      prev.map((item) =>
                        item.sectionKey === sec.sectionKey
                          ? { ...item, isVisible: !item.isVisible }
                          : item
                      )
                    )
                  }
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-xs cursor-pointer ${
                    sec.isVisible
                      ? "border-emerald/45 bg-emerald/15 text-ivory"
                      : "border-gold/20 text-ivory-subtle"
                  }`}
                >
                  {sec.isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {sec.isVisible ? "Visible" : "Hidden"}
                </button>

                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  disabled={idx <= 1}
                  aria-label={`Move ${sec.titleEn} up`}
                  className="rounded-sm border border-gold/20 p-1.5 text-ivory-muted hover:text-gold disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  disabled={idx <= 1 || idx === sections.length - 1}
                  aria-label={`Move ${sec.titleEn} down`}
                  className="rounded-sm border border-gold/20 p-1.5 text-ivory-muted hover:text-gold disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>

                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={savingKey === sec.sectionKey}
                  onClick={() => saveSection(sec)}
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{savingKey === sec.sectionKey ? "Saving..." : "Save"}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
