import type { SupportedLocale } from "@/config/brand";

export interface BilingualDictionary {
  brand: {
    name: string;
    established: string;
    address: string;
    tagline: string;
    secondaryTagline: string;
    qualityPledge: string;
  };
  nav: {
    home: string;
    ourFarm: string;
    cowsAndBuffaloes: string;
    ourCows: string;
    ourBuffaloes: string;
    completeLivestock: string;
    breedGuide: string;
    dairyProducts: string;
    allDairyProducts: string;
    farmGallery: string;
    virtualTour: string;
    contactUs: string;
    productEnquiry: string;
    enquireNow: string;
    exploreProducts: string;
    discoverOurFarm: string;
    viewDetails: string;
    skipToContent: string;
  };
  products: {
    milk: string;
    cowMilk: string;
    buffaloMilk: string;
    paneer: string;
    curd: string;
    desiGhee: string;
    butter: string;
    lassi: string;
    buttermilk: string;
    cream: string;
    khoya: string;
    otherDairy: string;
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    exploreAll: string;
    priceOnEnquiry: string;
    availabilityNote: string;
    compareProducts: string;
    viewer3dEyebrow: string;
    viewer3dTitle: string;
    viewer3dSubtitle: string;
    rotateHint: string;
    resetView: string;
    pauseSpin: string;
    resumeSpin: string;
    staticView: string;
    interactive3d: string;
    fullscreen: string;
    conceptDisclosure: string;
  };
  livestock: {
    eyebrow: string;
    cowsTitle: string;
    cowsSubtitle: string;
    buffaloesTitle: string;
    buffaloesSubtitle: string;
    exploreCows: string;
    exploreBuffaloes: string;
    searchPlaceholder: string;
    allAnimals: string;
    featuredAnimals: string;
    resetFilters: string;
    enquireAboutAnimal: string;
    educationalBadge: string;
  };
  farm: {
    storyEyebrow: string;
    storyTitle: string;
    storyLead: string;
    learnMore: string;
    galleryEyebrow: string;
    galleryTitle: string;
    viewGallery: string;
    virtualTourCta: string;
    valuesEyebrow: string;
    valuesTitle: string;
    visitEnquiryTitle: string;
    visitNote: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officialMobile: string;
    farmAddress: string;
    operatingHours: string;
    operatingHoursValue: string;
    whatsappEnquiry: string;
    whatsappReady: string;
    tabGeneral: string;
    tabBulk: string;
    tabVisit: string;
    tabFeedback: string;
    customerName: string;
    phoneNumber: string;
    message: string;
    submitEnquiry: string;
    submitting: string;
    notOrderDisclaimer: string;
    mapTitle: string;
    mapNotice: string;
  };
  footer: {
    quickNavigation: string;
    dairyCategories: string;
    contactUs: string;
    addressLabel: string;
    mobileLabel: string;
    sendEnquiry: string;
    privacyPolicy: string;
    termsConditions: string;
    adminLogin: string;
    disclaimer: string;
  };
}

export const DICTIONARIES: Record<SupportedLocale, BilingualDictionary> = {
  en: {
    brand: {
      name: "Ranja Dairy Farmer",
      established: "Established 2017",
      address: "Ranjeetpur",
      tagline: "Rooted in Tradition. Rich in Freshness.",
      secondaryTagline: "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।",
      qualityPledge: "We take pride in our products — test them anytime, at any lab.",
    },
    nav: {
      home: "Home",
      ourFarm: "Our Farm",
      cowsAndBuffaloes: "Cows & Buffaloes",
      ourCows: "Our Cows",
      ourBuffaloes: "Our Buffaloes",
      completeLivestock: "Complete Livestock Catalogue",
      breedGuide: "Dairy Breed Guide",
      dairyProducts: "Dairy Products",
      allDairyProducts: "All Dairy Products",
      farmGallery: "Farm Gallery",
      virtualTour: "Virtual Farm Tour",
      contactUs: "Contact Us",
      productEnquiry: "Product Enquiry",
      enquireNow: "Enquire Now",
      exploreProducts: "Explore Products",
      discoverOurFarm: "Discover Our Farm",
      viewDetails: "View Details",
      skipToContent: "Skip to main content",
    },
    products: {
      milk: "Milk",
      cowMilk: "Cow Milk",
      buffaloMilk: "Buffalo Milk",
      paneer: "Paneer",
      curd: "Curd",
      desiGhee: "Desi Ghee",
      butter: "Butter",
      lassi: "Lassi",
      buttermilk: "Buttermilk",
      cream: "Cream",
      khoya: "Khoya",
      otherDairy: "Other Dairy Products",
      sectionEyebrow: "Signature Dairy Collection",
      sectionTitle: "Farm-Fresh Dairy Products",
      sectionSubtitle:
        "Thoughtfully crafted dairy essentials presented in natural glass bottles and jars—confirmed directly with our farm in Ranjeetpur.",
      exploreAll: "Explore All Dairy Products",
      priceOnEnquiry: "Confirmed on enquiry",
      availabilityNote: "Availability confirmed directly by Ranja Dairy Farmer.",
      compareProducts: "Compare Products",
      viewer3dEyebrow: "Interactive 3D Packaging Studio",
      viewer3dTitle: "Inspect Our Natural Glass Bottles & Jars",
      viewer3dSubtitle:
        "Rotate 360°, zoom, and explore our conceptual crystal-clear glass packaging celebrating the natural richness of milk and desi ghee.",
      rotateHint: "Drag to rotate 360° • Scroll or pinch to zoom",
      resetView: "Reset View",
      pauseSpin: "Pause Spin",
      resumeSpin: "Resume Spin",
      staticView: "Static Photo",
      interactive3d: "3D Interactive",
      fullscreen: "Fullscreen",
      conceptDisclosure:
        "Conceptual branded packaging proposal shown for visual reference prior to final physical packaging confirmation.",
    },
    livestock: {
      eyebrow: "Verified Heritage Livestock",
      cowsTitle: "Our Cows",
      cowsSubtitle:
        "Dedicated care, tranquil surroundings, and verified public profiles celebrating the dairy cows of Ranja Dairy Farmer.",
      buffaloesTitle: "Our Buffaloes",
      buffaloesSubtitle:
        "Respectful traditional stewardship and verified public profiles of our dairy buffaloes in Ranjeetpur.",
      exploreCows: "Explore Our Cows",
      exploreBuffaloes: "Explore Our Buffaloes",
      searchPlaceholder: "Search by animal name, tag, or breed...",
      allAnimals: "All Animals",
      featuredAnimals: "Featured Animals",
      resetFilters: "Reset Filters",
      enquireAboutAnimal: "Enquire About This Animal",
      educationalBadge: "Educational Breed Reference",
    },
    farm: {
      storyEyebrow: "Our Heritage • Ranjeetpur",
      storyTitle: "Rooted in Tradition Since 2017",
      storyLead:
        "Founded in 2017 in Ranjeetpur, Ranja Dairy Farmer carries forward respectful agricultural stewardship and direct, transparent farm-to-family dairy care.",
      learnMore: "Learn More About Our Farm",
      galleryEyebrow: "Farm Life & Photography",
      galleryTitle: "Farm Gallery Preview",
      viewGallery: "View Complete Gallery",
      virtualTourCta: "360° Virtual Farm Tour",
      valuesEyebrow: "Our Founding Principles",
      valuesTitle: "Tradition, Stewardship & Uncompromising Pride",
      visitEnquiryTitle: "Request a Farm Visit",
      visitNote: "All farm visits require advance confirmation from the farm owner.",
    },
    contact: {
      eyebrow: "Direct Farm Communication",
      title: "Contact Ranja Dairy Farmer",
      subtitle:
        "Connect directly with our farm in Ranjeetpur for dairy product availability, livestock information, commercial bulk supply, or farm visit enquiries.",
      officialMobile: "Official Mobile",
      farmAddress: "Farm Address",
      operatingHours: "Operating Hours",
      operatingHoursValue: "Confirmed Directly by Farm",
      whatsappEnquiry: "WhatsApp Enquiry",
      whatsappReady: "Prepared & Ready",
      tabGeneral: "Dairy & General Enquiry",
      tabBulk: "Bulk Supply & Distributors",
      tabVisit: "Farm Visit Enquiry",
      tabFeedback: "Private Customer Feedback",
      customerName: "Customer Name",
      phoneNumber: "Contact Phone Number",
      message: "Your Enquiry Message",
      submitEnquiry: "Submit Enquiry",
      submitting: "Submitting...",
      notOrderDisclaimer:
        "Submitting an enquiry is not a confirmed order or payment commitment. Availability and details are confirmed directly by Ranja Dairy Farmer.",
      mapTitle: "Ranja Dairy Farmer — Ranjeetpur",
      mapNotice:
        "Interactive farm map coordinates and directions activate once exact publicly accessible coordinates are confirmed by the farm owner.",
    },
    footer: {
      quickNavigation: "Quick Navigation",
      dairyCategories: "Dairy Product Categories",
      contactUs: "Contact Us",
      addressLabel: "Address",
      mobileLabel: "Mobile",
      sendEnquiry: "Enquire Now",
      privacyPolicy: "Privacy Policy",
      termsConditions: "Terms and Conditions",
      adminLogin: "Admin Login",
      disclaimer:
        "*Conceptual studio packaging and illustrative agricultural imagery are presented for visual reference prior to original farm photography and final packaging confirmation.",
    },
  },
  pa: {
    brand: {
      name: "ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ",
      established: "ਸਥਾਪਨਾ 2017",
      address: "ਰਣਜੀਤਪੁਰ",
      tagline: "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।",
      secondaryTagline: "Rooted in Tradition. Rich in Freshness.",
      qualityPledge: "ਸਾਨੂੰ ਆਪਣੇ ਉਤਪਾਦਾਂ 'ਤੇ ਪੂਰਾ ਮਾਣ ਹੈ — ਕਿਸੇ ਵੀ ਸਮੇਂ, ਕਿਸੇ ਵੀ ਲੈਬ ਤੋਂ ਜਾਂਚ ਕਰਵਾਓ।",
    },
    nav: {
      home: "ਮੁੱਖ ਪੰਨਾ",
      ourFarm: "ਸਾਡਾ ਫਾਰਮ",
      cowsAndBuffaloes: "ਗਾਵਾਂ ਅਤੇ ਮੱਝਾਂ",
      ourCows: "ਸਾਡੀਆਂ ਗਾਵਾਂ",
      ourBuffaloes: "ਸਾਡੀਆਂ ਮੱਝਾਂ",
      completeLivestock: "ਪੂਰਾ ਪਸ਼ੂਧਨ ਕੈਟਾਲਾਗ",
      breedGuide: "ਡੇਅਰੀ ਨਸਲਾਂ ਦੀ ਜਾਣਕਾਰੀ",
      dairyProducts: "ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ",
      allDairyProducts: "ਸਾਰੇ ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ",
      farmGallery: "ਫਾਰਮ ਦੀਆਂ ਤਸਵੀਰਾਂ",
      virtualTour: "ਵਰਚੁਅਲ ਫਾਰਮ ਟੂਰ",
      contactUs: "ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
      productEnquiry: "ਹੁਣੇ ਪੁੱਛਗਿੱਛ ਕਰੋ",
      enquireNow: "ਹੁਣੇ ਪੁੱਛਗਿੱਛ ਕਰੋ",
      exploreProducts: "ਸਾਡੇ ਉਤਪਾਦ ਵੇਖੋ",
      discoverOurFarm: "ਸਾਡਾ ਫਾਰਮ ਵੇਖੋ",
      viewDetails: "ਹੋਰ ਜਾਣਕਾਰੀ",
      skipToContent: "ਮੁੱਖ ਸਮੱਗਰੀ 'ਤੇ ਜਾਓ",
    },
    products: {
      milk: "ਦੁੱਧ",
      cowMilk: "ਗਾਂ ਦਾ ਦੁੱਧ",
      buffaloMilk: "ਮੱਝ ਦਾ ਦੁੱਧ",
      paneer: "ਪਨੀਰ",
      curd: "ਦਹੀਂ",
      desiGhee: "ਦੇਸੀ ਘਿਉ",
      butter: "ਮੱਖਣ",
      lassi: "ਲੱਸੀ",
      buttermilk: "ਮੱਖਣੀ",
      cream: "ਮਲਾਈ",
      khoya: "ਖੋਆ",
      otherDairy: "ਹੋਰ ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ",
      sectionEyebrow: "ਖ਼ਾਸ ਡੇਅਰੀ ਉਤਪਾਦ",
      sectionTitle: "ਫਾਰਮ ਦੇ ਤਾਜ਼ੇ ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ",
      sectionSubtitle:
        "ਰਣਜੀਤਪੁਰ ਵਿੱਚ ਸਥਿਤ ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਵੱਲੋਂ ਕੁਦਰਤੀ ਕੱਚ ਦੀਆਂ ਬੋਤਲਾਂ ਅਤੇ ਜਾਰਾਂ ਵਿੱਚ ਪੇਸ਼ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਖ਼ਾਸ ਡੇਅਰੀ ਉਤਪਾਦ।",
      exploreAll: "ਸਾਡੇ ਸਾਰੇ ਉਤਪਾਦ ਵੇਖੋ",
      priceOnEnquiry: "ਕੀਮਤ ਪੁੱਛਗਿੱਛ 'ਤੇ ਦੱਸੀ ਜਾਵੇਗੀ",
      availabilityNote: "ਉਪਲਬਧਤਾ ਸਿੱਧੇ ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਵੱਲੋਂ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।",
      compareProducts: "ਉਤਪਾਦਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ",
      viewer3dEyebrow: "ਇੰਟਰਐਕਟਿਵ 3D ਪੈਕੇਜਿੰਗ ਸਟੂਡੀਓ",
      viewer3dTitle: "ਸਾਡੀਆਂ ਕੁਦਰਤੀ ਕੱਚ ਦੀਆਂ ਬੋਤਲਾਂ ਅਤੇ ਜਾਰ ਵੇਖੋ",
      viewer3dSubtitle:
        "360° ਘੁੰਮਾਓ, ਜ਼ੂਮ ਕਰੋ ਅਤੇ ਗਾਂ ਦੇ ਦੁੱਧ, ਮੱਝ ਦੇ ਦੁੱਧ ਤੇ ਦੇਸੀ ਘਿਉ ਦੀ ਕੁਦਰਤੀ ਕੱਚ ਦੀ ਪੈਕੇਜਿੰਗ ਨੂੰ ਨੇੜਿਓਂ ਵੇਖੋ।",
      rotateHint: "360° ਘੁੰਮਾਉਣ ਲਈ ਖਿੱਚੋ • ਜ਼ੂਮ ਕਰਨ ਲਈ ਸਕ੍ਰੋਲ ਕਰੋ",
      resetView: "ਦ੍ਰਿਸ਼ ਰੀਸੈਟ ਕਰੋ",
      pauseSpin: "ਘੁੰਮਣਾ ਰੋਕੋ",
      resumeSpin: "ਘੁੰਮਣਾ ਚਾਲੂ ਕਰੋ",
      staticView: "ਸਥਿਰ ਤਸਵੀਰ",
      interactive3d: "3D ਇੰਟਰਐਕਟਿਵ",
      fullscreen: "ਪੂਰੀ ਸਕਰੀਨ",
      conceptDisclosure:
        "ਇਹ ਬ੍ਰਾਂਡਡ ਪੈਕੇਜਿੰਗ ਸੰਕਲਪ (Concept Proposal) ਸਿਰਫ਼ ਦ੍ਰਿਸ਼ ਹਵਾਲੇ ਲਈ ਹੈ ਜਦੋਂ ਤੱਕ ਅੰਤਿਮ ਪੈਕੇਜਿੰਗ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੁੰਦੀ।",
    },
    livestock: {
      eyebrow: "ਪ੍ਰਮਾਣਿਤ ਫਾਰਮ ਪਸ਼ੂਧਨ",
      cowsTitle: "ਸਾਡੀਆਂ ਗਾਵਾਂ",
      cowsSubtitle:
        "ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ, ਰਣਜੀਤਪੁਰ ਵਿੱਚ ਸ਼ਾਂਤ ਵਾਤਾਵਰਣ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰ ਦੇਖਭਾਲ ਹੇਠ ਸਾਡੀਆਂ ਡੇਅਰੀ ਗਾਵਾਂ।",
      buffaloesTitle: "ਸਾਡੀਆਂ ਮੱਝਾਂ",
      buffaloesSubtitle:
        "ਰਵਾਇਤੀ ਖੇਤੀ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰ ਪਸ਼ੂ-ਪਾਲਣ ਨਾਲ ਸਾਡੀਆਂ ਡੇਅਰੀ ਮੱਝਾਂ ਦੀ ਪ੍ਰਮਾਣਿਤ ਜਾਣਕਾਰੀ।",
      exploreCows: "ਸਾਡੀਆਂ ਗਾਵਾਂ ਵੇਖੋ",
      exploreBuffaloes: "ਸਾਡੀਆਂ ਮੱਝਾਂ ਵੇਖੋ",
      searchPlaceholder: "ਪਸ਼ੂ ਦਾ ਨਾਮ, ਟੈਗ ਜਾਂ ਨਸਲ ਖੋਜੋ...",
      allAnimals: "ਸਾਰੇ ਪਸ਼ੂ",
      featuredAnimals: "ਖ਼ਾਸ ਪਸ਼ੂ",
      resetFilters: "ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ",
      enquireAboutAnimal: "ਇਸ ਪਸ਼ੂ ਬਾਰੇ ਪੁੱਛਗਿੱਛ ਕਰੋ",
      educationalBadge: "ਨਸਲਾਂ ਦੀ ਜਾਣਕਾਰੀ (ਸਿੱਖਿਆ ਹਵਾਲਾ)",
    },
    farm: {
      storyEyebrow: "ਸਾਡੀ ਵਿਰਾਸਤ • ਰਣਜੀਤਪੁਰ",
      storyTitle: "2017 ਤੋਂ ਰਵਾਇਤਾਂ ਅਤੇ ਤਾਜ਼ਗੀ ਦੀ ਪਛਾਣ",
      storyLead:
        "2017 ਵਿੱਚ ਰਣਜੀਤਪੁਰ ਵਿਖੇ ਸਥਾਪਿਤ ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਰਵਾਇਤੀ ਡੇਅਰੀ ਖੇਤੀ, ਪਸ਼ੂਆਂ ਦੀ ਸੁਚੱਜੀ ਦੇਖਭਾਲ ਅਤੇ ਗਾਹਕਾਂ ਦੇ ਭਰੋਸੇ ਲਈ ਸਮਰਪਿਤ ਹੈ।",
      learnMore: "ਸਾਡੇ ਫਾਰਮ ਬਾਰੇ ਹੋਰ ਜਾਣਕਾਰੀ",
      galleryEyebrow: "ਫਾਰਮ ਦਾ ਜੀਵਨ ਅਤੇ ਤਸਵੀਰਾਂ",
      galleryTitle: "ਫਾਰਮ ਦੀਆਂ ਤਸਵੀਰਾਂ",
      viewGallery: "ਪੂਰੀ ਗੈਲਰੀ ਵੇਖੋ",
      virtualTourCta: "360° ਵਰਚੁਅਲ ਫਾਰਮ ਟੂਰ",
      valuesEyebrow: "ਸਾਡੇ ਮੁੱਲ",
      valuesTitle: "ਰਵਾਇਤ, ਇਮਾਨਦਾਰੀ ਅਤੇ ਗੁਣਵੱਤਾ 'ਤੇ ਪੂਰਾ ਮਾਣ",
      visitEnquiryTitle: "ਫਾਰਮ ਦੌਰੇ ਲਈ ਪੁੱਛਗਿੱਛ ਕਰੋ",
      visitNote: "ਫਾਰਮ ਦੇ ਦੌਰੇ ਲਈ ਫਾਰਮ ਮਾਲਕ ਦੀ ਅਗਾਊਂ ਪੁਸ਼ਟੀ ਲਾਜ਼ਮੀ ਹੈ।",
    },
    contact: {
      eyebrow: "ਸਿੱਧਾ ਫਾਰਮ ਸੰਪਰਕ",
      title: "ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
      subtitle:
        "ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦਾਂ, ਪਸ਼ੂਧਨ ਦੀ ਜਾਣਕਾਰੀ, ਥੋਕ ਸਪਲਾਈ ਜਾਂ ਫਾਰਮ ਦੌਰੇ ਲਈ ਰਣਜੀਤਪੁਰ ਵਿਖੇ ਸਾਡੇ ਨਾਲ ਸਿੱਧਾ ਸੰਪਰਕ ਕਰੋ।",
      officialMobile: "ਅਧਿਕਾਰਤ ਮੋਬਾਈਲ ਨੰਬਰ",
      farmAddress: "ਫਾਰਮ ਦਾ ਪਤਾ",
      operatingHours: "ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ",
      operatingHoursValue: "ਫਾਰਮ ਵੱਲੋਂ ਸਿੱਧੀ ਪੁਸ਼ਟੀ",
      whatsappEnquiry: "ਵਟਸਐਪ ਪੁੱਛਗਿੱਛ",
      whatsappReady: "ਤਿਆਰ ਹੈ",
      tabGeneral: "ਉਤਪਾਦ ਅਤੇ ਆਮ ਪੁੱਛਗਿੱਛ",
      tabBulk: "ਥੋਕ ਸਪਲਾਈ ਅਤੇ ਵਿਤਰਕ",
      tabVisit: "ਫਾਰਮ ਦੌਰੇ ਦੀ ਪੁੱਛਗਿੱਛ",
      tabFeedback: "ਨਿੱਜੀ ਗਾਹਕ ਸੁਝਾਅ",
      customerName: "ਤੁਹਾਡਾ ਨਾਮ",
      phoneNumber: "ਸੰਪਰਕ ਮੋਬਾਈਲ ਨੰਬਰ",
      message: "ਤੁਹਾਡਾ ਸੁਨੇਹਾ",
      submitEnquiry: "ਹੁਣੇ ਪੁੱਛਗਿੱਛ ਕਰੋ",
      submitting: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
      notOrderDisclaimer:
        "ਪੁੱਛਗਿੱਛ ਭੇਜਣਾ ਕੋਈ ਪੱਕਾ ਆਰਡਰ ਜਾਂ ਭੁਗਤਾਨ ਨਹੀਂ ਹੈ। ਉਪਲਬਧਤਾ ਦੀ ਪੁਸ਼ਟੀ ਸਿੱਧੇ ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਵੱਲੋਂ ਕੀਤੀ ਜਾਵੇਗੀ।",
      mapTitle: "ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ — ਰਣਜੀਤਪੁਰ",
      mapNotice:
        "ਫਾਰਮ ਮਾਲਕ ਵੱਲੋਂ ਜਨਤਕ ਨਕਸ਼ੇ ਦੇ ਸਹੀ ਕੋਆਰਡੀਨੇਟਸ ਦੀ ਪੁਸ਼ਟੀ ਹੋਣ ਉਪਰੰਤ ਇੰਟਰਐਕਟਿਵ ਨਕਸ਼ਾ ਚਾਲੂ ਕੀਤਾ ਜਾਵੇਗਾ।",
    },
    footer: {
      quickNavigation: "ਮੁੱਖ ਲਿੰਕ",
      dairyCategories: "ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ",
      contactUs: "ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
      addressLabel: "ਪਤਾ",
      mobileLabel: "ਮੋਬਾਈਲ",
      sendEnquiry: "ਹੁਣੇ ਪੁੱਛਗਿੱਛ ਕਰੋ",
      privacyPolicy: "ਗੋਪਨੀਯਤਾ ਨੀਤੀ",
      termsConditions: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ",
      adminLogin: "ਐਡਮਿਨ ਲੌਗਇਨ",
      disclaimer:
        "*ਅਸਲ ਫਾਰਮ ਤਸਵੀਰਾਂ ਅਤੇ ਅੰਤਿਮ ਪੈਕੇਜਿੰਗ ਦੀ ਪੁਸ਼ਟੀ ਹੋਣ ਤੱਕ ਸੰਕਲਪ ਸਟੂਡੀਓ ਪੈਕੇਜਿੰਗ ਅਤੇ ਚਿੱਤਰ ਸਿਰਫ਼ ਦ੍ਰਿਸ਼ ਹਵਾਲੇ ਲਈ ਦਿਖਾਏ ਗਏ ਹਨ।",
    },
  },
};

export function localizePath(href: string, locale: SupportedLocale): string {
  if (!href.startsWith("/") || href.startsWith("/admin") || href.startsWith("/api")) {
    return href;
  }
  const clean = href.replace(/^\/pa(?=\/|$|\?|#)/, "") || "/";
  if (locale === "en") return clean;
  if (clean === "/") return "/pa";
  if (clean.startsWith("/#") || clean.startsWith("/?")) return `/pa${clean.slice(1)}`;
  return `/pa${clean}`;
}
