"use client";

import { Building2, CalendarCheck2, FileText, Inbox, MessageSquare, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { SearchBar } from "@/components/ui/SearchBar";
import type { CommunicationTemplateItem } from "@/lib/communications/templates";

export interface AdminCRMSummary {
  totalEnquiries: number;
  newEnquiries: number;
  pendingEnquiries: number;
  resolvedEnquiries: number;
  productEnquiries: number;
  bulkSupplyEnquiries: number;
  farmVisitEnquiries: number;
  feedbackCount: number;
}

export interface AdminEnquiryRow {
  id: string;
  referenceCode: string;
  enquiryType: string;
  customerName: string;
  phone: string;
  status: string;
  createdAt: string;
  message: string;
}

const COLUMNS: DataTableColumn<AdminEnquiryRow>[] = [
  { key: "ref", header: "Reference", render: (r) => <span className="font-mono text-xs text-gold">{r.referenceCode}</span> },
  { key: "cat", header: "Category", render: (r) => <Badge variant="neutral">{r.enquiryType}</Badge> },
  { key: "name", header: "Customer", render: (r) => r.customerName },
  { key: "phone", header: "Contact", render: (r) => r.phone },
  {
    key: "status",
    header: "Status",
    align: "right",
    render: (r) => (
      <Badge variant={r.status === "RESOLVED" ? "emerald" : "gold"} showDot>
        {r.status}
      </Badge>
    ),
  },
];

export function AdminEnquiryDashboard({
  summary,
  enquiries,
  templates,
  adminName,
}: {
  summary: AdminCRMSummary;
  enquiries: AdminEnquiryRow[];
  templates: CommunicationTemplateItem[];
  adminName: string;
}) {
  const [search, setSearch] = useState("");
  const [activeView, setActiveView] = useState<"enquiries" | "templates">("enquiries");

  const filtered = enquiries.filter((e) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${e.referenceCode} ${e.customerName} ${e.enquiryType} ${e.message}`
      .toLowerCase()
      .includes(q);
  });

  const kpis = [
    { label: "Total Enquiries", value: summary.totalEnquiries, icon: Inbox },
    { label: "New", value: summary.newEnquiries, icon: MessageSquare },
    { label: "In Progress", value: summary.pendingEnquiries, icon: FileText },
    { label: "Resolved", value: summary.resolvedEnquiries, icon: ThumbsUp },
    { label: "Product Enquiries", value: summary.productEnquiries, icon: MessageSquare },
    { label: "Bulk Supply", value: summary.bulkSupplyEnquiries, icon: Building2 },
    { label: "Farm Visits", value: summary.farmVisitEnquiries, icon: CalendarCheck2 },
    { label: "Private Feedback", value: summary.feedbackCount, icon: ThumbsUp },
  ];

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-12 sm:px-6 lg:px-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 pb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Protected CRM Desk • Signed in as {adminName}
          </p>
          <h1 className="mt-1 font-serif text-3xl text-ivory sm:text-4xl">
            Customer Enquiries &amp; Communication Management
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveView("enquiries")}
            className={`rounded-sm px-4 py-2 text-xs font-medium cursor-pointer ${
              activeView === "enquiries" ? "bg-gold text-obsidian" : "border border-gold/30 text-ivory-muted"
            }`}
          >
            Enquiries Inbox
          </button>
          <button
            type="button"
            onClick={() => setActiveView("templates")}
            className={`rounded-sm px-4 py-2 text-xs font-medium cursor-pointer ${
              activeView === "templates" ? "bg-gold text-obsidian" : "border border-gold/30 text-ivory-muted"
            }`}
          >
            Message Templates ({templates.length})
          </button>
        </div>
      </div>

      {/* Real Database KPI Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="flex items-center justify-between pt-5">
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">
                    {kpi.label}
                  </p>
                  <p className="mt-1 font-serif text-3xl text-ivory tabular-nums">{kpi.value}</p>
                </div>
                <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
              </CardContent>
            </Card>
          );
        })}
      </div>

      {activeView === "enquiries" ? (
        <div className="space-y-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search enquiries by reference code, customer name, or category..."
            className="max-w-md"
          />
          <DataTable
            columns={COLUMNS}
            rows={filtered}
            rowKey={(r) => r.id}
            emptyTitle="No recorded customer enquiries yet"
            emptyDescription="Actual database enquiries submitted through Product, Livestock, Bulk Supply, and Farm Visit forms appear here."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {templates.map((tpl) => (
            <Card key={tpl.slug}>
              <CardContent className="space-y-3 pt-6">
                <div className="flex items-center justify-between">
                  <Badge variant="gold">{tpl.category}</Badge>
                  <span className="font-mono text-[11px] text-ivory-subtle">{tpl.slug}</span>
                </div>
                <h2 className="font-serif text-xl text-ivory">{tpl.titleEn}</h2>
                <p className="text-xs font-medium text-gold-light">Subject: {tpl.subjectEn}</p>
                <pre className="whitespace-pre-wrap rounded-sm border border-gold/15 bg-obsidian/80 p-3.5 font-sans text-xs leading-relaxed text-ivory-muted">
                  {tpl.bodyEn}
                </pre>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
