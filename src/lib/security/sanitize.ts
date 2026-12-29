/**
 * Sanitizes CMS rich-text / editorial HTML to strip active script payloads,
 * unsafe tags, inline event handlers, and javascript: URIs.
 */
export function sanitizeRichTextHtml(input: string): string {
  let clean = input
    .replace(/<\s*(script|style|iframe|object|embed|form|meta|link|base)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|meta|link|base)[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*("\s*javascript:[^"]*"|'\s*javascript:[^']*'|javascript:[^\s>]+)/gi, '$1="#"');

  // Limit length defensively
  if (clean.length > 50_000) {
    clean = clean.slice(0, 50_000);
  }
  return clean.trim();
}

/**
 * Prevents spreadsheet formula injection (DDE / Excel =, +, -, @ prefixes)
 * during secure administrative CSV report exports.
 */
export function neutralizeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

/**
 * Redacts sensitive keys before storing metadata in AdminAuditLog so
 * passwords, private tokens, or unnecessary customer PII are never recorded.
 */
export function redactAuditMetadata(
  metadata?: Record<string, unknown>
): Record<string, unknown> | undefined {
  if (!metadata) return undefined;
  const BLOCKED_KEYS = /password|secret|token|hash|cookie|authorization|credit|cvv|otp/i;
  const sanitized: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(metadata)) {
    if (BLOCKED_KEYS.test(k)) {
      sanitized[k] = "[REDACTED]";
    } else if (typeof v === "string" && v.length > 240) {
      sanitized[k] = `${v.slice(0, 240)}…`;
    } else {
      sanitized[k] = v;
    }
  }
  return sanitized;
}
