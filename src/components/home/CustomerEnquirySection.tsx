"use client";

import { CheckCircle2, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BRAND_INFO,
  buildWhatsAppEnquiryUrl,
  getConfirmedTelHref,
  isWhatsAppActivated,
} from "@/config/brand";

export interface CustomerEnquirySectionProps {
  productNames: string[];
  preselectedProduct?: string;
}

export function CustomerEnquirySection({
  productNames,
  preselectedProduct = "",
}: CustomerEnquirySectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(preselectedProduct);
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "pa">("en");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [successReceipt, setSuccessReceipt] = useState<{
    referenceCode: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedProduct) {
      setSelectedProduct(preselectedProduct);
    }
  }, [preselectedProduct]);

  const confirmedTelHref = getConfirmedTelHref();
  const whatsappActive = isWhatsAppActivated();
  const whatsappUrl = buildWhatsAppEnquiryUrl({
    subject: selectedProduct || "Ranja Dairy Farmer products",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});
    setSuccessReceipt(null);

    try {
      const response = await fetch("/api/public/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: selectedProduct ? "PRODUCT" : "GENERAL",
          customerName,
          phone,
          preferredLanguage,
          selectedPackaging: selectedProduct || undefined,
          message: selectedProduct
            ? `[Product Interest: ${selectedProduct}] ${message}`
            : message,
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
        setErrorMessage(payload.error || "Please check the form fields and try again.");
        setFieldErrors(payload.fieldErrors || {});
        return;
      }

      setSuccessReceipt({
        referenceCode: payload.referenceCode || "RECEIVED",
        message: payload.message || "Your enquiry has been received.",
      });
      setCustomerName("");
      setPhone("");
      setMessage("");
    } catch {
      setErrorMessage(
        `Network error while sending your enquiry. You may reach ${BRAND_INFO.businessName} directly at ${BRAND_INFO.mobile}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      aria-label="Customer Enquiries"
      className="bg-gradient-to-b from-obsidian via-[#0D1410] to-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Direct Farm Contact Panel */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="Direct Farm Connection"
              title="Customer Enquiries"
              subtitle="Reach out directly to Ranja Dairy Farmer for product enquiries, availability confirmation, or general farm questions."
            />

            <Card>
              <CardContent className="space-y-5 pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/35 bg-obsidian text-gold">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                      Farm Location
                    </p>
                    <p className="mt-0.5 font-serif text-xl text-ivory">{BRAND_INFO.address}</p>
                    <p className="text-xs text-ivory-subtle">
                      {BRAND_INFO.businessName} • {BRAND_INFO.establishedBadge}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-gold/15 pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/35 bg-obsidian text-gold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                      Official Mobile
                    </p>
                    <p className="font-serif text-xl text-ivory">{BRAND_INFO.mobile}</p>
                    {confirmedTelHref ? (
                      <a
                        href={confirmedTelHref}
                        className="inline-flex text-xs font-medium text-gold underline-offset-4 hover:underline"
                      >
                        Tap to call directly
                      </a>
                    ) : (
                      <p className="text-xs text-ivory-subtle">
                        Click-to-call link activates upon country-code confirmation.
                      </p>
                    )}
                  </div>
                </div>

                {/* Prepared Optional WhatsApp Integration (Per Section 12 — Inactive Until Confirmed) */}
                <div className="border-t border-gold/15 pt-5">
                  {whatsappActive && whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-emerald px-4 text-sm font-medium text-ivory transition hover:bg-emerald-light"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-sm border border-emerald/30 bg-emerald/10 p-3.5 text-xs text-ivory-muted">
                      <MessageCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-light"
                        aria-hidden="true"
                      />
                      <p>
                        <strong className="text-ivory">WhatsApp Enquiry Prepared:</strong> Ready to
                        activate immediately once the complete WhatsApp number and country code are
                        confirmed by the farm owner.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Validated Customer Enquiry Form */}
          <div className="lg:col-span-7">
            <Card className="overflow-hidden border-gold/30">
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl text-ivory">Send a Product or Farm Enquiry</h3>
                  <Badge variant="emerald" showDot>
                    Spam Protected
                  </Badge>
                </div>

                {successReceipt && (
                  <div
                    role="status"
                    className="mb-6 flex items-start gap-3 rounded-sm border border-emerald/55 bg-emerald/15 p-4 text-sm text-ivory"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-light"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">
                        Enquiry Confirmed — Ref: {successReceipt.referenceCode}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ivory-muted">
                        {successReceipt.message}
                      </p>
                    </div>
                  </div>
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="mb-6 rounded-sm border border-red-400/45 bg-red-950/50 p-4 text-sm text-red-200"
                  >
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field hidden from human visitors */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Input
                      id="enquiry-name"
                      label="Customer Name *"
                      placeholder="Enter your full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      error={fieldErrors.customerName?.[0]}
                      required
                    />
                    <Input
                      id="enquiry-phone"
                      label="Contact Number *"
                      type="tel"
                      placeholder="Enter your mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      error={fieldErrors.phone?.[0]}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Select
                      id="enquiry-product"
                      label="Product Selection"
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                    >
                      <option value="">General Farm / Dairy Enquiry</option>
                      {productNames.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </Select>

                    <Select
                      id="enquiry-language"
                      label="Preferred Language"
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value as "en" | "pa")}
                    >
                      <option value="en">English</option>
                      <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                    </Select>
                  </div>

                  <Textarea
                    id="enquiry-message"
                    label="Your Message *"
                    placeholder="Share your dairy product question, preferred quantity, or enquiry for Ranja Dairy Farmer..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    error={fieldErrors.message?.[0]}
                    required
                  />

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-ivory-subtle">
                      Directly addressed to {BRAND_INFO.businessName}, {BRAND_INFO.address}.
                    </p>
                    <Button type="submit" variant="primary" size="lg" isLoading={submitting}>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Product Enquiry</span>
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
