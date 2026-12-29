import { describe, expect, it } from "vitest";
import {
  assertPermission,
  ENTERPRISE_ROLES,
  hasPermission,
  PERMISSION_CODES,
} from "@/lib/auth/rbac";
import type { AdminSessionPayload } from "@/lib/auth/session";

function makeSession(roleCode: string): AdminSessionPayload {
  const role = ENTERPRISE_ROLES.find((r) => r.code === roleCode);
  return {
    sub: `user-${roleCode}`,
    email: `${roleCode.toLowerCase()}@ranjadairyfarmer.local`,
    fullName: role?.name ?? roleCode,
    roleCode,
    permissions: role ? [...role.permissions] : [],
  };
}

describe("Enterprise 7-Role RBAC Authorization Matrix", () => {
  it("defines all 7 mandatory enterprise administrative roles", () => {
    const codes = ENTERPRISE_ROLES.map((r) => r.code);
    expect(codes).toEqual([
      "SUPER_ADMIN",
      "FARM_ADMIN",
      "LIVESTOCK_MANAGER",
      "PRODUCT_MANAGER",
      "CONTENT_MANAGER",
      "ENQUIRY_MANAGER",
      "READ_ONLY_STAFF",
    ]);
  });

  it("grants SUPER_ADMIN all 15 permissions", () => {
    const superAdmin = makeSession("SUPER_ADMIN");
    for (const perm of Object.values(PERMISSION_CODES)) {
      expect(hasPermission(superAdmin, perm)).toBe(true);
    }
  });

  it("enforces least-privilege separation for specialized roles", () => {
    const livestock = makeSession("LIVESTOCK_MANAGER");
    expect(hasPermission(livestock, "LIVESTOCK_MANAGE")).toBe(true);
    expect(hasPermission(livestock, "PRICING_MANAGE")).toBe(false);
    expect(hasPermission(livestock, "USER_MANAGE")).toBe(false);

    const product = makeSession("PRODUCT_MANAGER");
    expect(hasPermission(product, "PRODUCT_MANAGE")).toBe(true);
    expect(hasPermission(product, "INVENTORY_MANAGE")).toBe(true);
    expect(hasPermission(product, "LIVESTOCK_MANAGE")).toBe(false);

    const readOnly = makeSession("READ_ONLY_STAFF");
    expect(hasPermission(readOnly, "OVERVIEW_VIEW")).toBe(true);
    expect(hasPermission(readOnly, "ANALYTICS_VIEW")).toBe(true);
    expect(hasPermission(readOnly, "SETTINGS_MANAGE")).toBe(false);
    expect(() => assertPermission(readOnly, "SETTINGS_MANAGE")).toThrow(/FORBIDDEN/);
  });

  it("denies all permissions when session is null", () => {
    expect(hasPermission(null, "OVERVIEW_VIEW")).toBe(false);
    expect(() => assertPermission(null, "OVERVIEW_VIEW")).toThrow(/FORBIDDEN/);
  });
});
