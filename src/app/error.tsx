"use client";

import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export default function AppErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { isPunjabi, dict, href } = useLocale();

  useEffect(() => {
    // Emit only safe digest without leaking private credentials or customer PII
    console.error("[RanjaBoundary]", error.digest ?? "unexpected_render_error");
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-16 sm:px-6">
      <Card className="w-full border-gold/35">
        <CardContent className="space-y-5 p-8 text-center sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-gold">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            {dict.brand.name}
          </p>
          <h1 className="font-serif text-3xl text-ivory">
            {isPunjabi ? "ਕੁਝ ਤਕਨੀਕੀ ਸਮੱਸਿਆ ਆਈ ਹੈ" : "Something Went Wrong"}
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted">
            {isPunjabi
              ? "ਇਸ ਪੰਨੇ ਨੂੰ ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਥਾਈ ਰੁਕਾਵਟ ਆਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਮੁੱਖ ਪੰਨੇ 'ਤੇ ਵਾਪਸ ਜਾਓ।"
              : "We encountered a temporary issue rendering this page. Please try again or return to the homepage."}
          </p>
          {error.digest && (
            <p className="font-mono text-[11px] text-ivory-subtle">Reference: {error.digest}</p>
          )}
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button type="button" variant="primary" size="md" onClick={reset}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{isPunjabi ? "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ" : "Try Again"}</span>
            </Button>
            <Link href={href("/")}>
              <Button type="button" variant="secondary" size="md">
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>{dict.nav.home}</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
