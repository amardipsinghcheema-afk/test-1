import { describe, expect, it } from "vitest";
import {
  buildTotpProvisioningUri,
  checkAuthRateLimit,
  generatePasswordResetToken,
  generateTotpSecret,
  hashResetToken,
  resetAuthRateLimit,
} from "@/lib/auth/authService";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createAdminSessionToken, verifyAdminSessionToken } from "@/lib/auth/session";
import {
  neutralizeCsvCell,
  redactAuditMetadata,
  sanitizeRichTextHtml,
} from "@/lib/security/sanitize";

describe("Enterprise Security, Cryptography & Sanitization", () => {
  it("hashes passwords with unique random scrypt salts and verifies in constant time", async () => {
    const h1 = await hashPassword("RanjaEnterprise#2026!");
    const h2 = await hashPassword("RanjaEnterprise#2026!");
    expect(h1).toMatch(/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/);
    expect(h1).not.toEqual(h2);
    expect(await verifyPassword("RanjaEnterprise#2026!", h1)).toBe(true);
    expect(await verifyPassword("WrongPassword#2026!", h1)).toBe(false);
    expect(await verifyPassword("anything", "invalid-format")).toBe(false);
  });

  it("signs HS256 JWT admin sessions and rejects tampered tokens", async () => {
    process.env.AUTH_SESSION_SECRET = "unit-test-session-secret-with-more-than-32-characters";
    const { token, jti } = await createAdminSessionToken({
      sub: "admin-1",
      email: "owner@ranjadairyfarmer.local",
      fullName: "Farm Owner",
      roleCode: "SUPER_ADMIN",
      permissions: ["OVERVIEW_VIEW"],
    });
    const decoded = await verifyAdminSessionToken(token);
    expect(decoded?.sub).toBe("admin-1");
    expect(decoded?.jti).toBe(jti);
    expect(decoded?.roleCode).toBe("SUPER_ADMIN");

    const tampered = `${token.slice(0, -4)}AAAA`;
    expect(await verifyAdminSessionToken(tampered)).toBeNull();
  });

  it("generates SHA-256 hashed single-use password reset tokens", () => {
    const { rawToken, tokenHash } = generatePasswordResetToken();
    expect(rawToken.length).toBeGreaterThanOrEqual(32);
    expect(tokenHash).toBe(hashResetToken(rawToken));
    expect(tokenHash).not.toBe(rawToken);
  });

  it("generates valid Base32 TOTP 2FA secrets and otpauth URIs", () => {
    const secret = generateTotpSecret();
    expect(secret).toMatch(/^[A-Z2-7]{32}$/);
    const uri = buildTotpProvisioningUri("owner@ranjadairyfarmer.local", secret);
    expect(uri).toContain("otpauth://totp/");
    expect(uri).toContain(`secret=${secret}`);
  });

  it("enforces sliding-window authentication rate limiting", () => {
    const key = `test-ip-${Date.now()}`;
    for (let i = 0; i < 8; i += 1) {
      expect(checkAuthRateLimit(key).allowed).toBe(true);
    }
    const blocked = checkAuthRateLimit(key);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);
    resetAuthRateLimit(key);
    expect(checkAuthRateLimit(key).allowed).toBe(true);
  });

  it("strips XSS script payloads, iframes, inline handlers, and javascript: URIs from CMS HTML", () => {
    const dirty =
      '<p onclick="alert(1)">Ranja Dairy</p><script>steal()</script><a href="javascript:evil()">Click</a><iframe src="https://evil.test"></iframe>';
    const clean = sanitizeRichTextHtml(dirty);
    expect(clean).toContain("<p>Ranja Dairy</p>");
    expect(clean).not.toContain("<script");
    expect(clean).not.toContain("onclick");
    expect(clean).not.toContain("javascript:");
    expect(clean).not.toContain("<iframe");
  });

  it("neutralizes Excel/CSV formula injection prefixes", () => {
    expect(neutralizeCsvCell("=CMD|' /C calc'!A0")).toBe(`"'=CMD|' /C calc'!A0"`);
    expect(neutralizeCsvCell("+1234")).toBe(`"'+1234"`);
    expect(neutralizeCsvCell("Ranja Dairy Farmer")).toBe(`"Ranja Dairy Farmer"`);
  });

  it("redacts passwords, tokens, and secrets before writing administrative audit metadata", () => {
    const redacted = redactAuditMetadata({
      action: "LOGIN",
      passwordHash: "scrypt$secret",
      sessionToken: "eyJ...",
      totpSecret: "BASE32SECRET",
      safeCount: 5,
    });
    expect(redacted?.passwordHash).toBe("[REDACTED]");
    expect(redacted?.sessionToken).toBe("[REDACTED]");
    expect(redacted?.totpSecret).toBe("[REDACTED]");
    expect(redacted?.safeCount).toBe(5);
  });
});
