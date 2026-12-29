import { Box, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { buildWhatsAppEnquiryUrl } from "@/config/brand";

export interface ProductCardProps {
  name: string;
  categoryName: string;
  shortSummary?: string | null;
  availabilityLabel?: string;
  availabilityVariant?: "emerald" | "gold" | "neutral" | "unavailable";
  /** Optional owner-supplied price string (renders "Price Supplied on Enquiry" when omitted) */
  formattedPrice?: string | null;
  has360View?: boolean;
  onEnquire?: () => void;
}

export function ProductCard({
  name,
  categoryName,
  shortSummary,
  availabilityLabel = "Confirmed on Enquiry",
  availabilityVariant = "emerald",
  formattedPrice,
  has360View = false,
  onEnquire,
}: ProductCardProps) {
  const whatsappHref = buildWhatsAppEnquiryUrl({ subject: name });

  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-gold/15 bg-gradient-to-b from-obsidian via-[#0F1713] to-obsidian p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(20,122,80,0.22),transparent_68%)]"
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-gold shadow-[0_0_24px_rgba(214,182,110,0.18)]">
            <Box className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="text-[10px] font-medium tracking-[0.22em] text-gold/80 uppercase">
            Natural Glass Packaging Slot
          </span>
        </div>

        <div className="absolute left-3.5 top-3.5">
          <Badge variant={availabilityVariant} showDot>
            {availabilityLabel}
          </Badge>
        </div>

        {has360View && (
          <div className="absolute right-3.5 top-3.5">
            <Badge variant="gold">360° Ready</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
          {categoryName}
        </p>
        <h3 className="mt-1.5 font-serif text-2xl text-ivory">{name}</h3>
        {shortSummary && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory-muted">
            {shortSummary}
          </p>
        )}

        <div className="mt-auto pt-5">
          <p className="mb-4 text-xs tracking-[0.06em] text-ivory-subtle uppercase">
            {formattedPrice ? formattedPrice : "Price Supplied on Enquiry"}
          </p>
          <div className="flex items-center gap-2.5">
            <Button variant="primary" size="sm" className="flex-1" onClick={onEnquire}>
              Enquire
            </Button>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp enquiry for ${name}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-emerald/60 bg-emerald/15 text-ivory transition hover:bg-emerald/35"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
