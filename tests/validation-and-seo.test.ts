import { describe, expect, it } from "vitest";
import { buildLocalBusinessJsonLd } from "@/lib/seo/localBusiness";
import { DEFAULT_COMMUNICATION_TEMPLATES } from "@/lib/communications/templates";
import { buildBilingualAlternates } from "@/lib/i18n/server";

describe("Bilingual SEO, LocalBusiness Structured Data & Communication Integrity", () => {
  it("generates accurate LocalBusiness JSON-LD with zero fabricated coordinates, reviews, or hours", () => {
    const enSchema = buildLocalBusinessJsonLd("en");
    const paSchema = buildLocalBusinessJsonLd("pa");

    expect(enSchema["@type"]).toBe("LocalBusiness");
    expect(enSchema.name).toBe("Ranja Dairy Farmer");
    expect(enSchema.foundingDate).toBe("2017");
    expect(enSchema.telephone).toBe("2366328231");
    expect(enSchema.address.addressLocality).toBe("Ranjeetpur");
    expect(enSchema.knowsLanguage).toEqual(["en", "pa"]);

    expect(paSchema.name).toBe("ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ");
    expect(paSchema.slogan).toBe("ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।");

    // Zero fabricated data assertions
    expect("geo" in enSchema).toBe(false);
    expect("aggregateRating" in enSchema).toBe(false);
    expect("openingHours" in enSchema).toBe(false);
    expect("email" in enSchema).toBe(false);
  });

  it("emits valid hreflang en/pa/x-default canonical alternates", () => {
    const alts = buildBilingualAlternates("/products");
    expect(alts.languages.en).toMatch(/\/products$/);
    expect(alts.languages.pa).toMatch(/\/pa\/products$/);
    expect(alts.languages["x-default"]).toBe(alts.languages.en);
  });

  it("keeps all 7 communication templates aligned with the official Punjabi tagline", () => {
    expect(DEFAULT_COMMUNICATION_TEMPLATES.length).toBe(7);
    const serialized = JSON.stringify(DEFAULT_COMMUNICATION_TEMPLATES);
    expect(serialized).not.toContain("ਛਾਛ");
    expect(serialized).toContain("ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।");
  });
});
