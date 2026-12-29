"use client";

import { CheckCircle2, Lock, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { BRAND_INFO } from "@/config/brand";

export function CustomerFeedbackForm() {
  const [customerName, setCustomerName] = useState("");
  const [category, setCategory] = useState("Dairy Product Quality");
  const [productOrServiceRef, setProductOrServiceRef] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceCode: string; message: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setReceipt(null);

    try {
      const response = await fetch("/api/public/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          category,
          productOrServiceRef,
          contactInfo,
          message,
          website: honeypot,
        }),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        referenceCode?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setErrorMessage(payload.error || "Please enter a brief feedback message.");
        return;
      }

      setReceipt({
        referenceCode: payload.referenceCode || "RDF-FB",
        message: payload.message || "Thank you for your feedback.",
      });
      setCustomerName("");
      setProductOrServiceRef("");
      setContactInfo("");
      setMessage("");
    } catch {
      setErrorMessage("Unable to record feedback right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="overflow-hidden border-gold/30">
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-emerald to-transparent" />
      <CardContent className="space-y-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Service Quality &amp; Listening
            </p>
            <h3 className="mt-1 font-serif text-2xl text-ivory sm:text-3xl">
              Private Customer Feedback
            </h3>
          </div>
          <Badge variant="emerald" showDot>
            <Lock className="h-3 w-3" aria-hidden="true" />
            Private — Never Published Without Permission
          </Badge>
        </div>

        {receipt && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-sm border border-emerald/55 bg-emerald/15 p-4 text-sm text-ivory"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-light" aria-hidden="true" />
            <div>
              <p className="font-medium">Feedback Received — Ref: {receipt.referenceCode}</p>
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
            <label htmlFor="fb-website">Website</label>
            <input
              id="fb-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="fb-name"
              label="Your Name (Optional)"
              placeholder="Optional"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <Select
              id="fb-category"
              label="Feedback Category *"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Dairy Product Quality">Dairy Product Quality</option>
              <option value="Customer Service">Customer Service</option>
              <option value="Packaging Experience">Packaging Experience</option>
              <option value="Website & Enquiry Experience">Website &amp; Enquiry Experience</option>
              <option value="General Suggestion">General Suggestion</option>
            </Select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="fb-ref"
              label="Product or Service Reference (Optional)"
              placeholder="e.g. Cow Milk, Desi Ghee, Farm Visit"
              value={productOrServiceRef}
              onChange={(e) => setProductOrServiceRef(e.target.value)}
            />
            <Input
              id="fb-contact"
              label="Contact Number / Email (Optional for Reply)"
              placeholder="Optional"
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
            />
          </div>

          <Textarea
            id="fb-msg"
            label="Your Feedback *"
            placeholder={`Share your experience or suggestion directly with ${BRAND_INFO.businessName}...`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <p className="text-[11px] text-ivory-subtle">
            Privacy Protection: Customer feedback is reviewed strictly internally by{" "}
            {BRAND_INFO.businessName} and is never published publicly as a testimonial without
            explicit prior consent.
          </p>

          <div className="flex justify-end">
            <Button type="submit" variant="emerald" size="lg" isLoading={submitting}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Private Feedback</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
