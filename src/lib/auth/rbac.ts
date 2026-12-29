import type { AdminSessionPayload } from "./session";

export const PERMISSION_CODES = {
  OVERVIEW_VIEW: "OVERVIEW_VIEW",
  LIVESTOCK_MANAGE: "LIVESTOCK_MANAGE",
  PRODUCT_MANAGE: "PRODUCT_MANAGE",
  PRICING_MANAGE: "PRICING_MANAGE",
  INVENTORY_MANAGE: "INVENTORY_MANAGE",
  ENQUIRY_MANAGE: "ENQUIRY_MANAGE",
  VISIT_MANAGE: "VISIT_MANAGE",
  BANNER_MANAGE: "BANNER_MANAGE",
  MEDIA_MANAGE: "MEDIA_MANAGE",
  CONTENT_MANAGE: "CONTENT_MANAGE",
  SETTINGS_MANAGE: "SETTINGS_MANAGE",
  SEO_MANAGE: "SEO_MANAGE",
  ANALYTICS_VIEW: "ANALYTICS_VIEW",
  AUDIT_VIEW: "AUDIT_VIEW",
  USER_MANAGE: "USER_MANAGE",
} as const;

export type PermissionCode = (typeof PERMISSION_CODES)[keyof typeof PERMISSION_CODES];

export interface RoleMatrixDefinition {
  code:
    | "SUPER_ADMIN"
    | "FARM_ADMIN"
    | "LIVESTOCK_MANAGER"
    | "PRODUCT_MANAGER"
    | "CONTENT_MANAGER"
    | "ENQUIRY_MANAGER"
    | "READ_ONLY_STAFF";
  name: string;
  description: string;
  permissions: PermissionCode[];
}

export const ENTERPRISE_ROLES: RoleMatrixDefinition[] = [
  {
    code: "SUPER_ADMIN",
    name: "Super Administrator",
    description: "Unrestricted farm-owner control across all modules, branding locks, users, and audit logs.",
    permissions: Object.values(PERMISSION_CODES),
  },
  {
    code: "FARM_ADMIN",
    name: "Farm Administrator",
    description: "Full operational farm administration across livestock, products, inventory, CMS, enquiries, and visits.",
    permissions: [
      "OVERVIEW_VIEW",
      "LIVESTOCK_MANAGE",
      "PRODUCT_MANAGE",
      "PRICING_MANAGE",
      "INVENTORY_MANAGE",
      "ENQUIRY_MANAGE",
      "VISIT_MANAGE",
      "BANNER_MANAGE",
      "MEDIA_MANAGE",
      "CONTENT_MANAGE",
      "SETTINGS_MANAGE",
      "SEO_MANAGE",
      "ANALYTICS_VIEW",
      "AUDIT_VIEW",
    ],
  },
  {
    code: "LIVESTOCK_MANAGER",
    name: "Livestock Manager",
    description: "Manages cow profiles, buffalo profiles, breed taxonomy, and livestock media.",
    permissions: ["OVERVIEW_VIEW", "LIVESTOCK_MANAGE", "MEDIA_MANAGE"],
  },
  {
    code: "PRODUCT_MANAGER",
    name: "Product Manager",
    description: "Manages dairy products, packaging & 3D assets, pricing, availability, and inventory.",
    permissions: [
      "OVERVIEW_VIEW",
      "PRODUCT_MANAGE",
      "PRICING_MANAGE",
      "INVENTORY_MANAGE",
      "MEDIA_MANAGE",
    ],
  },
  {
    code: "CONTENT_MANAGER",
    name: "Content Manager",
    description: "Manages homepage banners, website CMS pages, farm gallery, virtual tour, and SEO metadata.",
    permissions: [
      "OVERVIEW_VIEW",
      "BANNER_MANAGE",
      "MEDIA_MANAGE",
      "CONTENT_MANAGE",
      "SEO_MANAGE",
    ],
  },
  {
    code: "ENQUIRY_MANAGER",
    name: "Enquiry Manager",
    description: "Manages customer enquiries, commercial bulk supply requests, farm visits, and message templates.",
    permissions: ["OVERVIEW_VIEW", "ENQUIRY_MANAGE", "VISIT_MANAGE"],
  },
  {
    code: "READ_ONLY_STAFF",
    name: "Read-Only Staff",
    description: "View-only access to operational overview and aggregated privacy-conscious analytics.",
    permissions: ["OVERVIEW_VIEW", "ANALYTICS_VIEW"],
  },
];

export function hasPermission(
  session: AdminSessionPayload | null,
  permission: PermissionCode
): boolean {
  if (!session) return false;
  if (session.roleCode === "SUPER_ADMIN") return true;
  return session.permissions.includes(permission);
}

export function assertPermission(
  session: AdminSessionPayload | null,
  permission: PermissionCode
): asserts session is AdminSessionPayload {
  if (!hasPermission(session, permission)) {
    throw new Error(`FORBIDDEN: Missing required permission "${permission}".`);
  }
}
