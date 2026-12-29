import { describe, expect, it } from "vitest";
import { BRAND_INFO, OFFICIAL_PRODUCT_TERMS } from "@/config/brand";
import { DEFAULT_TRANSLATION_ENTRIES } from "@/lib/i18n/defaultTranslations";
import { DICTIONARIES, localizePath } from "@/lib/i18n/dictionaries";
import { resolveLocalizedText } from "@/lib/i18n/localized";

describe("Official Brand Lock & Bilingual EN/PA Terminology", () => {
  it("preserves exact locked official business information", () => {
    expect(BRAND_INFO.businessName).toBe("Ranja Dairy Farmer");
    expect(BRAND_INFO.businessNamePa).toBe("ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ");
    expect(BRAND_INFO.establishedYear).toBe(2017);
    expect(BRAND_INFO.address).toBe("Ranjeetpur");
    expect(BRAND_INFO.mobile).toBe("2366328231");
    expect(BRAND_INFO.tagline).toBe("Rooted in Tradition. Rich in Freshness.");
    expect(BRAND_INFO.taglinePa).toBe("ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।");
    expect(BRAND_INFO.supportedLocales).toEqual(["en", "pa"]);
  });

  it("enforces exact official Punjabi dairy product names including Buttermilk = ਮੱਖਣੀ (zero ਛਾਛ)", () => {
    expect(OFFICIAL_PRODUCT_TERMS.milk.pa).toBe("ਦੁੱਧ");
    expect(OFFICIAL_PRODUCT_TERMS.cowMilk.pa).toBe("ਗਾਂ ਦਾ ਦੁੱਧ");
    expect(OFFICIAL_PRODUCT_TERMS.buffaloMilk.pa).toBe("ਮੱਝ ਦਾ ਦੁੱਧ");
    expect(OFFICIAL_PRODUCT_TERMS.paneer.pa).toBe("ਪਨੀਰ");
    expect(OFFICIAL_PRODUCT_TERMS.curd.pa).toBe("ਦਹੀਂ");
    expect(OFFICIAL_PRODUCT_TERMS.desiGhee.pa).toBe("ਦੇਸੀ ਘਿਉ");
    expect(OFFICIAL_PRODUCT_TERMS.butter.pa).toBe("ਮੱਖਣ");
    expect(OFFICIAL_PRODUCT_TERMS.lassi.pa).toBe("ਲੱਸੀ");
    expect(OFFICIAL_PRODUCT_TERMS.buttermilk.pa).toBe("ਮੱਖਣੀ");
    expect(OFFICIAL_PRODUCT_TERMS.cream.pa).toBe("ਮਲਾਈ");
    expect(OFFICIAL_PRODUCT_TERMS.khoya.pa).toBe("ਖੋਆ");

    const serializedDict = JSON.stringify(DICTIONARIES);
    const serializedDefaults = JSON.stringify(DEFAULT_TRANSLATION_ENTRIES);
    expect(serializedDict).not.toContain("ਛਾਛ");
    expect(serializedDefaults).not.toContain("ਛਾਛ");
    expect(DICTIONARIES.pa.products.buttermilk).toBe("ਮੱਖਣੀ");
  });

  it("enforces exact approved Punjabi navigation labels", () => {
    expect(DICTIONARIES.pa.nav.home).toBe("ਮੁੱਖ ਪੰਨਾ");
    expect(DICTIONARIES.pa.nav.ourFarm).toBe("ਸਾਡਾ ਫਾਰਮ");
    expect(DICTIONARIES.pa.nav.ourCows).toBe("ਸਾਡੀਆਂ ਗਾਵਾਂ");
    expect(DICTIONARIES.pa.nav.ourBuffaloes).toBe("ਸਾਡੀਆਂ ਮੱਝਾਂ");
    expect(DICTIONARIES.pa.nav.dairyProducts).toBe("ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ");
    expect(DICTIONARIES.pa.nav.farmGallery).toBe("ਫਾਰਮ ਦੀਆਂ ਤਸਵੀਰਾਂ");
    expect(DICTIONARIES.pa.nav.contactUs).toBe("ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ");
    expect(DICTIONARIES.pa.nav.exploreProducts).toBe("ਸਾਡੇ ਉਤਪਾਦ ਵੇਖੋ");
    expect(DICTIONARIES.pa.nav.viewDetails).toBe("ਹੋਰ ਜਾਣਕਾਰੀ");
    expect(DICTIONARIES.pa.nav.enquireNow).toBe("ਹੁਣੇ ਪੁੱਛਗਿੱਛ ਕਰੋ");
  });

  it("rewrites locale-specific paths cleanly without touching /admin or /api", () => {
    expect(localizePath("/", "pa")).toBe("/pa");
    expect(localizePath("/products", "pa")).toBe("/pa/products");
    expect(localizePath("/pa/products", "en")).toBe("/products");
    expect(localizePath("/pa", "en")).toBe("/");
    expect(localizePath("/admin/login", "pa")).toBe("/admin/login");
    expect(localizePath("/api/health", "pa")).toBe("/api/health");
  });

  it("falls back to English when a Punjabi translation is blank", () => {
    expect(resolveLocalizedText("pa", "Cow Milk", "ਗਾਂ ਦਾ ਦੁੱਧ")).toBe("ਗਾਂ ਦਾ ਦੁੱਧ");
    expect(resolveLocalizedText("pa", "Cow Milk", "")).toBe("Cow Milk");
    expect(resolveLocalizedText("en", "Cow Milk", "ਗਾਂ ਦਾ ਦੁੱਧ")).toBe("Cow Milk");
  });
});
