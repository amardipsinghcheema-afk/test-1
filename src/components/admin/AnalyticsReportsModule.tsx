"use client";

import { BarChart3, Download, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface AnalyticsSnapshotRow {
  date: string;
  pageViews: number;
  productViews: number;
  livestockViews: number;
  enquiryCount: number;
  visitRequestCount: number;
}

export function AnalyticsReportsModule({
  initialSnapshots,
  enquiryByType,
  storageBytes,
  adminActionsCount,
  availableProducts,
  totalProducts,
}: {
  initialSnapshots: AnalyticsSnapshotRow[];
  enquiryByType: Array<{ category: string; count: number }>;
  storageBytes: number;
  adminActionsCount: number;
  availableProducts: number;
  totalProducts: number;
}) {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly" | "custom">("monthly");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  function handleExportCsv() {
    const params = new URLSearchParams({ period, format: "csv" });
    if (period === "custom" && fromDate) params.set("from", fromDate);
    if (period === "custom" && toDate) params.set("to", toDate);
    window.location.href = `/api/admin/analytics?${params.toString()}`;
  }

  const totalEnquiries = enquiryByType.reduce((s, r) => s + r.count, 0);
  const storageMb = (storageBytes / (1024 * 1024)).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-gold/25 bg-charcoal/80 p-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["daily", "weekly", "monthly", "custom"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium capitalize cursor-pointer ${
                period === p
                  ? "bg-gold text-obsidian"
                  : "border border-gold/25 text-ivory-muted hover:text-ivory"
              }`}
            >
              {p} Report
            </button>
          ))}
          {period === "custom" && (
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                aria-label="Start date"
                className="rounded-sm border border-gold/25 bg-obsidian px-2.5 py-1.5 text-xs text-ivory"
              />
              <span className="text-xs text-ivory-subtle">to</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                aria-label="End date"
                className="rounded-sm border border-gold/25 bg-obsidian px-2.5 py-1.5 text-xs text-ivory"
              />
            </div>
          )}
        </div>

        <Button type="button" variant="primary" size="sm" onClick={handleExportCsv}>
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Export Audited CSV</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="pt-5">
            <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">Enquiry Volume</p>
            <p className="mt-1 font-serif text-3xl text-ivory tabular-nums">{totalEnquiries}</p>
            <p className="mt-1 text-xs text-ivory-muted">Aggregated across all categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">Product Availability</p>
            <p className="mt-1 font-serif text-3xl text-ivory tabular-nums">
              {availableProducts} / {totalProducts}
            </p>
            <p className="mt-1 text-xs text-ivory-muted">Confirmed available vs total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">Media Storage</p>
            <p className="mt-1 font-serif text-3xl text-ivory tabular-nums">{storageMb} MB</p>
            <p className="mt-1 text-xs text-ivory-muted">Verified database media records</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">Admin Activity</p>
            <p className="mt-1 font-serif text-3xl text-ivory tabular-nums">{adminActionsCount}</p>
            <p className="mt-1 text-xs text-ivory-muted">Logged governance actions</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="space-y-4 pt-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-gold" aria-hidden="true" />
            <h2 className="font-serif text-xl text-ivory">Aggregated Daily Activity &amp; Enquiry Trends</h2>
          </div>

          {initialSnapshots.length === 0 ? (
            <div className="rounded-sm border border-gold/15 bg-obsidian/60 p-8 text-center text-xs text-ivory-muted">
              No aggregated traffic or enquiry snapshots recorded yet. Charts render exclusively
              from verified database records—zero simulated or placeholder numbers.
            </div>
          ) : (
            <div className="space-y-2.5">
              {initialSnapshots.map((s) => (
                <div key={s.date} className="grid grid-cols-12 items-center gap-2 text-xs">
                  <span className="col-span-3 font-mono text-ivory-subtle">{s.date}</span>
                  <div className="col-span-6 h-2 overflow-hidden rounded-full bg-obsidian">
                    <div
                      className="h-full rounded-full bg-gold"
                      style={{ width: `${Math.min(100, Math.max(4, s.pageViews))}%` }}
                    />
                  </div>
                  <span className="col-span-3 text-right font-mono text-ivory-muted">
                    {s.pageViews} views · {s.enquiryCount} enq
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 border-t border-gold/15 pt-3 text-[11px] text-ivory-subtle">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-light" aria-hidden="true" />
            <span>
              Privacy-first aggregated reporting: no cross-site tracking cookies, formula-neutralized CSV exports, and audited export downloads.
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
