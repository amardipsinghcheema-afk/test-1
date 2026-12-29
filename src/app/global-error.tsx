"use client";

import { BRAND_INFO } from "@/config/brand";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-[#080A09] px-4 text-[#FFF8E7]">
        <div className="max-w-md space-y-4 rounded-md border border-[#D6B66E]/35 bg-[#171717] p-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D6B66E] uppercase">
            {BRAND_INFO.businessName}
          </p>
          <h1 className="font-serif text-2xl">Temporary Service Interruption</h1>
          <p className="text-sm text-[#FFF8E7]/75">
            Please refresh to recover cleanly. Official contact: {BRAND_INFO.mobile} ({BRAND_INFO.address}).
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-sm bg-[#D6B66E] px-5 py-2.5 text-xs font-semibold text-[#080A09] cursor-pointer"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
