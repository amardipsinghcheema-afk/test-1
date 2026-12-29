"use client";

import { FolderOpen, ShieldCheck, Upload } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface MediaLibraryAsset {
  id: string;
  url: string;
  folder: string;
  assetType: string;
  altTextEn: string;
  ownershipSource: string;
  isIllustrative: boolean;
}

export function MediaLibraryModule({
  initialAssets,
  storageBytes,
}: {
  initialAssets: MediaLibraryAsset[];
  storageBytes: number;
}) {
  const [folder, setFolder] = useState<string>("ALL");
  const folders = ["ALL", "HERO", "COWS", "BUFFALOES", "PRODUCTS", "GALLERY", "BRAND", "VIRTUAL_TOUR"];

  const filtered = initialAssets.filter((a) => folder === "ALL" || a.folder === folder);
  const storageMb = (storageBytes / (1024 * 1024)).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-gold/25 bg-charcoal/80 p-4 text-xs">
        <div className="flex items-center gap-3">
          <FolderOpen className="h-5 w-5 text-gold" aria-hidden="true" />
          <div>
            <p className="font-medium text-ivory">
              {initialAssets.length} Registered Brand &amp; Farm Assets • {storageMb} MB Indexed
            </p>
            <p className="text-[11px] text-ivory-subtle">
              Every uploaded file enforces MIME/size validation, alt text, and copyright/ownership attribution.
            </p>
          </div>
        </div>
        <Button type="button" variant="primary" size="sm" onClick={() => window.location.assign("/admin/gallery-tour")}>
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Manage Gallery &amp; Uploads</span>
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {folders.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFolder(f)}
            className={`rounded-sm px-3 py-1.5 text-xs font-medium cursor-pointer ${
              folder === f
                ? "bg-gold text-obsidian"
                : "border border-gold/25 text-ivory-muted hover:text-ivory"
            }`}
          >
            {f.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((asset) => (
          <Card key={asset.id} className="overflow-hidden">
            <div className="relative h-40 w-full bg-obsidian">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset.url}
                alt={asset.altTextEn}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-2.5 left-2.5 flex gap-1.5">
                <Badge variant="gold">{asset.folder}</Badge>
                {asset.isIllustrative && <Badge variant="neutral">Illustrative</Badge>}
              </div>
            </div>
            <CardContent className="space-y-1.5 pt-3.5">
              <p className="line-clamp-1 text-xs font-medium text-ivory">{asset.altTextEn}</p>
              <p className="flex items-center gap-1 text-[11px] text-ivory-subtle">
                <ShieldCheck className="h-3 w-3 text-emerald-light" aria-hidden="true" />
                {asset.ownershipSource}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
