import { ArrowLeft, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { BRAND_INFO } from "@/config/brand";

export interface PhasePlaceholderPageProps {
  phaseNumber: number;
  eyebrow: string;
  title: string;
  description: string;
  plannedFeatures: string[];
  homeAnchor?: string;
}

export function PhasePlaceholderPage({
  phaseNumber,
  eyebrow,
  title,
  description,
  plannedFeatures,
  homeAnchor = "/",
}: PhasePlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
      <Card className="overflow-hidden border-gold/30">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
        <CardContent className="space-y-6 p-8 sm:p-12">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="gold" showDot>
              Scheduled for Phase {phaseNumber}
            </Badge>
            <Badge variant="neutral">{BRAND_INFO.businessName}</Badge>
          </div>

          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{eyebrow}</p>
          <h1 className="font-serif text-4xl text-ivory sm:text-5xl">{title}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-ivory-muted">{description}</p>

          <div className="rounded-sm border border-gold/15 bg-obsidian/70 p-6">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
              Planned Capabilities (Phase {phaseNumber})
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-ivory-muted sm:grid-cols-2">
              {plannedFeatures.map((feat) => (
                <li key={feat} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-light" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href={homeAnchor}>
              <Button variant="secondary" size="md">
                <ArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Return to Homepage Preview</span>
              </Button>
            </Link>
            <Link href="/#enquiry">
              <Button variant="primary" size="md">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Send Customer Enquiry</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
