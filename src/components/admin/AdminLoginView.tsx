"use client";

import { AlertCircle, CheckCircle2, KeyRound, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { BRAND_INFO } from "@/config/brand";

export function AdminLoginView() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [requires2FA, setRequires2FA] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          ...(totpCode.trim() ? { totpCode: totpCode.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.requires2FA) setRequires2FA(true);
        setError(data.error || "Authentication failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while verifying administrator credentials.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePasswordReset(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/admin/auth/password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to initiate password recovery.");
        return;
      }
      setSuccessMsg(data.message);
    } catch {
      setError("Network error while requesting account recovery.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-obsidian px-4 py-12 sm:px-6">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <BrandLogo variant="stacked" showEstablished href="/" />
          <p className="mt-3 text-xs tracking-[0.2em] text-gold uppercase">
            Enterprise Administration Gateway
          </p>
          <p className="mt-1 font-serif text-sm italic text-ivory-muted">
            {BRAND_INFO.tagline}
          </p>
        </div>

        <Card className="border-gold/30">
          <CardContent className="space-y-6 p-6 sm:p-8">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 rounded-sm border border-gold/20 bg-obsidian p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`rounded-sm py-2 text-xs font-medium transition-colors cursor-pointer ${
                  mode === "login"
                    ? "bg-gold text-obsidian"
                    : "text-ivory-muted hover:text-ivory"
                }`}
              >
                Administrator Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("reset");
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`rounded-sm py-2 text-xs font-medium transition-colors cursor-pointer ${
                  mode === "reset"
                    ? "bg-gold text-obsidian"
                    : "text-ivory-muted hover:text-ivory"
                }`}
              >
                Password Recovery
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-sm border border-red-500/40 bg-red-950/30 p-3 text-xs leading-relaxed text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-sm border border-emerald/45 bg-emerald/15 p-3 text-xs leading-relaxed text-ivory"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-light" aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            {mode === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="admin-email" className="mb-1.5 block text-xs font-medium text-ivory-muted">
                    Administrator Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@ranjadairyfarmer.example"
                    className="w-full rounded-sm border border-gold/25 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory-subtle focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-password" className="mb-1.5 block text-xs font-medium text-ivory-muted">
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your administrator password"
                    className="w-full rounded-sm border border-gold/25 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory-subtle focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-totp" className="mb-1.5 flex items-center justify-between text-xs font-medium text-ivory-muted">
                    <span>Two-Factor Code (TOTP)</span>
                    <span className="text-[11px] text-ivory-subtle">
                      {requires2FA ? "Required" : "Optional unless enabled"}
                    </span>
                  </label>
                  <input
                    id="admin-totp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="6-digit authenticator code"
                    className="w-full rounded-sm border border-gold/25 bg-obsidian px-3.5 py-2.5 font-mono text-sm tracking-[0.25em] text-ivory placeholder:font-sans placeholder:tracking-normal placeholder:text-ivory-subtle focus:border-gold focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full justify-center">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Verifying Credentials..." : "Sign In to Admin Console"}</span>
                </Button>
              </form>
            ) : (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <p className="text-xs leading-relaxed text-ivory-muted">
                  Enter your registered administrator email. Single-use SHA-256 recovery tokens expire
                  after 30 minutes and automatically revoke all previous sessions upon reset.
                </p>
                <div>
                  <label htmlFor="reset-email" className="mb-1.5 block text-xs font-medium text-ivory-muted">
                    Registered Administrator Email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@ranjadairyfarmer.example"
                    className="w-full rounded-sm border border-gold/25 bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory-subtle focus:border-gold focus:outline-none"
                  />
                </div>
                <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full justify-center">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Queueing Recovery..." : "Request Recovery Link"}</span>
                </Button>
              </form>
            )}

            <div className="border-t border-gold/15 pt-4 text-[11px] leading-relaxed text-ivory-subtle">
              <div className="flex items-center gap-1.5 font-medium text-emerald-light">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hardened Security Controls Active</span>
              </div>
              <p className="mt-1">
                scrypt salted password hashing • HttpOnly JWT sessions • Sliding-window rate
                limiting • 7-Role server-side RBAC • Zero shared default passwords.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link href="/" className="text-xs text-ivory-muted underline-offset-4 hover:text-gold hover:underline">
            ← Return to {BRAND_INFO.businessName} Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
