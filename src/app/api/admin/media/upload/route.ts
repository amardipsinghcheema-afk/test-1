import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

const registerMediaSchema = z.object({
  fileName: z.string().trim().min(3).max(180),
  mimeType: z.string().trim(),
  sizeBytes: z.number().int().positive().max(MAX_UPLOAD_BYTES),
  folder: z.enum(["COWS", "BUFFALOES", "GALLERY", "PRODUCTS", "HERO", "BRAND", "VIRTUAL_TOUR"]),
  altTextEn: z.string().trim().min(3).max(240),
  altTextPa: z.string().trim().max(240).optional().nullable(),
  captionEn: z.string().trim().max(300).optional().nullable(),
  publicUrl: z.string().url(),
});

/**
 * Protected media asset registration & validation endpoint for livestock photography.
 * Enforces RBAC, strict MIME allowlist, file size ceilings, and sanitized storage keys.
 */
export async function POST(request: Request) {
  const guard = await requireAdminPermission("MEDIA_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = registerMediaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid media metadata.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (!ALLOWED_IMAGE_MIMES.has(data.mimeType)) {
      return NextResponse.json(
        { ok: false, error: "Unsupported file type. Allowed formats: JPEG, PNG, WebP, AVIF." },
        { status: 415 }
      );
    }

    const safeFileName = data.fileName.replace(/[^a-zA-Z0-9._-]/g, "_").toLowerCase();
    const storageKey = `${data.folder.toLowerCase()}/${Date.now()}-${randomBytes(4).toString("hex")}-${safeFileName}`;

    const asset = await prisma.mediaAsset.create({
      data: {
        url: data.publicUrl,
        storageKey,
        assetType: "IMAGE",
        folder: data.folder,
        altTextEn: data.altTextEn,
        altTextPa: data.altTextPa ?? null,
        captionEn: data.captionEn ?? null,
        sizeBytes: data.sizeBytes,
        mimeType: data.mimeType,
        isPublished: false,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "REGISTER_MEDIA_ASSET",
      entityType: "MediaAsset",
      entityId: asset.id,
      summary: `Registered media asset ${storageKey}`,
    });

    return NextResponse.json({ ok: true, asset }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to register media asset." },
      { status: 500 }
    );
  }
}
