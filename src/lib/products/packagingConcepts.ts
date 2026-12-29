export interface PackagingConceptSpec {
  id: string;
  conceptType:
    | "GLASS_BOTTLE"
    | "MILK_POUCH"
    | "GHEE_JAR"
    | "PANEER_PACK"
    | "CURD_CONTAINER"
    | "BUTTER_PACK"
    | "LASSI_BOTTLE";
  title: string;
  titlePa: string;
  materialSpec: string;
  labelTreatment: string;
  imageUrl: string;
  imageAlt: string;
  model3dVariant?: "milk-bottle" | "ghee-jar" | "curd-jar";
}

/**
 * Proposed Luxury Packaging Concepts for Ranja Dairy Farmer (Phase 5 Section 5).
 * Clearly disclosed as design proposals pending final physical packaging approval.
 * Zero invented nutrition labels, regulatory seals, or certification marks.
 */
export const BRANDED_PACKAGING_CONCEPTS: PackagingConceptSpec[] = [
  {
    id: "concept-glass-milk-bottle",
    conceptType: "GLASS_BOTTLE",
    title: "Crystal-Clear Glass Milk Bottles",
    titlePa: "ਕੱਚ ਦੀਆਂ ਦੁੱਧ ਦੀਆਂ ਬੋਤਲਾਂ",
    materialSpec: "Heavy-wall transparent glass revealing natural ivory cow milk and rich white buffalo milk.",
    labelTreatment:
      "Matte Jet Black (#080A09) wrap label, Champagne Gold (#D6B66E) metallic twist lid, subtle Emerald Green (#147A50) collar, Est. 2017 & bilingual taglines.",
    imageUrl: "/images/product-cow-milk.jpg",
    imageAlt: "Proposed crystal-clear Ranja Dairy Farmer glass milk bottle packaging concept",
    model3dVariant: "milk-bottle",
  },
  {
    id: "concept-milk-pouch",
    conceptType: "MILK_POUCH",
    title: "Heritage Milk Pouches",
    titlePa: "ਤਾਜ਼ਾ ਦੁੱਧ ਪੈਕ",
    materialSpec: "Food-grade opaque matte obsidian & warm ivory daily delivery pouch format with clean window accent.",
    labelTreatment:
      "Minimal Jet Black & Champagne Gold brand emblem, emerald purity accent line, Ranjeetpur origin badge, zero cluttered graphics.",
    imageUrl: "/images/product-buffalo-milk.jpg",
    imageAlt: "Proposed Ranja Dairy Farmer daily milk packaging concept",
  },
  {
    id: "concept-ghee-jar",
    conceptType: "GHEE_JAR",
    title: "Apothecary Desi Ghee Glass Jars",
    titlePa: "ਦੇਸੀ ਘਿਉ ਦੇ ਕੱਚ ਦੇ ਜਾਰ",
    materialSpec: "Clear faceted glass apothecary jar showcasing the luminous natural golden hue of Desi Ghee.",
    labelTreatment:
      "Brushed Champagne Gold lid, embossed Jet Black front crest with gold foil framing and approved droplet mark.",
    imageUrl: "/images/product-desi-ghee.jpg",
    imageAlt: "Proposed crystal-clear Ranja Dairy Farmer Desi Ghee glass jar packaging concept",
    model3dVariant: "ghee-jar",
  },
  {
    id: "concept-paneer-pack",
    conceptType: "PANEER_PACK",
    title: "Fresh Paneer Glass & Sealed Packs",
    titlePa: "ਤਾਜ਼ਾ ਪਨੀਰ ਪੈਕਿੰਗ",
    materialSpec: "Clear wide-mouth glass jar / vacuum-sealed chilled sleeve revealing fresh snow-white paneer.",
    labelTreatment:
      "Emerald Green vertical tamper-evident ribbon seal with Champagne Gold foil emblem on matte black label.",
    imageUrl: "/images/product-paneer.jpg",
    imageAlt: "Proposed Ranja Dairy Farmer Fresh Paneer packaging concept",
    model3dVariant: "curd-jar",
  },
  {
    id: "concept-curd-container",
    conceptType: "CURD_CONTAINER",
    title: "Artisan Curd (Dahi) Containers",
    titlePa: "ਦਹੀਂ ਦੇ ਕੱਚ ਦੇ ਜਾਰ",
    materialSpec: "Wide-mouth clear glass jar designed for thick naturally set traditional curd.",
    labelTreatment:
      "Brushed Champagne Gold twist lid, matte Jet Black perimeter band with emerald highlight and Est. 2017 mark.",
    imageUrl: "/images/product-curd.jpg",
    imageAlt: "Proposed Ranja Dairy Farmer Curd container packaging concept",
    model3dVariant: "curd-jar",
  },
  {
    id: "concept-butter-pack",
    conceptType: "BUTTER_PACK",
    title: "Farm Butter Crock & Parchment",
    titlePa: "ਤਾਜ਼ਾ ਮੱਖਣ ਪੈਕਿੰਗ",
    materialSpec: "Low-profile clear glass butter crock or gold-trimmed matte parchment wrap preserving natural golden butter color.",
    labelTreatment:
      "Champagne Gold foil typography, subtle emerald corner trim, and Ranja Dairy Farmer crest.",
    imageUrl: "/images/product-butter.jpg",
    imageAlt: "Proposed Ranja Dairy Farmer Butter packaging concept",
    model3dVariant: "ghee-jar",
  },
  {
    id: "concept-lassi-bottle",
    conceptType: "LASSI_BOTTLE",
    title: "Traditional Lassi Glass Carafes",
    titlePa: "ਲੱਸੀ ਦੀਆਂ ਕੱਚ ਦੀਆਂ ਬੋਤਲਾਂ",
    materialSpec: "Tapered crystal-clear glass carafe showcasing naturally creamy traditional lassi.",
    labelTreatment:
      "Brushed gold crown lid, matte obsidian sleeve with Champagne Gold border and bilingual Ranja tagline.",
    imageUrl: "/images/product-lassi.jpg",
    imageAlt: "Proposed Ranja Dairy Farmer Lassi glass carafe packaging concept",
    model3dVariant: "milk-bottle",
  },
];
