export type BreedGroupCode = "INDIAN_COW" | "INTERNATIONAL_CROSSBRED_COW" | "BUFFALO";

export interface BreedTaxonomyEntry {
  slug: string;
  species: "COW" | "BUFFALO";
  breedGroup: BreedGroupCode;
  nameEn: string;
  namePa: string;
  originRegion: string;
  summaryEn: string;
  generalCharacteristicsEn: string;
  dairyFarmingNotesEn: string;
  imageUrl: string;
  imageAlt: string;
  /** Strictly false in educational taxonomy; only set true via verified DB records */
  isPresentAtFarm: boolean;
  displayOrder: number;
}

/**
 * Educational Dairy Breed Taxonomy covering Indian Cow Breeds,
 * International & Crossbred Cows, and Indian Buffalo Breeds (Phase 4 Sections 5, 6 & 11).
 *
 * GOVERNANCE NOTICE:
 * This taxonomy provides general agricultural reference information ONLY.
 * Presence at Ranja Dairy Farmer (`isPresentAtFarm`) defaults to `false` for all breeds
 * until explicitly confirmed by the farm owner in the database.
 */
export const EDUCATIONAL_BREED_TAXONOMY: BreedTaxonomyEntry[] = [
  // ================= INDIAN COW BREEDS =================
  {
    slug: "sahiwal",
    species: "COW",
    breedGroup: "INDIAN_COW",
    nameEn: "Sahiwal",
    namePa: "ਸਾਹੀਵਾਲ",
    originRegion: "Punjab region (undivided Punjab / North-West India)",
    summaryEn:
      "A renowned indigenous zebu dairy cattle breed widely recognized across North India for its resilience in warm climates.",
    generalCharacteristicsEn:
      "Typically reddish-brown to pale red coat, loose supple skin, medium-sized frame, drooping ears, and calm temperament.",
    dairyFarmingNotesEn:
      "Historically valued in traditional Punjab and North Indian dairy farming for heat tolerance and adaptability to regional fodder systems.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Sahiwal educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 1,
  },
  {
    slug: "gir",
    species: "COW",
    breedGroup: "INDIAN_COW",
    nameEn: "Gir",
    namePa: "ਗਿਰ",
    originRegion: "Gir forest & Saurashtra region of Gujarat, India",
    summaryEn:
      "A prominent indigenous Indian dairy cattle breed known for its distinctive domed forehead and curved horns.",
    generalCharacteristicsEn:
      "Coat ranges from pure red to speckled red-and-white; characterized by long pendulous ears and a broad convex forehead.",
    dairyFarmingNotesEn:
      "Well regarded in Indian dairy agriculture for hardy constitution and adaptability across varied agro-climatic zones.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Gir educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 2,
  },
  {
    slug: "red-sindhi",
    species: "COW",
    breedGroup: "INDIAN_COW",
    nameEn: "Red Sindhi",
    namePa: "ਲਾਲ ਸਿੰਧੀ",
    originRegion: "Sindh region (historically conserved across Indian breeding farms)",
    summaryEn:
      "A compact indigenous zebu dairy breed recognized for its deep reddish coat and adaptability.",
    generalCharacteristicsEn:
      "Deep chestnut-red coat, compact symmetrical build, short thick horns, and alert yet docile disposition.",
    dairyFarmingNotesEn:
      "Used both in purebred conservation herds and regional dairy breeding programs due to its hardy tropical resilience.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Red Sindhi educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 3,
  },
  {
    slug: "tharparkar",
    species: "COW",
    breedGroup: "INDIAN_COW",
    nameEn: "Tharparkar",
    namePa: "ਥਾਰਪਾਰਕਰ",
    originRegion: "Thar desert region (Rajasthan & border areas of North-West India)",
    summaryEn:
      "A dual-purpose white-to-light-grey indigenous breed celebrated for desert resilience.",
    generalCharacteristicsEn:
      "White or light silver-grey coat that reflects sunlight, medium-sized sturdy build, and dark hooves and eyelashes.",
    dairyFarmingNotesEn:
      "Adapted to arid and semi-arid grazing conditions, valued in traditional pastoral dairy systems.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Tharparkar educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 4,
  },
  {
    slug: "rathi",
    species: "COW",
    breedGroup: "INDIAN_COW",
    nameEn: "Rathi",
    namePa: "ਰਾਠੀ",
    originRegion: "Bikaner, Ganganagar & Hanumangarh regions of Rajasthan, India",
    summaryEn:
      "A respected North-West Indian milch breed adapted to semi-arid rural dairy farming.",
    generalCharacteristicsEn:
      "Typically brown with white patches or solid brown, medium-framed body, loose dewlap, and gentle temperament.",
    dairyFarmingNotesEn:
      "Traditionally maintained by smallholder dairy households in Rajasthan and bordering northern plains.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Rathi educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 5,
  },
  {
    slug: "kankrej",
    species: "COW",
    breedGroup: "INDIAN_COW",
    nameEn: "Kankrej",
    namePa: "ਕਾਂਕਰੇਜ",
    originRegion: "Banaskantha & Kutch regions of Gujarat and southern Rajasthan, India",
    summaryEn:
      "One of India's heaviest indigenous dual-purpose cattle breeds featuring distinctive lyre-shaped horns.",
    generalCharacteristicsEn:
      "Silver-grey to iron-grey coat, tall imposing stature, large lyre-shaped horns, and a distinctive brisk gait.",
    dairyFarmingNotesEn:
      "Valued historically for both agricultural resilience and steady smallholder dairy support.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Kankrej educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 6,
  },
  {
    slug: "hariana",
    species: "COW",
    breedGroup: "INDIAN_COW",
    nameEn: "Hariana",
    namePa: "ਹਰਿਆਣਾ",
    originRegion: "Rohtak, Hisar, Jind & Karnal districts of Haryana, India",
    summaryEn:
      "A classic North Indian dual-purpose cattle breed closely connected to rural farming across the northern plains.",
    generalCharacteristicsEn:
      "White or light grey coat, compact proportionate body, flat forehead, and short upward-curving horns.",
    dairyFarmingNotesEn:
      "Long integrated into mixed crop-and-dairy farms across Haryana, Punjab, and western Uttar Pradesh.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Hariana educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 7,
  },

  // ================= INTERNATIONAL & CROSSBRED COWS =================
  {
    slug: "holstein-friesian",
    species: "COW",
    breedGroup: "INTERNATIONAL_CROSSBRED_COW",
    nameEn: "Holstein Friesian",
    namePa: "ਹੋਲਸਟੀਨ ਫ੍ਰੀਜ਼ੀਅਨ",
    originRegion: "Netherlands & Northern Germany (widely raised globally)",
    summaryEn:
      "A globally recognized dairy cattle breed distinguished by its black-and-white patterned coat.",
    generalCharacteristicsEn:
      "Large angular dairy frame, black-and-white (occasionally red-and-white) markings, requiring balanced shelter and cooling in hot summers.",
    dairyFarmingNotesEn:
      "Commonly managed in structured modern dairy barns with dedicated climate comfort and balanced nutrition planning.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Holstein Friesian educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 8,
  },
  {
    slug: "jersey",
    species: "COW",
    breedGroup: "INTERNATIONAL_CROSSBRED_COW",
    nameEn: "Jersey",
    namePa: "ਜਰਸੀ",
    originRegion: "Island of Jersey, Channel Islands",
    summaryEn:
      "A compact, gentle international dairy breed recognizable by its fawn coat and dark muzzle.",
    generalCharacteristicsEn:
      "Light fawn to dark brown coat, smaller agile frame, expressive dark eyes, and relatively strong heat adaptability compared to larger European breeds.",
    dairyFarmingNotesEn:
      "Frequently maintained in smallholder and progressive dairy farms for its manageable size and calm disposition.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Jersey educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 9,
  },
  {
    slug: "brown-swiss",
    species: "COW",
    breedGroup: "INTERNATIONAL_CROSSBRED_COW",
    nameEn: "Brown Swiss",
    namePa: "ਬ੍ਰਾਊਨ ਸਵਿਸ",
    originRegion: "Alpine regions of Switzerland",
    summaryEn:
      "One of the oldest European dairy breeds, known for sturdy conformation and light-to-dark brown coloring.",
    generalCharacteristicsEn:
      "Solid greyish-brown coat with lighter muzzle ring, strong legs and hooves, and steady temperament.",
    dairyFarmingNotesEn:
      "Recognized internationally for longevity and durable frame in structured dairy management systems.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Brown Swiss educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 10,
  },
  {
    slug: "ayrshire",
    species: "COW",
    breedGroup: "INTERNATIONAL_CROSSBRED_COW",
    nameEn: "Ayrshire",
    namePa: "ਆਇਰਸ਼ਾਇਰ",
    originRegion: "County of Ayr, Scotland",
    summaryEn:
      "A hardy Scottish dairy cattle breed characterized by red-and-white mottled markings.",
    generalCharacteristicsEn:
      "Medium-sized vigorous dairy frame with reddish-brown and white patches and strong grazing capability.",
    dairyFarmingNotesEn:
      "Known in international dairy farming for efficient pasture foraging and steady hardiness.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Ayrshire educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 11,
  },
  {
    slug: "guernsey",
    species: "COW",
    breedGroup: "INTERNATIONAL_CROSSBRED_COW",
    nameEn: "Guernsey",
    namePa: "ਗਰਨਸੀ",
    originRegion: "Isle of Guernsey, Channel Islands",
    summaryEn:
      "A medium-sized fawn-and-white Channel Islands dairy breed recognized for gentle behavior.",
    generalCharacteristicsEn:
      "Golden fawn and white coat, medium dairy conformation, and docile handling traits.",
    dairyFarmingNotesEn:
      "Historically appreciated in pasture-oriented dairy farming systems worldwide.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative dairy cow reference image for Guernsey educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 12,
  },
  {
    slug: "verified-crossbred-cow",
    species: "COW",
    breedGroup: "INTERNATIONAL_CROSSBRED_COW",
    nameEn: "Verified Crossbred Classification",
    namePa: "ਪ੍ਰਮਾਣਿਤ ਕਰਾਸਬ੍ਰੇਡ ਗਾਂ",
    originRegion: "Regional Indian dairy breeding programs",
    summaryEn:
      "A structured classification reserved for verified crossbred dairy cows combining regional adaptability with dairy traits.",
    generalCharacteristicsEn:
      "Appearance varies by verified lineage; documented individually per farm record when confirmed.",
    dairyFarmingNotesEn:
      "Common across progressive Indian dairy farms where climate resilience and modern herd care are paired.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative reference image for Verified Crossbred Cow classification",
    isPresentAtFarm: false,
    displayOrder: 13,
  },

  // ================= BUFFALO BREEDS =================
  {
    slug: "murrah",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Murrah",
    namePa: "ਮੁਰਾਹ",
    originRegion: "Rohtak, Hisar, Jind & Karnal (Haryana) and Punjab, India",
    summaryEn:
      "India's premier riverine dairy buffalo breed, celebrated across Punjab and Haryana for its jet-black coat and tightly curled horns.",
    generalCharacteristicsEn:
      "Deep jet-black skin and coat, massive well-balanced wedge frame, short tightly spiral-curled horns, and calm farm presence.",
    dairyFarmingNotesEn:
      "Widely regarded as a cornerstone of North Indian traditional and commercial buffalo dairy farming.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Murrah educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 14,
  },
  {
    slug: "nili-ravi",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Nili-Ravi",
    namePa: "ਨੀਲੀ-ਰਾਵੀ",
    originRegion: "Sutlej & Ravi river valleys of Punjab",
    summaryEn:
      "A proud heritage dairy buffalo breed of Punjab named after the Nili Bar and Ravi river tracts.",
    generalCharacteristicsEn:
      "Black coat often accented by distinct white markings on forehead, face, muzzle, legs, and tail switch (known traditionally as Panch Kalyani), with wall eyes.",
    dairyFarmingNotesEn:
      "Deeply woven into Punjab's rural dairy heritage and prized in traditional family dairy farms.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Nili-Ravi educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 15,
  },
  {
    slug: "jaffarabadi",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Jaffarabadi",
    namePa: "ਜਾਫ਼ਰਾਬਾਦੀ",
    originRegion: "Saurashtra & Gir regions of Gujarat, India",
    summaryEn:
      "One of the heaviest Indian buffalo breeds, distinguishable by its broad prominent forehead and heavy downward-sweeping horns.",
    generalCharacteristicsEn:
      "Massive deep-bodied black frame, prominent convex head, thick horns drooping down and curving upward at the tips.",
    dairyFarmingNotesEn:
      "Traditionally maintained by pastoral dairy communities in western India for sturdy rural performance.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Jaffarabadi educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 16,
  },
  {
    slug: "mehsana",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Mehsana",
    namePa: "ਮਹਿਸਾਨਾ",
    originRegion: "Mehsana, Banaskantha & Sabarkantha districts of Gujarat, India",
    summaryEn:
      "A well-known western Indian dairy buffalo breed combining traits historically linked to Murrah and Surti lineages.",
    generalCharacteristicsEn:
      "Mostly jet-black coat, medium-heavy proportionate body, longer head than Murrah, and sickle-shaped less tightly curled horns.",
    dairyFarmingNotesEn:
      "Appreciated across cooperative dairy networks for regular breeding cycles and docile temperament.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Mehsana educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 17,
  },
  {
    slug: "surti",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Surti",
    namePa: "ਸੂਰਤੀ",
    originRegion: "Kaira & Baroda (Vadodara) districts of Gujarat, India",
    summaryEn:
      "A medium-sized, economical Indian dairy buffalo breed noted for its sickle-shaped horns and calm nature.",
    generalCharacteristicsEn:
      "Rusty brown to silver-grey coat, flat sickle-shaped horns, two distinct light collars around the jaw and brisket.",
    dairyFarmingNotesEn:
      "Well suited to smallholder dairy households due to moderate feed requirements and easy handling.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Surti educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 18,
  },
  {
    slug: "bhadawari",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Bhadawari",
    namePa: "ਭਦਾਵਰੀ",
    originRegion: "Agra & Etawah (Uttar Pradesh) and Bhind/Morena (Madhya Pradesh)",
    summaryEn:
      "A compact copper-colored indigenous buffalo breed adapted to rugged ravine terrain and extreme summers.",
    generalCharacteristicsEn:
      "Distinctive copper-colored coat, wedge-shaped medium build, white chevrons on the lower neck, and horns curving backward and upward.",
    dairyFarmingNotesEn:
      "Recognized in indigenous conservation efforts for efficient conversion of coarse regional fodder.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Bhadawari educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 19,
  },
  {
    slug: "nagpuri",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Nagpuri",
    namePa: "ਨਾਗਪੁਰੀ",
    originRegion: "Vidarbha region of Maharashtra, India",
    summaryEn:
      "A resilient central Indian riverine buffalo breed instantly recognized by its long flat sword-like horns.",
    generalCharacteristicsEn:
      "Black coat occasionally with white leg/face patches, long flat horns sweeping backward along the neck, hardy build.",
    dairyFarmingNotesEn:
      "Well adapted to high ambient temperatures and traditional semi-intensive dairy practices in central India.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Nagpuri educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 20,
  },
  {
    slug: "pandharpuri",
    species: "BUFFALO",
    breedGroup: "BUFFALO",
    nameEn: "Pandharpuri",
    namePa: "ਪੰਢਰਪੁਰੀ",
    originRegion: "Solapur, Kolhapur & Sangli districts of Maharashtra, India",
    summaryEn:
      "A distinctive western-central Indian buffalo breed notable for exceptionally long narrow horns.",
    generalCharacteristicsEn:
      "Medium-sized black body, narrow elongated face, very long horns extending past the shoulder blades.",
    dairyFarmingNotesEn:
      "Valued in regional pastoral farming for hardiness and steady performance under local management conditions.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative water buffalo reference image for Pandharpuri educational breed guide",
    isPresentAtFarm: false,
    displayOrder: 21,
  },
];

export const BREED_GROUP_LABELS: Record<BreedGroupCode, string> = {
  INDIAN_COW: "Indian Cow Breeds",
  INTERNATIONAL_CROSSBRED_COW: "International & Crossbred Cows",
  BUFFALO: "Buffalo Breeds",
};
