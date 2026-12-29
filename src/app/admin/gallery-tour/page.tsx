import { Compass, ExternalLink, Film, Image as ImageIcon, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Gallery & Virtual Tour Manager", robots: { index: false, follow: false } };

const TOUR_ZONES = [
  { slug: "farm-entrance", name: "Farm Entrance", zoneType: "ENTRANCE", mode: "Artistic 3D Brand Visualization (Awaiting 360° Panorama)", publicApproved: true },
  { slug: "cow-area", name: "Cow Area", zoneType: "COW_AREA", mode: "Artistic 3D Brand Visualization (Awaiting 360° Panorama)", publicApproved: true },
  { slug: "buffalo-area", name: "Buffalo Area", zoneType: "BUFFALO_AREA", mode: "Artistic 3D Brand Visualization (Awaiting 360° Panorama)", publicApproved: true },
  { slug: "feeding-area", name: "Feeding Area", zoneType: "FEEDING_AREA", mode: "Artistic 3D Brand Visualization (Awaiting 360° Panorama)", publicApproved: true },
  { slug: "dairy-display", name: "Dairy Product Display Area", zoneType: "DAIRY_DISPLAY", mode: "Artistic 3D Brand Visualization (Awaiting 360° Panorama)", publicApproved: true },
  { slug: "farm-surroundings", name: "Farm Surroundings", zoneType: "FARM_SURROUNDINGS", mode: "Artistic 3D Brand Visualization (Awaiting 360° Panorama)", publicApproved: true },
];

export default async function AdminGalleryTourPage() {
  return (
    <AdminProtectedLayout
      permission="MEDIA_MANAGE"
      pageTitle="Farm Gallery & 360° Virtual Tour Manager"
      pageSubtitle="Organize all 8 gallery categories, video reels, panoramic tour locations, interactive hotspots, and static fallbacks."
    >
      {() => (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="flex items-center justify-between pt-5">
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">Gallery Categories</p>
                  <p className="mt-1 font-serif text-3xl text-ivory">8</p>
                  <p className="text-xs text-ivory-muted">Cows, Buffaloes, Landscapes, Products, Facilities, Activities, Packaging, Videos</p>
                </div>
                <ImageIcon className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center justify-between pt-5">
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">Video Experience</p>
                  <p className="mt-1 font-serif text-3xl text-ivory">Click-to-Play</p>
                  <p className="text-xs text-ivory-muted">Zero autoplay with sound • Captions supported</p>
                </div>
                <Film className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center justify-between pt-5">
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-ivory-subtle uppercase">Public Tour Zones</p>
                  <p className="mt-1 font-serif text-3xl text-ivory">{TOUR_ZONES.length}</p>
                  <p className="text-xs text-ivory-muted">Private operational zones excluded by policy</p>
                </div>
                <Compass className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="space-y-4 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl text-ivory">Configured Virtual Tour Locations &amp; Hotspots</h2>
                  <p className="text-xs text-ivory-muted">
                    Protected endpoints: <code className="text-gold">/api/admin/gallery</code> &amp;{" "}
                    <code className="text-gold">/api/admin/virtual-tour</code>. Illustrative 3D scenes are strictly labelled as artistic visualizations until real 360° farm panoramas are uploaded.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href="/gallery" target="_blank">
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Public Gallery
                    </Button>
                  </Link>
                  <Link href="/virtual-tour" target="_blank">
                    <Button variant="primary" size="sm">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Virtual Tour
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-gold/10">
                {TOUR_ZONES.map((z) => (
                  <div key={z.slug} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-ivory">{z.name}</p>
                        <p className="text-[11px] text-ivory-subtle">{z.mode}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="neutral">{z.zoneType}</Badge>
                      <Badge variant="emerald" showDot>
                        Public Area Approved
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AdminProtectedLayout>
  );
}
