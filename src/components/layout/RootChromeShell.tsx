"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function RootChromeShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <main id="main-content" className="min-h-dvh flex-1 bg-obsidian text-ivory">
        {children}
      </main>
    );
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </>
  );
}
