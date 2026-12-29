import { createHash, createHmac, randomBytes } from "crypto";

// ============================================================================
// AUTHENTICATION RATE LIMITING (Sliding Window per IP + Email)
// ============================================================================

const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_LOGIN_ATTEMPTS = 8;
const loginAttempts = new Map<string, number[]>();

export function checkAuthRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const history = (loginAttempts.get(key) ?? []).filter((ts) => now - ts < LOGIN_WINDOW_MS);
  if (history.length >= MAX_LOGIN_ATTEMPTS) {
    const oldest = history[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((LOGIN_WINDOW_MS - (now - oldest)) / 1000));
    loginAttempts.set(key, history);
    return { allowed: false, retryAfterSec };
  }
  history.push(now);
  loginAttempts.set(key, history);
  return { allowed: true, retryAfterSec: 0 };
}

export function resetAuthRateLimit(key: string): void {
  loginAttempts.delete(key);
}

// ============================================================================
// CRYPTOGRAPHIC PASSWORD RESET TOKENS (SHA-256 Hashed — Never Plaintext)
// ============================================================================

export function generatePasswordResetToken(): { rawToken: string; tokenHash: string } {
  const rawToken = randomBytes(32).toString("base64url");
  const tokenHash = hashResetToken(rawToken);
  return { rawToken, tokenHash };
}

export function hashResetToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

// ============================================================================
// OPTIONAL TWO-FACTOR AUTHENTICATION (RFC 6238 TOTP — Zero External Deps)
// ============================================================================

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function generateTotpSecret(bytes = 20): string {
  const buf = randomBytes(bytes);
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function base32Decode(encoded: string): Buffer {
  const cleaned = encoded.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of cleaned) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

function generateTotpAtCounter(secretBase32: string, counter: number): string {
  const key = base32Decode(secretBase32);
  const counterBuf = Buffer.alloc(8);
  counterBuf.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  counterBuf.writeUInt32BE(counter >>> 0, 4);
  const hmac = createHmac("sha1", key).update(counterBuf).digest();
  const offset = (hmac[hmac.length - 1] ?? 0) & 0x0f;
  const code =
    ((((hmac[offset] ?? 0) & 0x7f) << 24) |
      (((hmac[offset + 1] ?? 0) & 0xff) << 16) |
      (((hmac[offset + 2] ?? 0) & 0xff) << 8) |
      ((hmac[offset + 3] ?? 0) & 0xff)) %
    1_000_000;
  return String(code).padStart(6, "0");
}

export function verifyTotpCode(secretBase32: string, code: string, windowSteps = 1): boolean {
  const cleaned = code.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(cleaned)) return false;
  const currentStep = Math.floor(Date.now() / 1000 / 30);
  for (let delta = -windowSteps; delta <= windowSteps; delta += 1) {
    if (generateTotpAtCounter(secretBase32, currentStep + delta) === cleaned) {
      return true;
    }
  }
  return false;
}

export function buildTotpProvisioningUri(email: string, secretBase32: string): string {
  const issuer = encodeURIComponent("Ranja Dairy Farmer Admin");
  const label = encodeURIComponent(`Ranja Dairy Farmer:${email}`);
  return `otpauth://totp/${label}?secret=${secretBase32}&issuer=${issuer}&algorithm=SHA1&digits=6&period=30`;
}
