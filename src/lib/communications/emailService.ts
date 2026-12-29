import { prisma } from "@/lib/prisma";
import {
  buildBrandedEmailHtml,
  DEFAULT_COMMUNICATION_TEMPLATES,
  renderTemplateString,
} from "./templates";

export interface SendNotificationParams {
  recipientEmail?: string | null;
  templateSlug: string;
  referenceCode: string;
  variables: Record<string, string>;
  consentGiven: boolean;
}

/**
 * Optional Email Notification Service (Phase 8 Section 15).
 * Strictly inactive until EMAIL_PROVIDER_ENABLED="true" and webhook/provider
 * credentials are explicitly configured by the client—never activates paid
 * email services or promotional mailings automatically.
 */
export async function dispatchOptionalEmailNotification(
  params: SendNotificationParams
): Promise<{ status: "SENT" | "FAILED" | "SKIPPED_UNCONFIGURED"; attempts: number }> {
  const providerEnabled =
    process.env.EMAIL_PROVIDER_ENABLED === "true" &&
    Boolean(process.env.EMAIL_WEBHOOK_URL?.trim()) &&
    Boolean(process.env.EMAIL_PROVIDER_API_KEY?.trim());

  const recipient = params.recipientEmail?.trim();
  const template =
    DEFAULT_COMMUNICATION_TEMPLATES.find((t) => t.slug === params.templateSlug) ??
    DEFAULT_COMMUNICATION_TEMPLATES[0]!;

  if (!params.consentGiven || !recipient || !providerEnabled) {
    await logNotification({
      recipient: recipient || "none",
      templateSlug: template.slug,
      referenceCode: params.referenceCode,
      status: "SKIPPED_UNCONFIGURED",
      attempts: 0,
      lastError: !providerEnabled
        ? "Email provider not enabled by client (EMAIL_PROVIDER_ENABLED != true)."
        : "No recipient email or consent supplied.",
    });
    return { status: "SKIPPED_UNCONFIGURED", attempts: 0 };
  }

  const subject = renderTemplateString(template.subjectEn, params.variables);
  const bodyText = renderTemplateString(template.bodyEn, params.variables);
  const html = buildBrandedEmailHtml(subject, bodyText);

  let attempts = 0;
  let lastError: string | null = null;

  for (let tryNum = 1; tryNum <= 3; tryNum++) {
    attempts = tryNum;
    try {
      const res = await fetch(process.env.EMAIL_WEBHOOK_URL!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.EMAIL_PROVIDER_API_KEY}`,
        },
        body: JSON.stringify({
          to: recipient,
          subject,
          text: bodyText,
          html,
          referenceCode: params.referenceCode,
        }),
      });
      if (res.ok) {
        await logNotification({
          recipient,
          templateSlug: template.slug,
          referenceCode: params.referenceCode,
          status: "SENT",
          attempts,
        });
        return { status: "SENT", attempts };
      }
      lastError = `Provider returned HTTP ${res.status}`;
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network error";
    }
  }

  await logNotification({
    recipient,
    templateSlug: template.slug,
    referenceCode: params.referenceCode,
    status: "FAILED",
    attempts,
    lastError,
  });
  return { status: "FAILED", attempts };
}

async function logNotification(entry: {
  recipient: string;
  templateSlug: string;
  referenceCode: string;
  status: string;
  attempts: number;
  lastError?: string | null;
}) {
  if (!process.env.DATABASE_URL) return;
  try {
    await prisma.notificationLog.create({
      data: {
        channel: "EMAIL",
        recipient: entry.recipient,
        templateSlug: entry.templateSlug,
        referenceCode: entry.referenceCode,
        status: entry.status,
        attempts: entry.attempts,
        lastError: entry.lastError ?? null,
      },
    });
  } catch {
    // Non-blocking notification audit log
  }
}
