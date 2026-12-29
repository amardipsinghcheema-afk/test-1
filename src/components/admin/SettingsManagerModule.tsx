"use client";

import { AlertTriangle, Lock, Save, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { BRAND_INFO } from "@/config/brand";

export interface SettingsFormState {
  businessName: string;
  taglineEn: string;
  taglinePa: string;
  logoAssetUrl: string;
  address: string;
  mobile: string;
  businessHoursEn: string;
  verifiedFullAddress: string;
  isMapActivated: boolean;
  whatsappEnabled: boolean;
}

export function SettingsManagerModule({ initial }: { initial: SettingsFormState }) {
  const [form, setForm] = useState(initial);
  const [confirmBrandModal, setConfirmBrandModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const brandIdentityChanged =
    form.businessName !== BRAND_INFO.businessName ||
    form.taglineEn !== BRAND_INFO.tagline ||
    form.logoAssetUrl !== "/brand/logo-placeholder.svg";

  async function submitSettings(confirmBrandIdentityChange: boolean) {
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: form.businessName,
          taglineEn: form.taglineEn,
          taglinePa: form.taglinePa || null,
          logoAssetUrl: form.logoAssetUrl,
          address: form.address,
          mobile: form.mobile,
          businessHoursEn: form.businessHoursEn || null,
          verifiedFullAddress: form.verifiedFullAddress || null,
          isMapActivated: form.isMapActivated,
          whatsappEnabled: form.whatsappEnabled,
          confirmBrandIdentityChange,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatusMsg(data.error || "Unable to save website settings.");
        return;
      }
      setStatusMsg("Saved website settings and recorded governance audit entry.");
    } finally {
      setConfirmBrandModal(false);
      setSaving(false);
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    if (brandIdentityChanged) {
      setConfirmBrandModal(true);
      return;
    }
    void submitSettings(false);
  }

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div role="status" className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-2.5 text-xs text-ivory">
          {statusMsg}
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="space-y-6">
        {/* Locked Brand Identity Section */}
        <Card className="border-gold/35">
          <CardContent className="space-y-4 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 pb-3">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-gold" aria-hidden="true" />
                <h2 className="font-serif text-xl text-ivory">Approved Brand Identity (Confirmation-Locked)</h2>
              </div>
              <span className="text-[11px] text-gold">Explicit confirmation required for edits</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Official Business Name</label>
                <input
                  type="text"
                  required
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Approved Logo Asset Path</label>
                <input
                  type="text"
                  required
                  value={form.logoAssetUrl}
                  onChange={(e) => setForm({ ...form, logoAssetUrl: e.target.value })}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 font-mono text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Official English Tagline</label>
                <input
                  type="text"
                  required
                  value={form.taglineEn}
                  onChange={(e) => setForm({ ...form, taglineEn: e.target.value })}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Approved Punjabi Tagline</label>
                <input
                  type="text"
                  value={form.taglinePa}
                  onChange={(e) => setForm({ ...form, taglinePa: e.target.value })}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Operational Contact, Location & Feature Visibility */}
        <Card>
          <CardContent className="space-y-4 pt-6">
            <h2 className="font-serif text-xl text-ivory">Contact, Verified Location &amp; Feature Visibility</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Official Farm Address</label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Official Business Mobile</label>
                <input
                  type="text"
                  required
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Verified Operating Hours (Leave blank until confirmed)</label>
                <input
                  type="text"
                  value={form.businessHoursEn}
                  onChange={(e) => setForm({ ...form, businessHoursEn: e.target.value })}
                  placeholder="Only publish owner-confirmed hours"
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ivory-muted">Verified Complete Public Street Address (Optional)</label>
                <input
                  type="text"
                  value={form.verifiedFullAddress}
                  onChange={(e) => setForm({ ...form, verifiedFullAddress: e.target.value })}
                  placeholder="Do not enter private restricted farm areas"
                  className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-gold/15 pt-4 sm:grid-cols-2">
              <label className="flex items-center gap-2.5 rounded-sm border border-gold/15 bg-obsidian/60 p-3 text-xs text-ivory-muted">
                <input
                  type="checkbox"
                  checked={form.whatsappEnabled}
                  onChange={(e) => setForm({ ...form, whatsappEnabled: e.target.checked })}
                  className="h-4 w-4 accent-gold"
                />
                <span>Enable WhatsApp Enquiry Controls (only after country code confirmation)</span>
              </label>
              <label className="flex items-center gap-2.5 rounded-sm border border-gold/15 bg-obsidian/60 p-3 text-xs text-ivory-muted">
                <input
                  type="checkbox"
                  checked={form.isMapActivated}
                  onChange={(e) => setForm({ ...form, isMapActivated: e.target.checked })}
                  className="h-4 w-4 accent-gold"
                />
                <span>Activate Interactive Farm Location Map (only after coordinates verified)</span>
              </label>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="flex items-center gap-1.5 text-[11px] text-ivory-subtle">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-light" aria-hidden="true" />
                Protected by server-side validation so settings cannot break core routes.
              </span>
              <Button type="submit" variant="primary" size="md" disabled={saving}>
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>{saving ? "Saving Settings..." : "Save Website Settings"}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      <Modal
        open={confirmBrandModal}
        onClose={() => setConfirmBrandModal(false)}
        title="Confirm Approved Brand Identity Modification"
        description="You modified the locked business name, official tagline, or approved logo path. Confirm that the farm owner explicitly authorized this branding change."
      >
        <div className="space-y-4 pt-2">
          <div className="flex items-start gap-2 rounded-sm border border-gold/35 bg-gold/10 p-3 text-xs text-ivory">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>This override will be permanently recorded in the Administrative Audit Log.</span>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setConfirmBrandModal(false)}>
              Cancel
            </Button>
            <Button type="button" variant="primary" size="sm" onClick={() => void submitSettings(true)}>
              Confirm Authorized Brand Update
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
