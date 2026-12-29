"use client";

import { CheckCircle2, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import {
  BRAND_INFO,
  buildWhatsAppEnquiryUrl,
  getConfirmedTelHref,
  isWhatsAppActivated,
} from "@/config/brand";
import type { PublicAnimalRecord } from "@/lib/livestock/queries";

export interface AnimalEnquiryModalProps {
  animal: PublicAnimalRecord | null;
  open: boolean;
  onClose: () => void;
}

export function AnimalEnquiryModal({ animal, open, onClose }: AnimalEnquiryModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "pa">("en");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [receipt, setReceipt] = useState<{ referenceCode: string; message: string } | null>(null);

  if (!animal) return null;

  const animalRefLabel = `${animal.nameEn}${animal.publicIdentifier ? ` (${animal.publicIdentifier})` : ""}`;
  const confirmedTelHref = getConfirmedTelHref();
  const whatsappUrl = buildWhatsAppEnquiryUrl({ subject: animalRefLabel });
  const whatsappActive = isWhatsAppActivated();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});
    setReceipt(null);

    try {
      const response = await fetch("/api/public/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: animal.species === "COW" ? "COW" : "BUFFALO",
          customerName,
          phone,
          preferredLanguage,
          selectedPackaging: animalRefLabel,
          message: `[Animal Reference: ${animalRefLabel}] ${message}`,
          cowId: !animal.isIllustrative && animal.species === "COW" ? animal.id : undefined,
          buffaloId: !animal.isIllustrative && animal.species === "BUFFALO" ? animal.id : undefined,
          website: honeypot,
        }),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        referenceCode?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !payload.ok) {
        setErrorMessage(payload.error || "Please review the highlighted fields.");
        setFieldErrors(payload.fieldErrors || {});
        return;
      }

      setReceipt({
        referenceCode: payload.referenceCode || "RECEIVED",
        message: payload.message || "Your livestock enquiry has been received.",
      });
      setCustomerName("");
      setPhone("");
      setMessage("");
    } catch {
      setErrorMessage(
        `Unable to submit enquiry right now. Contact ${BRAND_INFO.businessName} at ${BRAND_INFO.mobile}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Enquire About This Animal"
      subtitle={`Reference: ${animalRefLabel} • ${BRAND_INFO.businessName} (${BRAND_INFO.address})`}
    >
      <div className="space-y-5">
        {receipt && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-sm border border-emerald/55 bg-emerald/15 p-4 text-sm text-ivory"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-light" aria-hidden="true" />
            <div>
              <p className="font-medium">Enquiry Confirmed — Ref: {receipt.referenceCode}</p>
              <p className="mt-1 text-xs leading-relaxed text-ivory-muted">{receipt.message}</p>
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="rounded-sm border border-red-400/45 bg-red-950/50 p-3.5 text-sm text-red-200"
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="animal-enq-website">Website</label>
            <input
              id="animal-enq-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <Input
            id="animal-ref-readonly"
            label="Selected Animal Reference"
            value={animalRefLabel}
            readOnly
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="animal-enq-name"
              label="Customer Name *"
              placeholder="Your full name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              error={fieldErrors.customerName?.[0]}
              required
            />
            <Input
              id="animal-enq-phone"
              label="Contact Information *"
              type="tel"
              placeholder="Your mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={fieldErrors.phone?.[0]}
              required
            />
          </div>

          <Select
            id="animal-enq-lang"
            label="Preferred Language"
            value={preferredLanguage}
            onChange={(e) => setPreferredLanguage(e.target.value as "en" | "pa")}
          >
            <option value="en">English</option>
            <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
          </Select>

          <Textarea
            id="animal-enq-msg"
            label="Message *"
            placeholder={`Ask Ranja Dairy Farmer about ${animal.nameEn}...`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            error={fieldErrors.message?.[0]}
            required
          />

          <p className="text-[11px] text-ivory-subtle">
            Enquiry-only submission. No online purchasing, bidding, or payment processing is
            enabled.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 text-xs text-ivory-muted">
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {confirmedTelHref ? (
                <a href={confirmedTelHref} className="hover:text-gold">
                  {BRAND_INFO.mobile}
                </a>
              ) : (
                <span>Mobile: {BRAND_INFO.mobile}</span>
              )}
            </div>
            <div className="flex items-center gap-2.5">
              {whatsappActive && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-emerald px-3.5 text-xs font-medium text-ivory hover:bg-emerald-light"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              )}
              <Button type="submit" variant="primary" size="md" isLoading={submitting}>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Animal Enquiry</span>
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
}
