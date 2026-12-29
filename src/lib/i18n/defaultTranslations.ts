import { BRAND_INFO, OFFICIAL_PRODUCT_TERMS } from "@/config/brand";

export interface DefaultTranslationEntry {
  namespace: "UI" | "PRODUCT" | "LIVESTOCK" | "BREED" | "PAGE" | "TEMPLATE";
  key: string;
  textEn: string;
  textPa: string;
  status: "DRAFT" | "REVIEW" | "APPROVED" | "PUBLISHED";
}

export const DEFAULT_TRANSLATION_ENTRIES: DefaultTranslationEntry[] = [
  { namespace: "UI", key: "brand.name", textEn: BRAND_INFO.businessName, textPa: BRAND_INFO.businessNamePa, status: "PUBLISHED" },
  { namespace: "UI", key: "brand.tagline", textEn: BRAND_INFO.tagline, textPa: BRAND_INFO.taglinePa, status: "PUBLISHED" },
  { namespace: "UI", key: "nav.home", textEn: "Home", textPa: "ਮੁੱਖ ਪੰਨਾ", status: "PUBLISHED" },
  { namespace: "UI", key: "nav.ourFarm", textEn: "Our Farm", textPa: "ਸਾਡਾ ਫਾਰਮ", status: "PUBLISHED" },
  { namespace: "UI", key: "nav.ourCows", textEn: "Our Cows", textPa: "ਸਾਡੀਆਂ ਗਾਵਾਂ", status: "PUBLISHED" },
  { namespace: "UI", key: "nav.ourBuffaloes", textEn: "Our Buffaloes", textPa: "ਸਾਡੀਆਂ ਮੱਝਾਂ", status: "PUBLISHED" },
  { namespace: "UI", key: "nav.dairyProducts", textEn: "Dairy Products", textPa: "ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ", status: "PUBLISHED" },
  { namespace: "UI", key: "nav.farmGallery", textEn: "Farm Gallery", textPa: "ਫਾਰਮ ਦੀਆਂ ਤਸਵੀਰਾਂ", status: "PUBLISHED" },
  { namespace: "UI", key: "nav.contactUs", textEn: "Contact Us", textPa: "ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ", status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.milk", textEn: OFFICIAL_PRODUCT_TERMS.milk.en, textPa: OFFICIAL_PRODUCT_TERMS.milk.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.cow_milk", textEn: OFFICIAL_PRODUCT_TERMS.cowMilk.en, textPa: OFFICIAL_PRODUCT_TERMS.cowMilk.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.buffalo_milk", textEn: OFFICIAL_PRODUCT_TERMS.buffaloMilk.en, textPa: OFFICIAL_PRODUCT_TERMS.buffaloMilk.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.paneer", textEn: OFFICIAL_PRODUCT_TERMS.paneer.en, textPa: OFFICIAL_PRODUCT_TERMS.paneer.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.curd", textEn: OFFICIAL_PRODUCT_TERMS.curd.en, textPa: OFFICIAL_PRODUCT_TERMS.curd.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.desi_ghee", textEn: OFFICIAL_PRODUCT_TERMS.desiGhee.en, textPa: OFFICIAL_PRODUCT_TERMS.desiGhee.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.butter", textEn: OFFICIAL_PRODUCT_TERMS.butter.en, textPa: OFFICIAL_PRODUCT_TERMS.butter.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.lassi", textEn: OFFICIAL_PRODUCT_TERMS.lassi.en, textPa: OFFICIAL_PRODUCT_TERMS.lassi.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.buttermilk", textEn: OFFICIAL_PRODUCT_TERMS.buttermilk.en, textPa: OFFICIAL_PRODUCT_TERMS.buttermilk.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.cream", textEn: OFFICIAL_PRODUCT_TERMS.cream.en, textPa: OFFICIAL_PRODUCT_TERMS.cream.pa, status: "PUBLISHED" },
  { namespace: "PRODUCT", key: "product.khoya", textEn: OFFICIAL_PRODUCT_TERMS.khoya.en, textPa: OFFICIAL_PRODUCT_TERMS.khoya.pa, status: "PUBLISHED" },
  { namespace: "PAGE", key: "page.about_history", textEn: "Verified Farm History (Est. 2017)", textPa: "ਪ੍ਰਮਾਣਿਤ ਫਾਰਮ ਇਤਿਹਾਸ (ਸਥਾਪਨਾ 2017)", status: "REVIEW" },
  { namespace: "LIVESTOCK", key: "livestock.farm_profiles_intro", textEn: "Individual verified cow & buffalo descriptions (owner confirmation pending)", textPa: "", status: "DRAFT" },
];
