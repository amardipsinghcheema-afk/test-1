import { redactAuditMetadata } from "@/lib/security/sanitize";

export type LogLevel = "info" | "warn" | "error";

/**
 * Production structured JSON logger that automatically redacts secrets, tokens,
 * passwords, and unnecessary personal customer fields.
 */
export function logStructured(
  level: LogLevel,
  event: string,
  context?: Record<string, unknown>
): void {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    service: "ranja-dairy-farmer",
    event,
    ...(context ? { context: redactAuditMetadata(context) } : {}),
  };

  if (level === "error") {
    console.error(JSON.stringify(entry));
  } else if (level === "warn") {
    console.warn(JSON.stringify(entry));
  } else {
    console.info(JSON.stringify(entry));
  }
}
