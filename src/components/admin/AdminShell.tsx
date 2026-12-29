"use client";

import {
  BarChart3,
  Box,
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  FolderOpen,
  History,
  Home,
  Inbox,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Package,
  PawPrint,
  Settings,
  ShieldCheck,
  Tags,
  Users,
  Warehouse,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BRAND_INFO } from "@/config/brand";
import type { PermissionCode } from "@/lib/auth/rbac";
import type { AdminSessionPayload } from "@/lib/auth/session";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  permission: PermissionCode;
}

interface NavGroup {
  groupLabel: string;
  items: NavItem[];
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    groupLabel: "Executive",
    items: [
      { label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard, permission: "OVERVIEW_VIEW" },
      { label: "Analytics & Reports", href: "/admin/analytics", icon: BarChart3, permission: "ANALYTICS_VIEW" },
    ],
  },
  {
    groupLabel: "Livestock",
    items: [
      { label: "Cows Management", href: "/admin/cows", icon: PawPrint, permission: "LIVESTOCK_MANAGE" },
      { label: "Buffaloes Management", href: "/admin/buffaloes", icon: PawPrint, permission: "LIVESTOCK_MANAGE" },
      { label: "Breed Taxonomy", href: "/admin/breeds", icon: Tags, permission: "LIVESTOCK_MANAGE" },
    ],
  },
  {
    groupLabel: "Dairy & Packaging",
    items: [
      { label: "Dairy Products", href: "/admin/products", icon: Package, permission: "PRODUCT_MANAGE" },
      { label: "Packaging & 3D Assets", href: "/admin/packaging", icon: Box, permission: "PRODUCT_MANAGE" },
      { label: "Inventory Foundation", href: "/admin/inventory", icon: Warehouse, permission: "INVENTORY_MANAGE" },
    ],
  },
  {
    groupLabel: "Content & Media",
    items: [
      { label: "Homepage Manager", href: "/admin/homepage", icon: Home, permission: "BANNER_MANAGE" },
      { label: "Website CMS", href: "/admin/cms", icon: FileText, permission: "CONTENT_MANAGE" },
      { label: "Bilingual Translations", href: "/admin/translations", icon: Languages, permission: "CONTENT_MANAGE" },
      { label: "Media Library", href: "/admin/media", icon: FolderOpen, permission: "MEDIA_MANAGE" },
      { label: "Gallery & 360° Tour", href: "/admin/gallery-tour", icon: Compass, permission: "MEDIA_MANAGE" },
    ],
  },
  {
    groupLabel: "Customer CRM",
    items: [
      { label: "Customer Enquiries", href: "/admin/enquiries", icon: Inbox, permission: "ENQUIRY_MANAGE" },
      { label: "Farm Visits", href: "/admin/farm-visits", icon: CalendarCheck2, permission: "VISIT_MANAGE" },
      { label: "Communications", href: "/admin/communications", icon: MessageSquareText, permission: "ENQUIRY_MANAGE" },
    ],
  },
  {
    groupLabel: "Governance",
    items: [
      { label: "Website Settings", href: "/admin/settings", icon: Settings, permission: "SETTINGS_MANAGE" },
      { label: "Users & 7-Role RBAC", href: "/admin/users", icon: Users, permission: "USER_MANAGE" },
      { label: "Audit Logs", href: "/admin/audit-logs", icon: History, permission: "AUDIT_VIEW" },
    ],
  },
];

export function AdminShell({
  session,
  pageTitle,
  pageSubtitle,
  children,
}: {
  session: AdminSessionPayload;
  pageTitle: string;
  pageSubtitle?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const canAccess = (perm: PermissionCode) =>
    session.roleCode === "SUPER_ADMIN" || session.permissions.includes(perm);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      setToast("Signed out securely.");
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const sidebarNav = (
    <nav aria-label="Enterprise administration navigation" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {ADMIN_NAV_GROUPS.map((group) => {
        const visibleItems = group.items.filter((item) => canAccess(item.permission));
        if (visibleItems.length === 0) return null;
        return (
          <div key={group.groupLabel}>
            {!collapsed && (
              <p className="mb-1.5 px-2.5 text-[10px] font-semibold tracking-[0.18em] text-ivory-subtle uppercase">
                {group.groupLabel}
              </p>
            )}
            <ul className="space-y-0.5">
              {visibleItems.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.label : undefined}
                      className={`flex items-center gap-2.5 rounded-sm px-2.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "border-l-2 border-gold bg-gold/12 text-gold-light"
                          : "border-l-2 border-transparent text-ivory-muted hover:bg-charcoal-light hover:text-ivory"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-dvh bg-obsidian text-ivory">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden border-r border-gold/20 bg-charcoal/80 transition-[width] duration-200 lg:flex lg:flex-col ${
          collapsed ? "w-[72px]" : "w-64"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-gold/15 px-3">
          <div className="min-w-0">
            <BrandLogo variant={collapsed ? "compact" : "horizontal"} href="/admin" />
          </div>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-sm border border-gold/20 p-1.5 text-ivory-muted hover:border-gold/50 hover:text-gold cursor-pointer"
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        {sidebarNav}

        <div className="border-t border-gold/15 p-3">
          {!collapsed && (
            <div className="mb-2.5 rounded-sm border border-emerald/30 bg-emerald/10 px-2.5 py-2 text-[11px] text-ivory-muted">
              <p className="font-medium text-ivory">{BRAND_INFO.businessName}</p>
              <p className="text-[10px] text-ivory-subtle">
                Est. {BRAND_INFO.establishedYear} • {BRAND_INFO.address}
              </p>
            </div>
          )}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full justify-center"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            {!collapsed && <span>{loggingOut ? "Signing out..." : "Secure Sign Out"}</span>}
          </Button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation menu">
          <div
            className="fixed inset-0 bg-obsidian/80 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-gold/25 bg-charcoal">
            <div className="flex h-16 items-center justify-between border-b border-gold/15 px-4">
              <BrandLogo variant="horizontal" href="/admin" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-sm border border-gold/25 p-1.5 text-ivory-muted hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {sidebarNav}
            <div className="border-t border-gold/15 p-3">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full justify-center"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{loggingOut ? "Signing out..." : "Secure Sign Out"}</span>
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* Operational Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-gold/20 bg-obsidian/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open administration menu"
              className="rounded-sm border border-gold/25 p-2 text-ivory-muted hover:text-gold lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate font-serif text-lg text-ivory sm:text-xl">{pageTitle}</h1>
              {pageSubtitle && (
                <p className="hidden truncate text-xs text-ivory-subtle sm:block">{pageSubtitle}</p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-sm border border-gold/25 px-3 py-1.5 text-xs text-ivory-muted transition-colors hover:border-gold/50 hover:text-gold sm:inline-flex"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-2 rounded-sm border border-gold/20 bg-charcoal px-2.5 py-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-light" aria-hidden="true" />
              <div className="hidden text-left sm:block">
                <p className="text-xs font-medium leading-tight text-ivory">{session.fullName}</p>
                <p className="text-[10px] tracking-wider text-gold uppercase">{session.roleCode}</p>
              </div>
              <Badge variant="gold" className="sm:hidden">
                {session.roleCode}
              </Badge>
            </div>
          </div>
        </header>

        {toast && (
          <div
            role="status"
            className="mx-4 mt-4 rounded-sm border border-emerald/40 bg-emerald/15 px-4 py-2.5 text-xs text-ivory sm:mx-6 lg:mx-8"
          >
            {toast}
          </div>
        )}

        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
