export interface NavChildItem {
  label: string;
  description?: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  phase?: number;
  children?: NavChildItem[];
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", phase: 3 },
  { label: "Our Farm", href: "/about", phase: 7 },
  {
    label: "Cows & Buffaloes",
    href: "/livestock",
    phase: 4,
    children: [
      {
        label: "Complete Livestock Catalogue",
        description: "Search all cows, buffaloes, featured animals & breeds",
        href: "/livestock",
      },
      {
        label: "Our Cows",
        description: "Verified dairy cow profiles and heritage photography",
        href: "/cows",
      },
      {
        label: "Our Buffaloes",
        description: "Verified buffalo profiles and farm care showcase",
        href: "/buffaloes",
      },
      {
        label: "Dairy Breed Guide",
        description: "Educational taxonomy of Indian & international breeds",
        href: "/breeds",
      },
    ],
  },
  {
    label: "Dairy Products",
    href: "/products",
    phase: 5,
    children: [
      { label: "All Dairy Products", description: "Complete dairy collection overview", href: "/products" },
      { label: "Cow Milk", href: "/products?category=cow-milk" },
      { label: "Buffalo Milk", href: "/products?category=buffalo-milk" },
      { label: "Curd & Lassi", href: "/products?category=curd" },
      { label: "Paneer", href: "/products?category=paneer" },
      { label: "Desi Ghee", href: "/products?category=desi-ghee" },
      { label: "Butter", href: "/products?category=butter" },
    ],
  },
  { label: "Farm Gallery", href: "/gallery", phase: 7 },
  { label: "Contact Us", href: "/contact", phase: 8 },
];

export const FOOTER_PRODUCT_CATEGORIES: NavChildItem[] = [
  { label: "Cow Milk", href: "/products?category=cow-milk" },
  { label: "Buffalo Milk", href: "/products?category=buffalo-milk" },
  { label: "Curd", href: "/products?category=curd" },
  { label: "Paneer", href: "/products?category=paneer" },
  { label: "Desi Ghee", href: "/products?category=desi-ghee" },
  { label: "Butter", href: "/products?category=butter" },
  { label: "Lassi", href: "/products?category=lassi" },
  { label: "Other Dairy Products", href: "/products?category=other-dairy-products" },
];

export const FOOTER_QUICK_LINKS: NavChildItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Farm", href: "/about" },
  { label: "Our Cows", href: "/cows" },
  { label: "Our Buffaloes", href: "/buffaloes" },
  { label: "Farm Gallery", href: "/gallery" },
  { label: "Virtual Farm Tour", href: "/virtual-tour" },
  { label: "Customer Enquiries", href: "/enquiries" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LEGAL_LINKS: NavChildItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Design System", href: "/design-system" },
  { label: "Admin Login", href: "/admin/login" },
];

export interface AdminNavItem {
  id: string;
  label: string;
  href: string;
  permission: string;
}

export const ADMIN_DASHBOARD_MODULES: AdminNavItem[] = [
  { id: "overview", label: "Website Overview", href: "/admin", permission: "OVERVIEW_VIEW" },
  { id: "cows", label: "Cow Management", href: "/admin/cows", permission: "LIVESTOCK_MANAGE" },
  { id: "buffaloes", label: "Buffalo Management", href: "/admin/buffaloes", permission: "LIVESTOCK_MANAGE" },
  { id: "products", label: "Dairy Products", href: "/admin/products", permission: "PRODUCT_MANAGE" },
  { id: "availability", label: "Product Availability", href: "/admin/availability", permission: "PRICING_MANAGE" },
  { id: "pricing", label: "Product Pricing", href: "/admin/pricing", permission: "PRICING_MANAGE" },
  { id: "enquiries", label: "Customer Enquiries", href: "/admin/enquiries", permission: "ENQUIRY_MANAGE" },
  { id: "banners", label: "Homepage Banners", href: "/admin/banners", permission: "BANNER_MANAGE" },
  { id: "media", label: "Farm Media", href: "/admin/media", permission: "MEDIA_MANAGE" },
  { id: "content", label: "Website Content", href: "/admin/content", permission: "CONTENT_MANAGE" },
  { id: "settings", label: "Business Settings", href: "/admin/settings", permission: "SETTINGS_MANAGE" },
  { id: "seo", label: "SEO Management", href: "/admin/seo", permission: "SEO_MANAGE" },
  { id: "users", label: "User Permissions", href: "/admin/users", permission: "USER_MANAGE" },
];
