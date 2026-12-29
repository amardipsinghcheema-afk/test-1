import { Box, CheckCircle2, Eye, Layers, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Packaging & 3D Asset Management", robots: { index: false, follow: false } };

const PACKAGING_ASSETS = [
  { key: "GLASS_BOTTLE", name: "Natural Glass Milk Bottle", preview: "/images/product-cow-milk.jpg", state: "APPROVED", conceptual: true, format: "Procedural WebGL + GLB Slot" },
  { key: "MILK_POUCH", name: "Branded Milk Pouch", preview: "/images/product-buffalo-milk.jpg", state: "DRAFT", conceptual: true, format: "Procedural WebGL + GLB Slot" },
  { key: "GHEE_JAR", name: "Natural Glass Desi Ghee Jar", preview: "/images/product-desi-ghee.jpg", state: "APPROVED", conceptual: true, format: "Procedural WebGL + GLB Slot" },
  { key: "PANEER_PACK", name: "Obsidian & Gold Paneer Pack", preview: "/images/product-paneer.jpg", state: "DRAFT", conceptual: true, format: "Procedural WebGL + GLB Slot" },
  { key: "CURD_CONTAINER", name: "Traditional Curd Container", preview: "/images/product-curd.jpg", state: "DRAFT", conceptual: true, format: "Procedural WebGL + GLB Slot" },
  { key: "BUTTER_PACK", name: "Artisan Farm Butter Pack", preview: "/images/product-butter.jpg", state: "DRAFT", conceptual: true, format: "Procedural WebGL + GLB Slot" },
  { key: "LASSI_BOTTLE", name: "Chilled Glass Lassi Bottle", preview: "/images/product-lassi.jpg", state: "DRAFT", conceptual: true, format: "Procedural WebGL + GLB Slot" },
];

export default async function AdminPackagingPage() {
  return (
    <AdminProtectedLayout
      permission="PRODUCT_MANAGE"
      pageTitle="Packaging & 3D Asset Studio"
      pageSubtitle="Manage natural-glass packaging concepts, GLB/GLTF 3D models, textures, static fallbacks, and Draft/Approved/Published workflows."
    >
      {() => (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-gold/30 bg-gold/10 p-4 text-xs text-ivory">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="font-semibold text-gold-light">
                  Conceptual Packaging vs. Confirmed Commercial Product Separation
                </p>
                <p className="mt-0.5 text-ivory-muted">
                  All 7 natural-glass &amp; matte-black packaging models carry an explicit{" "}
                  <code className="text-gold">isProposedConcept</code> flag and{" "}
                  <code className="text-gold">DRAFT / APPROVED / PUBLISHED</code> governance state
                  so conceptual designs are never misrepresented as final physical commercial stock.
                </p>
              </div>
            </div>
            <Link href="/products" target="_blank">
              <Button variant="secondary" size="sm">
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Preview 3D Studio
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {PACKAGING_ASSETS.map((asset) => (
              <Card key={asset.key} className="overflow-hidden">
                <div className="relative h-44 w-full overflow-hidden border-b border-gold/15 bg-obsidian">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.preview}
                    alt={`${asset.name} static preview`}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <Badge variant={asset.state === "APPROVED" ? "emerald" : "gold"}>
                      {asset.state}
                    </Badge>
                    {asset.conceptual && <Badge variant="neutral">Concept Proposal</Badge>}
                  </div>
                </div>
                <CardContent className="space-y-3 pt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-serif text-lg text-ivory">{asset.name}</h2>
                      <p className="font-mono text-[11px] text-ivory-subtle">{asset.key}</p>
                    </div>
                    <Box className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  </div>
                  <div className="flex items-center justify-between border-t border-gold/10 pt-3 text-[11px] text-ivory-muted">
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      {asset.format}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-light">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Static Fallback Ready
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </AdminProtectedLayout>
  );
}
