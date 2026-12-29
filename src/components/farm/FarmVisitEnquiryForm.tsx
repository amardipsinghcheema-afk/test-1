"use client";

import { CalendarCheck2, CheckCircle2, Info, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { BRAND_INFO } from "@/config/brand";

export function FarmVisitEnquiryForm() {
  const [visitorName, setVisitorName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [visitorCount, setVisitorCount] = useState("2");
  const [purpose, setPurpose] = useState("Family Farm Visit & Dairy Enquiry");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "pa">("en");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [receipt, setReceipt] = useState<{ referenceCode: string; message: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});
    setReceipt(null);

    try {
      const response = await fetch("/api/public/farm-visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitorName,
          phone,
          preferredDate,
          visitorCount: Number(visitorCount) || 1,
          purpose,
          preferredLanguage,
          message,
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
        referenceCode: payload.referenceCode || "RDF-VISIT",
        message: payload.message || "Your farm visit enquiry has been submitted.",
      });
      setVisitorName("");
      setPhone("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setErrorMessage(
        `Unable to submit visit enquiry right now. Contact ${BRAND_INFO.businessName} at ${BRAND_INFO.mobile}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="overflow-hidden border-gold/30">
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
      <CardContent className="space-y-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              By Prior Owner Approval
            </p>
            <h3 className="mt-1 font-serif text-2xl text-ivory sm:text-3xl">
              Farm Visit Enquiry
            </h3>
          </div>
          <Badge variant="gold" showDot>
            <CalendarCheck2 className="h-3 w-3" aria-hidden="true" />
            Owner Confirmation Required
          </Badge>
        </div>

        <div className="flex items-start gap-2.5 rounded-sm border border-emerald/40 bg-emerald/10 p-4 text-xs leading-relaxed text-ivory-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-light" aria-hidden="true" />
          <p>
            <strong className="text-ivory">Enquiry Only — Not a Confirmed Booking:</strong>{" "}
            Submitting this form sends a visit request to {BRAND_INFO.businessName} ({BRAND_INFO.address}).
            All farm visits require prior confirmation from the farm owner to maintain calm animal
            care and biosecurity.
          </p>
        </div>

        {receipt && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-sm border border-emerald/55 bg-emerald/15 p-4 text-sm text-ivory"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-light" aria-hidden="true" />
            <div>
              <p className="font-medium">Visit Enquiry Submitted — Ref: {receipt.referenceCode}</p>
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
            <label htmlFor="visit-website">Website</label>
            <input
              id="visit-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="visit-name"
              label="Visitor Name *"
              placeholder="Enter your full name"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              error={fieldErrors.visitorName?.[0]}
              required
            />
            <Input
              id="visit-phone"
              label="Contact Information *"
              type="tel"
              placeholder="Enter your mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={fieldErrors.phone?.[0]}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Input
              id="visit-date"
              label="Preferred Visit Date *"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              error={fieldErrors.preferredDate?.[0]}
              required
            />
            <Input
              id="visit-count"
              label="Number of Visitors *"
              type="number"
              min={1}
              max={25}
              value={visitorCount}
              onChange={(e) => setVisitorCount(e.target.value)}
              required
            />
            <Select
              id="visit-lang"
              label="Preferred Language"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as "en" | "pa")}
            >
              <option value="en">English</option>
              <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
            </Select>
          </div>

          <Select
            id="visit-purpose"
            label="Purpose of Enquiry *"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          >
            <option value="Family Farm Visit & Dairy Enquiry">Family Farm Visit &amp; Dairy Enquiry</option>
            <option value="Bulk / Regular Household Dairy Discussion">Bulk / Regular Household Dairy Discussion</option>
            <option value="Livestock Catalogue & Farm Introduction">Livestock Catalogue &amp; Farm Introduction</option>
            <option value="General Agricultural Enquiry">General Agricultural Enquiry</option>
          </Select>

          <Textarea
            id="visit-msg"
            label="Additional Message (Optional)"
            placeholder="Share preferred timing or any specific questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-xs text-ivory-subtle">
              {BRAND_INFO.businessName} • {BRAND_INFO.address} • {BRAND_INFO.mobile}
            </span>
            <Button type="submit" variant="primary" size="lg" isLoading={submitting}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Request Visit Confirmation</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
