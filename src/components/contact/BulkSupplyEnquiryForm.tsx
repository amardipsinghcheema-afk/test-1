"use client";

import { Building2, CheckCircle2, Info, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { BRAND_INFO } from "@/config/brand";

const COMMERCIAL_PRODUCT_OPTIONS = [
  "Cow Milk",
  "Buffalo Milk",
  "Fresh Paneer",
  "Traditional Dahi / Curd",
  "Desi Ghee",
  "Farm Butter",
  "Traditional Lassi",
  "Buttermilk",
  "Traditional Khoya",
  "Fresh Dairy Cream",
];

export function BulkSupplyEnquiryForm() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("RETAIL_SHOP");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedProducts, setSelectedProducts] = useState<string[]>(["Cow Milk", "Buffalo Milk"]);
  const [estimatedQuantity, setEstimatedQuantity] = useState("");
  const [supplyFrequency, setSupplyFrequency] = useState("Daily Morning Supply");
  const [deliveryArea, setDeliveryArea] = useState("");
  const [requirements, setRequirements] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "pa">("en");
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [receipt, setReceipt] = useState<{ referenceCode: string; message: string } | null>(null);

  const toggleProduct = (name: string) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});
    setReceipt(null);

    try {
      const response = await fetch("/api/public/bulk-supply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          businessType,
          contactPerson,
          phone,
          email,
          requestedProducts: selectedProducts,
          estimatedQuantity,
          supplyFrequency,
          deliveryArea,
          requirements,
          preferredLanguage,
          consentAccepted,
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
        referenceCode: payload.referenceCode || "RDF-BULK",
        message: payload.message || "Commercial supply enquiry received.",
      });
      setBusinessName("");
      setContactPerson("");
      setPhone("");
      setEmail("");
      setEstimatedQuantity("");
      setDeliveryArea("");
      setRequirements("");
    } catch {
      setErrorMessage(
        `Unable to submit commercial enquiry right now. Contact ${BRAND_INFO.businessName} directly at ${BRAND_INFO.mobile}.`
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
              Commercial &amp; Trade Partnerships
            </p>
            <h3 className="mt-1 font-serif text-2xl text-ivory sm:text-3xl">
              Bulk Dairy Supply Enquiry
            </h3>
          </div>
          <Badge variant="gold" showDot>
            <Building2 className="h-3 w-3" aria-hidden="true" />
            Retail • Hotels • Distributors
          </Badge>
        </div>

        <div className="flex items-start gap-2.5 rounded-sm border border-gold/25 bg-obsidian/70 p-4 text-xs leading-relaxed text-ivory-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <p>
            For retail shops, grocery stores, restaurants, hotels, and dairy distributors. All
            commercial pricing, batch availability, and supply schedules are confirmed directly by
            authorized representatives of {BRAND_INFO.businessName} ({BRAND_INFO.address}).
          </p>
        </div>

        {receipt && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-sm border border-emerald/55 bg-emerald/15 p-4 text-sm text-ivory"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-light" aria-hidden="true" />
            <div>
              <p className="font-medium">Commercial Enquiry Confirmed — Ref: {receipt.referenceCode}</p>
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

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="bulk-website">Website</label>
            <input
              id="bulk-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="bulk-biz-name"
              label="Business Name *"
              placeholder="Shop, Hotel, Restaurant, or Distributor name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              error={fieldErrors.businessName?.[0]}
              required
            />
            <Select
              id="bulk-biz-type"
              label="Business Category *"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            >
              <option value="RETAIL_SHOP">Retail Shop</option>
              <option value="GROCERY">Grocery Business</option>
              <option value="RESTAURANT">Restaurant / Sweet Shop</option>
              <option value="HOTEL">Hotel / Hospitality</option>
              <option value="DISTRIBUTOR">Dairy Distributor</option>
              <option value="COMMERCIAL_OTHER">Other Commercial Buyer</option>
            </Select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Input
              id="bulk-contact"
              label="Contact Person *"
              placeholder="Authorized representative name"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              error={fieldErrors.contactPerson?.[0]}
              required
            />
            <Input
              id="bulk-phone"
              label="Contact Number *"
              type="tel"
              placeholder="Mobile or office phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={fieldErrors.phone?.[0]}
              required
            />
            <Input
              id="bulk-email"
              label="Business Email (Optional)"
              type="email"
              placeholder="Optional for email receipt"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={fieldErrors.email?.[0]}
            />
          </div>

          {/* Multi-Product Selection */}
          <div className="space-y-2">
            <span className="block text-xs font-medium tracking-[0.08em] text-ivory uppercase">
              Requested Dairy Products *
            </span>
            <div className="flex flex-wrap gap-2">
              {COMMERCIAL_PRODUCT_OPTIONS.map((prod) => {
                const active = selectedProducts.includes(prod);
                return (
                  <button
                    key={prod}
                    type="button"
                    onClick={() => toggleProduct(prod)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? "border-gold bg-gold text-obsidian"
                        : "border-gold/25 bg-obsidian text-ivory-muted hover:border-gold/60 hover:text-ivory"
                    }`}
                  >
                    {prod}
                  </button>
                );
              })}
            </div>
            {fieldErrors.requestedProducts?.[0] && (
              <p role="alert" className="text-xs text-red-300">
                {fieldErrors.requestedProducts[0]}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Input
              id="bulk-qty"
              label="Estimated Quantity *"
              placeholder="e.g. 50 Litres / 20 kg"
              value={estimatedQuantity}
              onChange={(e) => setEstimatedQuantity(e.target.value)}
              error={fieldErrors.estimatedQuantity?.[0]}
              required
            />
            <Select
              id="bulk-freq"
              label="Preferred Supply Frequency *"
              value={supplyFrequency}
              onChange={(e) => setSupplyFrequency(e.target.value)}
            >
              <option value="Daily Morning Supply">Daily Morning Supply</option>
              <option value="Twice Daily">Twice Daily</option>
              <option value="Weekly Scheduled Batch">Weekly Scheduled Batch</option>
              <option value="Event / Festive Order">Event / Festive Order</option>
              <option value="To Be Discussed">To Be Discussed</option>
            </Select>
            <Input
              id="bulk-area"
              label="Delivery Area *"
              placeholder="Town / City / Region"
              value={deliveryArea}
              onChange={(e) => setDeliveryArea(e.target.value)}
              error={fieldErrors.deliveryArea?.[0]}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <Textarea
                id="bulk-req"
                label="Additional Requirements (Optional)"
                placeholder="Packaging preference, timing window, or specific commercial notes..."
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
              />
            </div>
            <Select
              id="bulk-lang"
              label="Preferred Language"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as "en" | "pa")}
            >
              <option value="en">English</option>
              <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
            </Select>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-ivory-muted cursor-pointer">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-gold"
            />
            <span>
              I agree that {BRAND_INFO.businessName} may use these contact details solely to respond
              to this commercial enquiry. I understand this is a non-binding enquiry.
            </span>
          </label>

          <div className="flex justify-end pt-1">
            <Button type="submit" variant="primary" size="lg" isLoading={submitting}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Bulk Supply Enquiry</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
