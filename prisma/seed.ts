import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth/password";
import { EDUCATIONAL_BREED_TAXONOMY } from "../src/lib/livestock/breedTaxonomy";

const prisma = new PrismaClient();

const PERMISSIONS = [
  { code: "OVERVIEW_VIEW", description: "View enterprise dashboard overview" },
  { code: "LIVESTOCK_MANAGE", description: "Manage cow & buffalo profiles and breeds" },
  { code: "PRODUCT_MANAGE", description: "Manage dairy products, categories, and 3D assets" },
  { code: "PRICING_MANAGE", description: "Update packaging prices and availability" },
  { code: "INVENTORY_MANAGE", description: "Manage optional dairy inventory stock adjustments" },
  { code: "ENQUIRY_MANAGE", description: "View and respond to customer & commercial enquiries" },
  { code: "VISIT_MANAGE", description: "Review and approve/decline farm visit requests" },
  { code: "BANNER_MANAGE", description: "Manage homepage hero banners and section visibility" },
  { code: "MEDIA_MANAGE", description: "Upload and organize farm media, gallery & virtual tour assets" },
  { code: "CONTENT_MANAGE", description: "Edit About, History, Values, Privacy Policy & CMS pages" },
  { code: "SETTINGS_MANAGE", description: "Manage official business settings" },
  { code: "SEO_MANAGE", description: "Manage SEO metadata and social previews" },
  { code: "ANALYTICS_VIEW", description: "View privacy-conscious analytics & CSV reports" },
  { code: "AUDIT_VIEW", description: "Inspect immutable administrative audit logs" },
  { code: "USER_MANAGE", description: "Manage administrators, 7-role RBAC matrix, and permissions" },
] as const;

const ROLES: Record<string, { name: string; description: string; permissions: string[] }> = {
  SUPER_ADMIN: {
    name: "Super Administrator",
    description: "Unrestricted farm-owner control across all enterprise dashboard modules.",
    permissions: PERMISSIONS.map((p) => p.code),
  },
  FARM_ADMIN: {
    name: "Farm Administrator",
    description: "Manages daily farm operations, livestock, products, inventory, CMS, visits, and enquiries.",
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
  LIVESTOCK_MANAGER: {
    name: "Livestock Manager",
    description: "Manages cow & buffalo profiles, breed taxonomy, and livestock photographs.",
    permissions: ["OVERVIEW_VIEW", "LIVESTOCK_MANAGE", "MEDIA_MANAGE"],
  },
  PRODUCT_MANAGER: {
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
  CONTENT_MANAGER: {
    name: "Content Manager",
    description: "Manages homepage visual banners, CMS pages, farm gallery, virtual tour, and SEO.",
    permissions: [
      "OVERVIEW_VIEW",
      "BANNER_MANAGE",
      "MEDIA_MANAGE",
      "CONTENT_MANAGE",
      "SEO_MANAGE",
    ],
  },
  ENQUIRY_MANAGER: {
    name: "Enquiry Manager",
    description: "Manages customer enquiries, bulk supply requests, farm visits, and message templates.",
    permissions: ["OVERVIEW_VIEW", "ENQUIRY_MANAGE", "VISIT_MANAGE"],
  },
  READ_ONLY_STAFF: {
    name: "Read-Only Staff",
    description: "Read-only operational overview and privacy-conscious analytics access.",
    permissions: ["OVERVIEW_VIEW", "ANALYTICS_VIEW"],
  },
};

/**
 * Potential dairy categories defined in Phase 1 Specification Section 8.
 * Seeded as DRAFT (`isPublished: false`) so ONLY categories explicitly confirmed
 * and activated by the farm owner appear on the public website.
 */
const DRAFT_CATEGORIES = [
  { slug: "cow-milk", categoryGroup: "MILK_PRODUCTS" as const, nameEn: "Cow Milk", namePa: "ਗਾਂ ਦਾ ਦੁੱਧ", displayOrder: 1 },
  { slug: "buffalo-milk", categoryGroup: "MILK_PRODUCTS" as const, nameEn: "Buffalo Milk", namePa: "ਮੱਝ ਦਾ ਦੁੱਧ", displayOrder: 2 },
  { slug: "other-milk-varieties", categoryGroup: "MILK_PRODUCTS" as const, nameEn: "Other Approved Milk Varieties", namePa: "ਹੋਰ ਦੁੱਧ ਕਿਸਮਾਂ", displayOrder: 3 },
  { slug: "paneer", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Paneer", namePa: "ਪਨੀਰ", displayOrder: 4 },
  { slug: "curd", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Dahi / Curd", namePa: "ਦਹੀਂ", displayOrder: 5 },
  { slug: "desi-ghee", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Desi Ghee", namePa: "ਦੇਸੀ ਘਿਉ", displayOrder: 6 },
  { slug: "butter", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Butter", namePa: "ਮੱਖਣ", displayOrder: 7 },
  { slug: "lassi", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Lassi", namePa: "ਲੱਸੀ", displayOrder: 8 },
  { slug: "buttermilk", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Buttermilk", namePa: "ਮੱਖਣੀ", displayOrder: 9 },
  { slug: "khoya", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Khoya", namePa: "ਖੋਆ", displayOrder: 10 },
  { slug: "cream", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Cream", namePa: "ਮਲਾਈ", displayOrder: 11 },
  { slug: "other-dairy-products", categoryGroup: "TRADITIONAL_DAIRY" as const, nameEn: "Other Dairy Products", namePa: "ਹੋਰ ਡੇਅਰੀ ਉਤਪਾਦ", displayOrder: 12 },
];

async function main() {
  console.log("Seeding Ranja Dairy Farmer enterprise foundation...");

  // 1. Official Locked Business Settings (Section 1)
  await prisma.businessSetting.upsert({
    where: { singletonKey: "OFFICIAL" },
    update: {},
    create: {
      singletonKey: "OFFICIAL",
      businessName: "Ranja Dairy Farmer",
      establishedYear: 2017,
      address: "Ranjeetpur",
      mobile: "2366328231",
      whatsappEnabled: true,
      whatsappNumber: "2366328231",
      taglineEn: "Rooted in Tradition. Rich in Freshness.",
      taglinePa: "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।",
      supportedLocales: ["en", "pa"],
      logoAssetUrl: "/brand/logo-placeholder.svg",
    },
  });

  // 2. Permissions & Roles
  for (const perm of PERMISSIONS) {
    await prisma.permission.upsert({
      where: { code: perm.code },
      update: { description: perm.description },
      create: perm,
    });
  }

  const allPerms = await prisma.permission.findMany();
  const permByCode = new Map(allPerms.map((p) => [p.code, p.id]));

  for (const [code, roleDef] of Object.entries(ROLES)) {
    const role = await prisma.role.upsert({
      where: { code },
      update: { name: roleDef.name, description: roleDef.description },
      create: { code, name: roleDef.name, description: roleDef.description },
    });

    for (const permCode of roleDef.permissions) {
      const permId = permByCode.get(permCode);
      if (!permId) continue;
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: permId } },
        update: {},
        create: { roleId: role.id, permissionId: permId },
      });
    }
  }

  // 3. Draft Dairy Product Categories (unpublished until owner verifies)
  for (const cat of DRAFT_CATEGORIES) {
    await prisma.productCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        ...cat,
        isPublished: false,
      },
    });
  }

  // 3B. Educational Breed Taxonomy (isPresentAtFarm strictly FALSE until owner confirms)
  for (const breed of EDUCATIONAL_BREED_TAXONOMY) {
    await prisma.animalBreed.upsert({
      where: { slug: breed.slug },
      update: {
        nameEn: breed.nameEn,
        namePa: breed.namePa,
        breedGroup: breed.breedGroup,
        originRegion: breed.originRegion,
        descriptionEn: breed.summaryEn,
        generalCharacteristicsEn: breed.generalCharacteristicsEn,
        dairyFarmingNotesEn: breed.dairyFarmingNotesEn,
        imageUrl: breed.imageUrl,
        displayOrder: breed.displayOrder,
      },
      create: {
        slug: breed.slug,
        species: breed.species,
        breedGroup: breed.breedGroup,
        nameEn: breed.nameEn,
        namePa: breed.namePa,
        originRegion: breed.originRegion,
        descriptionEn: breed.summaryEn,
        generalCharacteristicsEn: breed.generalCharacteristicsEn,
        dairyFarmingNotesEn: breed.dairyFarmingNotesEn,
        imageUrl: breed.imageUrl,
        isPresentAtFarm: false,
        isVerified: true,
        displayOrder: breed.displayOrder,
      },
    });
  }

  // 4. Optional Initial Super Admin (only when SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD are provided)
  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const adminName = process.env.SEED_ADMIN_NAME?.trim() || "Ranja Farm Owner";

  if (adminEmail && adminPassword) {
    const superAdminRole = await prisma.role.findUnique({ where: { code: "SUPER_ADMIN" } });
    if (superAdminRole) {
      const passwordHash = await hashPassword(adminPassword);
      await prisma.administrator.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
          email: adminEmail,
          fullName: adminName,
          passwordHash,
          roleId: superAdminRole.id,
          isActive: true,
        },
      });
    }
  }

  console.log("Seed complete. Zero fabricated livestock, prices, or claims inserted.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
