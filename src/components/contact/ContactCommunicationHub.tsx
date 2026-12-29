"use client";

import {
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  ThumbsUp,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { BulkSupplyEnquiryForm } from "@/components/contact/BulkSupplyEnquiryForm";
import { CustomerFeedbackForm } from "@/components/contact/CustomerFeedbackForm";
import { FarmVisitEnquiryForm } from "@/components/farm/FarmVisitEnquiryForm";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input, Select, Textarea } from "@/components/ui/Input";
import {
  BRAND_INFO,
  buildWhatsAppEnquiryUrl,
  getConfirmedTelHref,
  isWhatsAppActivated,
} from "@/config/brand";

type CommunicationTab = "product" | "bulk" | "visit" | "feedback";

export interface ContactCommunicationHubProps {
  productNames: string[];
  initialTab?: CommunicationTab;
  businessHours?: string | null;
  verifiedFullAddress?: string | null;
  verifiedMapEmbedUrl?: string | null;
  isMapActivated?: boolean;
}

export function ContactCommunicationHub({
  productNames,
  initialTab = "product",
  businessHours = null,
  verifiedFullAddress = null,
  verifiedMapEmbedUrl = null,
  isMapActivated = false,
}: ContactCommunicationHubProps) {
  const { locale, isPunjabi, dict } = useLocale();
  const [activeTab, setActiveTab] = useState<CommunicationTab>(initialTab);

  // Unified General / Multi-Product / Livestock Enquiry state
  const [enquiryType, setEnquiryType] = useState("PRODUCT");
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [requestedQuantity, setRequestedQuantity] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "pa">(locale);
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [receipt, setReceipt] = useState<{ referenceCode: string; message: string } | null>(null);

  const confirmedTelHref = getConfirmedTelHref();
  const whatsappActive = isWhatsAppActivated();
  const whatsappUrl = buildWhatsAppEnquiryUrl({
    customMessage:
      "I would like to enquire about your dairy products. Please provide more information regarding availability.",
  });

  const toggleProduct = (name: string) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleProductEnquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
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
          enquiryType,
          customerName,
          phone,
          email,
          preferredLanguage,
          selectedProducts,
          selectedPackaging: selectedProducts.join(", ") || undefined,
          requestedQuantity: requestedQuantity.trim() || undefined,
          consentAccepted,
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
        setErrorMessage(payload.error || "Please check the highlighted fields.");
        setFieldErrors(payload.fieldErrors || {});
        return;
      }

      setReceipt({
        referenceCode: payload.referenceCode || "RDF",
        message: payload.message || "Your enquiry has been received.",
      });
      setCustomerName("");
      setPhone("");
      setEmail("");
      setRequestedQuantity("");
      setMessage("");
      setSelectedProducts([]);
    } catch {
      setErrorMessage(
        `Network error submitting enquiry. Contact ${BRAND_INFO.businessName} at ${BRAND_INFO.mobile}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Luxury Official Contact & Location Summary Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Card interactive>
          <CardContent className="space-y-3 pt-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/35 bg-obsidian text-gold">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              {dict.contact.officialMobile}
            </p>
            <p className="font-serif text-2xl text-ivory">{BRAND_INFO.mobile}</p>
            {confirmedTelHref ? (
              <a
                href={confirmedTelHref}
                className="inline-flex text-xs font-medium text-gold underline-offset-4 hover:underline"
              >
                {isPunjabi ? "ਫ਼ੋਨ ਕਾਲ ਕਰਨ ਲਈ ਟੈਪ ਕਰੋ" : "Tap to place telephone call"}
              </a>
            ) : (
              <p className="text-xs text-ivory-subtle">
                Click-to-call activates once country code is confirmed.
              </p>
            )}
          </CardContent>
        </Card>

        <Card interactive>
          <CardContent className="space-y-3 pt-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/35 bg-obsidian text-gold">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              {dict.contact.farmAddress}
            </p>
            <p className="font-serif text-2xl text-ivory">{dict.brand.address}</p>
            <p className="text-xs text-ivory-subtle">
              {verifiedFullAddress || `${dict.brand.name} • ${dict.brand.established}`}
            </p>
          </CardContent>
        </Card>

        <Card interactive>
          <CardContent className="space-y-3 pt-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/35 bg-obsidian text-gold">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              {dict.contact.operatingHours}
            </p>
            <p className="font-serif text-xl text-ivory">
              {businessHours || dict.contact.operatingHoursValue}
            </p>
            <p className="text-xs text-ivory-subtle">
              {isPunjabi
                ? "ਫਾਰਮ ਮਾਲਕ ਵੱਲੋਂ ਸਮਾਂ ਸਾਰਣੀ ਪੁਸ਼ਟੀ ਹੋਣ 'ਤੇ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤੀ ਜਾਵੇਗੀ।"
                : "Published once operating schedule is supplied by the farm owner."}
            </p>
          </CardContent>
        </Card>

        <Card interactive>
          <CardContent className="space-y-3 pt-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-emerald/50 bg-obsidian text-emerald-light">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-emerald-light uppercase">
              {dict.contact.whatsappEnquiry}
            </p>
            {whatsappActive && whatsappUrl ? (
              <>
                <p className="font-serif text-xl text-ivory">
                  {isPunjabi ? "ਤੁਰੰਤ ਚੈਟ ਤਿਆਰ" : "Instant Chat Ready"}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-xs font-medium text-gold underline-offset-4 hover:underline"
                >
                  {isPunjabi ? "ਵਟਸਐਪ ਸੁਨੇਹਾ ਖੋਲ੍ਹੋ →" : "Open Pre-Filled WhatsApp Message →"}
                </a>
              </>
            ) : (
              <>
                <p className="font-serif text-xl text-ivory">{dict.contact.whatsappReady}</p>
                <p className="text-xs text-ivory-subtle">
                  {isPunjabi
                    ? `${BRAND_INFO.mobile} ਉੱਤੇ ਦੇਸ਼ ਕੋਡ ਅਤੇ ਵਟਸਐਪ ਪੁਸ਼ਟੀ ਤੋਂ ਬਾਅਦ ਚਾਲੂ ਹੋਵੇਗਾ।`
                    : `Activates upon country code & WhatsApp confirmation on ${BRAND_INFO.mobile}.`}
                </p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Unified 4-Mode Enquiry Hub Tabs */}
      <div className="space-y-6">
        <div
          role="tablist"
          aria-label="Customer Communication Channels"
          className="flex flex-wrap gap-2.5 border-b border-gold/20 pb-5"
        >
          {(
            [
              { id: "product", label: dict.contact.tabGeneral, icon: MessageSquare },
              { id: "bulk", label: dict.contact.tabBulk, icon: Building2 },
              { id: "visit", label: dict.contact.tabVisit, icon: CalendarCheck2 },
              { id: "feedback", label: dict.contact.tabFeedback, icon: ThumbsUp },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-xs font-medium tracking-[0.05em] transition cursor-pointer ${
                  active
                    ? "border-gold bg-gold text-obsidian shadow-[0_6px_22px_rgba(214,182,110,0.28)]"
                    : "border-gold/25 bg-charcoal text-ivory-muted hover:border-gold/60 hover:text-ivory"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Unified General, Multi-Product & Livestock Enquiry */}
        {activeTab === "product" && (
          <Card className="overflow-hidden border-gold/30">
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
            <CardContent className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                    Direct Farm Desk
                  </p>
                  <h2 className="mt-1 font-serif text-2xl text-ivory sm:text-3xl">
                    Product, Livestock &amp; General Enquiry
                  </h2>
                </div>
                <Badge variant="emerald" showDot>
                  Spam &amp; Duplicate Protected
                </Badge>
              </div>

              <div className="flex items-start gap-2.5 rounded-sm border border-gold/20 bg-obsidian/70 p-4 text-xs text-ivory-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <p>
                  Enquiries submitted here are non-binding requests for verified availability and
                  information—never automated orders or purchase commitments.
                </p>
              </div>

              {receipt && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-sm border border-emerald/55 bg-emerald/15 p-4 text-sm text-ivory"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-light"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">Enquiry Confirmed — Ref: {receipt.referenceCode}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ivory-muted">
                      {receipt.message}
                    </p>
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

              <form onSubmit={handleProductEnquirySubmit} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="hub-website">Website</label>
                  <input
                    id="hub-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Select
                    id="hub-category"
                    label="Enquiry Category *"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                  >
                    <option value="PRODUCT">Dairy Products Enquiry (Multiple Allowed)</option>
                    <option value="COW_MILK">Cow Milk Enquiry</option>
                    <option value="BUFFALO_MILK">Buffalo Milk Enquiry</option>
                    <option value="PANEER">Fresh Paneer Enquiry</option>
                    <option value="GHEE">Desi Ghee Enquiry</option>
                    <option value="CURD">Traditional Curd Enquiry</option>
                    <option value="LIVESTOCK">Livestock Information (Cows / Buffaloes)</option>
                    <option value="GENERAL">General Business Enquiry</option>
                  </Select>

                  <Select
                    id="hub-lang"
                    label="Preferred Language"
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value as "en" | "pa")}
                  >
                    <option value="en">English</option>
                    <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                  </Select>
                </div>

                {/* Multi-Product Chips */}
                <div className="space-y-2">
                  <span className="block text-xs font-medium tracking-[0.08em] text-ivory uppercase">
                    Select Relevant Dairy Products (Optional — Select Multiple)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {productNames.map((name) => {
                      const active = selectedProducts.includes(name);
                      return (
                        <button
                          key={name}
                          type="button"
                          onClick={() => toggleProduct(name)}
                          aria-pressed={active}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                            active
                              ? "border-gold bg-gold text-obsidian"
                              : "border-gold/25 bg-obsidian text-ivory-muted hover:border-gold/60 hover:text-ivory"
                          }`}
                        >
                          {name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Input
                    id="hub-name"
                    label="Customer Name *"
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    error={fieldErrors.customerName?.[0]}
                    required
                  />
                  <Input
                    id="hub-phone"
                    label="Contact Number *"
                    type="tel"
                    placeholder="Your mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    error={fieldErrors.phone?.[0]}
                    required
                  />
                  <Input
                    id="hub-qty"
                    label="Requested Quantity (Optional)"
                    placeholder="e.g. Daily / Weekly / 2 kg"
                    value={requestedQuantity}
                    onChange={(e) => setRequestedQuantity(e.target.value)}
                  />
                </div>

                <Input
                  id="hub-email"
                  label="Email Address (Optional — For Acknowledgement Receipt When Email Is Configured)"
                  type="email"
                  placeholder="Optional"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={fieldErrors.email?.[0]}
                />

                <Textarea
                  id="hub-msg"
                  label="Your Enquiry Message *"
                  placeholder={`Write your message for ${BRAND_INFO.businessName}, ${BRAND_INFO.address}...`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  error={fieldErrors.message?.[0]}
                  required
                />

                <label className="flex items-start gap-2.5 text-xs text-ivory-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-gold"
                  />
                  <span>
                    I consent to {BRAND_INFO.businessName} storing these contact details strictly
                    to respond to my enquiry.
                  </span>
                </label>

                <div className="flex justify-end">
                  <Button type="submit" variant="primary" size="lg" isLoading={submitting}>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Customer Enquiry</span>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* TAB 2: Bulk Supply */}
        {activeTab === "bulk" && <BulkSupplyEnquiryForm />}

        {/* TAB 3: Farm Visit */}
        {activeTab === "visit" && <FarmVisitEnquiryForm />}

        {/* TAB 4: Private Customer Feedback */}
        {activeTab === "feedback" && <CustomerFeedbackForm />}
      </div>

      {/* Verified Farm Location & Map Section (Section 11 — Activates Only After Owner Confirms Exact Location) */}
      <Card className="overflow-hidden border-gold/25">
        <CardContent className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <Badge variant="gold" showDot>
              Verified Location Integration
            </Badge>
            <h2 className="font-serif text-3xl text-ivory">
              {BRAND_INFO.businessName} — {BRAND_INFO.address}
            </h2>
            <p className="text-sm leading-relaxed text-ivory-muted">
              Official Farm Area: <strong className="text-ivory">{BRAND_INFO.address}</strong>{" "}
              ({BRAND_INFO.establishedBadge}). To protect private agricultural areas and ensure
              exact accuracy, interactive map coordinates and turn-by-turn directions activate only
              after the farm owner confirms the exact publicly accessible location pin.
            </p>
          </div>
          <div className="lg:col-span-7">
            {isMapActivated && verifiedMapEmbedUrl ? (
              <iframe
                title={`${BRAND_INFO.businessName} Verified Farm Location`}
                src={verifiedMapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full rounded-md border border-gold/25"
              />
            ) : (
              <div className="flex h-56 flex-col items-center justify-center rounded-md border border-gold/20 bg-obsidian/85 p-6 text-center">
                <MapPin className="mb-3 h-8 w-8 text-gold" aria-hidden="true" />
                <p className="font-serif text-xl text-ivory">{BRAND_INFO.address}</p>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-ivory-muted">
                  Interactive map embed &amp; Directions button are prepared in the Business
                  Settings database and will activate immediately once verified public coordinates
                  are supplied by the farm owner.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
