import { Camera } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export interface LivestockCardProps {
  species: "COW" | "BUFFALO";
  name: string;
  verifiedBreedLabel?: string | null;
  tagCode?: string | null;
  summary?: string | null;
  onViewDetails?: () => void;
}

export function LivestockCard({
  species,
  name,
  verifiedBreedLabel,
  tagCode,
  summary,
  onViewDetails,
}: LivestockCardProps) {
  const isBuffalo = species === "BUFFALO";

  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      <div className="relative flex aspect-[4/3] items-center justify-center border-b border-gold/15 bg-gradient-to-br from-obsidian via-charcoal to-obsidian p-6">
        <div className="flex flex-col items-center text-center">
          <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-obsidian text-gold/80">
            <Camera className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="text-[10px] tracking-[0.2em] text-ivory-subtle uppercase">
            Verified Farm Photograph Slot
          </span>
        </div>

        <div className="absolute left-3.5 top-3.5">
          <Badge variant={isBuffalo ? "emerald" : "gold"} showDot>
            {isBuffalo ? "Our Buffaloes" : "Our Cows"}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-2xl text-ivory">{name}</h3>
          {tagCode && (
            <span className="text-xs tracking-[0.12em] text-ivory-subtle uppercase">{tagCode}</span>
          )}
        </div>

        {verifiedBreedLabel && (
          <p className="mt-1.5 text-xs font-medium tracking-[0.08em] text-gold uppercase">
            Breed: {verifiedBreedLabel}
          </p>
        )}

        {summary && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ivory-muted">{summary}</p>
        )}

        <div className="mt-auto pt-5">
          <Button variant="secondary" size="sm" className="w-full" onClick={onViewDetails}>
            View Details &amp; Enquire
          </Button>
        </div>
      </div>
    </Card>
  );
}
