export type CategoryKey =
  | "bridal-gold"
  | "everyday-diamond"
  | "festive-heritage"
  | "rings-bangles";

export interface CategoryMeta {
  key: CategoryKey;
  label: string;
  shortLabel: string;
  tagline: string;
  lookImage: string;
}

export interface JewelryItem {
  id: string;
  name: string;
  category: CategoryKey;
  purity: "22K" | "18K";
  hallmarkLabel: string;
  huid: string;
  weightGrams: number;
  estimatedPriceINR: number;
  studioImage: string;
  modelImage: string;
  origin: string;
  gemstones: string;
  description: string;
  craftNote: string;
  isSignature?: boolean;
}

export interface LookbookCardData {
  id: string;
  category: CategoryKey;
  title: string;
  subtitle: string;
  image: string;
  pieceCount: string;
  purityTag: string;
}

export interface CampaignReelData {
  id: string;
  title: string;
  subtitle: string;
  category: CategoryKey;
  primarySrc: string;
  fallbackSrc: string;
  poster: string;
  durationLabel: string;
}

export interface GoldRateItem {
  label: string;
  purity: string;
  rate: string;
  delta: string;
  up: boolean;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "bridal-gold",
    label: "Bridal Gold",
    shortLabel: "Bridal Gold",
    tagline: "Heirloom 22K Kundan, Polki & Nakshi sets crafted for sacred pheras.",
    lookImage: "/images/model-look-1.jpg",
  },
  {
    key: "everyday-diamond",
    label: "Everyday Diamond",
    shortLabel: "Everyday Diamond",
    tagline: "Refined 18K GIA-certified diamonds made for effortless daily radiance.",
    lookImage: "/images/model-look-2.jpg",
  },
  {
    key: "festive-heritage",
    label: "Festive Heritage",
    shortLabel: "Festive Heritage",
    tagline: "Jaipur Meenakari, Burmese rubies & South Indian temple artistry.",
    lookImage: "/images/model-look-3.jpg",
  },
  {
    key: "rings-bangles",
    label: "Signature Rings & Bangles",
    shortLabel: "Rings & Bangles",
    tagline: "Sculpted 22K kada pairs, navratna signets & solitaire cocktail rings.",
    lookImage: "/images/model-look-4.jpg",
  },
];

export const GOLD_RATES: GoldRateItem[] = [
  { label: "22K Gold", purity: "916 BIS", rate: "₹7,245 / g", delta: "+₹35", up: true },
  { label: "24K Gold", purity: "999 Pure", rate: "₹7,904 / g", delta: "+₹40", up: true },
  { label: "18K Gold", purity: "750 BIS", rate: "₹5,928 / g", delta: "+₹26", up: true },
  { label: "Silver", purity: "999 Fine", rate: "₹96.40 / g", delta: "-₹0.80", up: false },
  { label: "Platinum", purity: "Pt 950", rate: "₹3,190 / g", delta: "+₹18", up: true },
];

export const BIS_TRUST_ITEMS: string[] = [
  "BIS 916 Hallmarked Purity",
  "6-Digit HUID Verified",
  "100% Transparent Gold Weight",
  "Zero-Deduction Old Gold Exchange",
  "IGI & GIA Certified Diamonds",
  "Lifetime Heritage Maintenance",
  "Insured Vault-to-Home Delivery",
  "Private Bridal Suite Consultations",
];

export const LOOKBOOK_CARDS: LookbookCardData[] = [
  {
    id: "look-bridal",
    category: "bridal-gold",
    title: "Bridal Gold",
    subtitle: "Layered Polki haars, temple chokers & royal kadas for the wedding trousseau.",
    image: "/images/model-look-1.jpg",
    pieceCount: "8 Editions",
    purityTag: "22K 916 BIS",
  },
  {
    id: "look-diamond",
    category: "everyday-diamond",
    title: "Everyday Diamond",
    subtitle: "Luminous 18K solitaire pendants, tennis bracelets & whisper-light studs.",
    image: "/images/model-look-2.jpg",
    pieceCount: "8 Editions",
    purityTag: "18K IGI Certified",
  },
  {
    id: "look-festive",
    category: "festive-heritage",
    title: "Festive Heritage",
    subtitle: "Jaipur enamelwork, Burmese ruby drops & heirloom crescent chandbalis.",
    image: "/images/model-look-3.jpg",
    pieceCount: "8 Editions",
    purityTag: "22K Heritage",
  },
  {
    id: "look-rings",
    category: "rings-bangles",
    title: "Signature Rings & Bangles",
    subtitle: "Sculptural antique gold kadas stacked with emerald-cut cocktail rings.",
    image: "/images/model-look-4.jpg",
    pieceCount: "8 Editions",
    purityTag: "22K & 18K",
  },
];

export const CAMPAIGN_HERO_VIDEO = {
  title: "The Royal Trousseau Film — 2025 Edition",
  subtitle:
    "Over 420 karigar hours shape a single heirloom choker. Witness hand-granulation, uncut polki setting, and emerald bead stringing inside our atelier.",
  primarySrc: "/videos/bridal-hero.mp4",
  fallbackSrc:
    "https://videos.pexels.com/video-files/9328454/9328454-uhd_4096_2160_25fps.mp4",
  poster: "/images/hero-model.jpg",
};

export const CAMPAIGN_REELS: CampaignReelData[] = [
  {
    id: "reel-1",
    title: "Crimson Velvet & Kundan",
    subtitle: "Styling the Maharani bridal choker for candlelit pheras.",
    category: "bridal-gold",
    primarySrc: "/videos/reel-1.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/30744211/13151593_2160_3840_30fps.mp4",
    poster: "/images/model-look-1.jpg",
    durationLabel: "0:06 Reel",
  },
  {
    id: "reel-2",
    title: "The Golden Hour Solitaire",
    subtitle: "Everyday 18K diamonds paired effortlessly with organza silk.",
    category: "everyday-diamond",
    primarySrc: "/videos/reel-2.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/17173125/17173125-hd_1080_1920_24fps.mp4",
    poster: "/images/model-look-2.jpg",
    durationLabel: "0:05 Reel",
  },
];

export const CATALOG_ITEMS: JewelryItem[] = [
  // ===================== 1. BRIDAL GOLD (8 ITEMS) =====================
  {
    id: "bg-01",
    name: "Maharani Padmavati Polki Choker",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH91A4",
    weightGrams: 78.4,
    estimatedPriceINR: 684000,
    studioImage: "/images/cat-item-1.jpg",
    modelImage: "/images/model-look-1.jpg",
    origin: "Jaipur Atelier, Rajasthan",
    gemstones: "Syndicate Polki, Zambian Emeralds, Basra-Finish Pearls",
    description:
      "Hand-set in open-back kundan jadai with a central lotus polki medallion, finished with delicate green emerald drops and South Sea pearl clusters.",
    craftNote: "340 master karigar hours with reverse green-red meenakari enamel.",
    isSignature: true,
  },
  {
    id: "bg-02",
    name: "Devika Antique Lakshmi Haram",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH92B7",
    weightGrams: 92.6,
    estimatedPriceINR: 792000,
    studioImage: "/images/cat-item-2.jpg",
    modelImage: "/images/model-look-1.jpg",
    origin: "Coimbatore Guild, Tamil Nadu",
    gemstones: "Uncut Kemp Rubies, Freshwater Seed Pearls",
    description:
      "A ceremonial long temple haram featuring deeply embossed lotus and peacock relief medallions with an heirloom deep antique matte gold patina.",
    craftNote: "Traditional Nakshi hand-chiseled finish with adjustable zari dori.",
    isSignature: true,
  },
  {
    id: "bg-03",
    name: "Suryakanta Layered Bridal Rani Haar",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH93C2",
    weightGrams: 114.2,
    estimatedPriceINR: 965000,
    studioImage: "/images/cat-item-6.jpg",
    modelImage: "/images/hero-model.jpg",
    origin: "Kolkata Karigar House, WB",
    gemstones: "Rose-Cut Polki Diamonds, Emerald Beads",
    description:
      "Three cascading strands of filigree-carved 22K gold leaves converging on an opulent crescent pendant designed to drape gracefully across bridal sarees.",
    craftNote: "Ultra-fine wire granulation ensuring supple drape without flipping.",
  },
  {
    id: "bg-04",
    name: "Arundhati Kemp Gold Bridal Jhumkas",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH94D9",
    weightGrams: 28.5,
    estimatedPriceINR: 248000,
    studioImage: "/images/cat-item-4.jpg",
    modelImage: "/images/model-look-1.jpg",
    origin: "Thrissur, Kerala",
    gemstones: "Cabochon Burmese Rubies, White Pearl Drops",
    description:
      "Double-tiered bell jhumkas engineered with balanced weight distribution and ear-chain attachment loops for effortless all-day wedding wear.",
    craftNote: "Hollow-core dome acoustics reduce ear fatigue by 35%.",
  },
  {
    id: "bg-05",
    name: "Rajputana Aad Heritage Collar",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH95E1",
    weightGrams: 64.8,
    estimatedPriceINR: 562000,
    studioImage: "/images/cat-item-8.jpg",
    modelImage: "/images/hero-model.jpg",
    origin: "Bikaner, Rajasthan",
    gemstones: "Uncut Kundan, Hand-Painted Meenakari",
    description:
      "A regal curved collar necklace inspired by royal Udaipur court jewelry, anchored with a fringed curtain of swinging gold ghungroos and pearls.",
    craftNote: "Signature dual-tone reverse enamel signed by the master artisan.",
  },
  {
    id: "bg-06",
    name: "Mayuri Temple Bridal Waist Belt (Oddiyanam)",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH96F3",
    weightGrams: 128.0,
    estimatedPriceINR: 1095000,
    studioImage: "/images/cat-item-5.jpg",
    modelImage: "/images/model-look-1.jpg",
    origin: "Nagercoil, Tamil Nadu",
    gemstones: "Kemp Spinel, Emerald Accents",
    description:
      "Sculptural hinged bridal kamarbandh crowned by twin dancing peacocks flanking an auspicious Gajalakshmi medallion.",
    craftNote: "Flexible articulated back links fit waist sizes 24\" to 38\".",
  },
  {
    id: "bg-07",
    name: "Chandrika Crescent Maang Tikka & Passa Set",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH97G6",
    weightGrams: 22.4,
    estimatedPriceINR: 198000,
    studioImage: "/images/cat-item-7.jpg",
    modelImage: "/images/hero-model.jpg",
    origin: "Lucknow, Uttar Pradesh",
    gemstones: "Flat-Cut Polki, Baroque Pearl Fringe",
    description:
      "Synchronized bridal forehead ornament and side jhoomar crafted in delicate foil-backed kundan with soft silk-thread hair clips.",
    craftNote: "Balanced counterweight clasp keeps centerpiece centered through ceremonies.",
  },
  {
    id: "bg-08",
    name: "Swarna Mangal Bridal Chooda Pair",
    category: "bridal-gold",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "SH98H8",
    weightGrams: 56.2,
    estimatedPriceINR: 478000,
    studioImage: "/images/cat-item-5.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Amritsar & Mumbai",
    gemstones: "Deep Ruby Baguettes, Uncut Diamond Motifs",
    description:
      "Screw-clasp heirloom gold bridal bangles richly chased with floral vines and twin elephant-head finials symbolizing lifelong prosperity.",
    craftNote: "Concealed gold box-lock with dual safety figure-eight latches.",
  },

  // ===================== 2. EVERYDAY DIAMOND (8 ITEMS) =====================
  {
    id: "ed-01",
    name: "Lumiere Solitaire Drop Pendant",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM11A2",
    weightGrams: 4.8,
    estimatedPriceINR: 118000,
    studioImage: "/images/cat-item-3.jpg",
    modelImage: "/images/model-look-2.jpg",
    origin: "Mumbai Fine Atelier",
    gemstones: "0.75 ct VVS1 E-Color Solitaire (GIA)",
    description:
      "A floating gallery-set solitaire pendant suspended from a silky 18K champagne-gold cable chain that catches light with every gentle movement.",
    craftNote: "Laser-inscribed girdle certification matches GIA dossier.",
    isSignature: true,
  },
  {
    id: "ed-02",
    name: "Aanya Diamond Line Tennis Bracelet",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM12B5",
    weightGrams: 11.2,
    estimatedPriceINR: 286000,
    studioImage: "/images/cat-item-3.jpg",
    modelImage: "/images/model-look-2.jpg",
    origin: "Surat & Mumbai",
    gemstones: "3.10 ctw EF-VVS Natural Round Brilliants",
    description:
      "Sixty-two matched round brilliant diamonds articulated in low-profile four-prong baskets designed never to snag fine silk sleeves.",
    craftNote: "Dual-click invisible safety clasp tested for 10,000 openings.",
    isSignature: true,
  },
  {
    id: "ed-03",
    name: "Mira Geometric Pave Stud Earrings",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM13C9",
    weightGrams: 3.9,
    estimatedPriceINR: 82000,
    studioImage: "/images/cat-item-8.jpg",
    modelImage: "/images/model-look-2.jpg",
    origin: "Mumbai Fine Atelier",
    gemstones: "0.68 ct EF-VVS Micro-Pave Diamonds",
    description:
      "Architectural hexagonal halo studs crafted for boardroom tailoring and evening organza sarees alike.",
    craftNote: "Comfortable screw-back Bombay posts in solid 18K gold.",
  },
  {
    id: "ed-04",
    name: "Tara Delicate Mangalsutra Lariat",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM14D4",
    weightGrams: 6.4,
    estimatedPriceINR: 94000,
    studioImage: "/images/cat-item-6.jpg",
    modelImage: "/images/model-look-2.jpg",
    origin: "Pune Design Studio",
    gemstones: "0.42 ct Diamonds, Hand-Strung Black Onyx Beads",
    description:
      "A contemporary reimagining of the sacred mangalsutra featuring twin crescent diamond charms on fine gold chain intervals.",
    craftNote: "Adjustable 16\" to 18\" lobster clasp for layered collar styling.",
  },
  {
    id: "ed-05",
    name: "Veda Pear-Cut Diamond Huggie Hoops",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM15E7",
    weightGrams: 5.1,
    estimatedPriceINR: 106000,
    studioImage: "/images/cat-item-2.jpg",
    modelImage: "/images/model-look-2.jpg",
    origin: "Mumbai Fine Atelier",
    gemstones: "0.85 ct Pear & Round Brilliants (IGI)",
    description:
      "Sleek hinged hoops tipped with detachable pear-shaped diamond drops—transition seamlessly from morning coffee to cocktail hour.",
    craftNote: "2-in-1 modular design wears plain or with dangling pear drops.",
  },
  {
    id: "ed-06",
    name: "Rhea Marquise Leaf Eternity Band",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM16F1",
    weightGrams: 3.4,
    estimatedPriceINR: 76000,
    studioImage: "/images/cat-item-7.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Bengaluru Atelier",
    gemstones: "0.55 ct Marquise & Round Diamonds",
    description:
      "Botanical olive-leaf rhythm cast in warm champagne gold, sculpted specifically to stack beside solitaire engagement rings.",
    craftNote: "Comfort-fit rounded inner shank for seamless daily wear.",
  },
  {
    id: "ed-07",
    name: "Kavya Floating Bar Diamond Collar",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM17G8",
    weightGrams: 7.2,
    estimatedPriceINR: 142000,
    studioImage: "/images/cat-item-3.jpg",
    modelImage: "/images/model-look-2.jpg",
    origin: "Mumbai Fine Atelier",
    gemstones: "0.94 ct Emerald-Cut & Round Baguettes",
    description:
      "A whisper-clean graduated diamond bar nestled softly along the collarbone, glowing with restrained architectural precision.",
    craftNote: "Mirror-polished underside reflects warmth across skin.",
  },
  {
    id: "ed-08",
    name: "Nisha Convertible Gold & Diamond Bracelet",
    category: "everyday-diamond",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "DM18H3",
    weightGrams: 9.6,
    estimatedPriceINR: 168000,
    studioImage: "/images/cat-item-5.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Pune Design Studio",
    gemstones: "1.15 ct EF-VVS Round Diamonds",
    description:
      "Semi-rigid hinged oval bangle punctuated by bezel-set diamond stations that glint beneath crisp linen shirts or festive silk.",
    craftNote: "Low-center gravity keeps diamond stations always facing upward.",
  },

  // ===================== 3. FESTIVE HERITAGE (8 ITEMS) =====================
  {
    id: "fh-01",
    name: "Gulab Meenakari Ruby Chandbalis",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH31A5",
    weightGrams: 32.4,
    estimatedPriceINR: 288000,
    studioImage: "/images/cat-item-4.jpg",
    modelImage: "/images/model-look-3.jpg",
    origin: "Jaipur Royal Karkhana",
    gemstones: "Uncut Polki, Pigeon-Blood Ruby Drops, Emerald Beads",
    description:
      "Sweeping crescent moon chandbalis inlaid with luminous crimson enamel flowers and trembling ruby briolettes.",
    craftNote: "Hand-fired over charcoal kilns across 9 separate enamel layers.",
    isSignature: true,
  },
  {
    id: "fh-02",
    name: "Shahi Emerald Guluband Collar",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH32B1",
    weightGrams: 61.5,
    estimatedPriceINR: 545000,
    studioImage: "/images/cat-item-1.jpg",
    modelImage: "/images/model-look-3.jpg",
    origin: "Jaipur Royal Karkhana",
    gemstones: "Cabochon Zambian Emeralds, Flat-Cut Polki",
    description:
      "Worn close along the neck with braided silk tassels, uniting rich forest-green emeralds with fiery antique gold filigree.",
    craftNote: "Inspired by 19th-century Nizami festive court portraits.",
    isSignature: true,
  },
  {
    id: "fh-03",
    name: "Banarasi Zari Gold Tassel Haar",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH33C6",
    weightGrams: 54.0,
    estimatedPriceINR: 458000,
    studioImage: "/images/cat-item-6.jpg",
    modelImage: "/images/model-look-3.jpg",
    origin: "Varanasi & Kolkata",
    gemstones: "Hand-Beaten 22K Gold Coin Drops",
    description:
      "Fluid articulated leaf links patterned after heirloom Banarasi brocade borders, ending in a shimmering golden fringe.",
    craftNote: "Zero-stone solid 22K gold piece with maximum heirloom liquidity.",
  },
  {
    id: "fh-04",
    name: "Kaveri Kasumala Coin Necklace",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH34D3",
    weightGrams: 46.8,
    estimatedPriceINR: 398000,
    studioImage: "/images/cat-item-2.jpg",
    modelImage: "/images/model-look-3.jpg",
    origin: "Palakkad, Kerala",
    gemstones: "Ruby & Emerald Center Clasp Accents",
    description:
      "Overlapping antique embossed Lakshmi coins scalloped along a supple gold chain celebrating Diwali and Onam festivities.",
    craftNote: "Each coin individually stamped using 80-year-old heritage dies.",
  },
  {
    id: "fh-05",
    name: "Nizami Pearl & Emerald Satlada",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH35E9",
    weightGrams: 42.2,
    estimatedPriceINR: 365000,
    studioImage: "/images/cat-item-8.jpg",
    modelImage: "/images/model-look-3.jpg",
    origin: "Hyderabad, Telangana",
    gemstones: "Five-Row Rice Pearls, Emerald Polki Brooches",
    description:
      "Graceful multi-strand pearl necklace braced with twin gold polki side-clasps inlaid with delicate forest-green enamel.",
    craftNote: "Hand-knotted on braided antique gold zari thread.",
  },
  {
    id: "fh-06",
    name: "Peshwai Nath Heritage Nose Ring",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH36F2",
    weightGrams: 14.2,
    estimatedPriceINR: 132000,
    studioImage: "/images/cat-item-4.jpg",
    modelImage: "/images/model-look-1.jpg",
    origin: "Pune, Maharashtra",
    gemstones: "Natural Pearls, Burmese Ruby & Emerald Trio",
    description:
      "A proud Pune signature—delicately woven Brahmani nath accented with a crimson ruby center and teardrop emerald finial.",
    craftNote: "Available in both pierced and precision clip-on mechanisms.",
  },
  {
    id: "fh-07",
    name: "Utsav Ruby Blossom Cocktail Earrings",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH37G4",
    weightGrams: 24.6,
    estimatedPriceINR: 214000,
    studioImage: "/images/cat-item-2.jpg",
    modelImage: "/images/model-look-3.jpg",
    origin: "Jaipur Atelier, Rajasthan",
    gemstones: "Marquise Rubies, Uncut Rose-Cut Diamonds",
    description:
      "Statement lotus-burst ear clips framed by articulated ruby petals and luminous pearl cascades.",
    craftNote: "Engineered with wide cushioned Omega clips for effortless poise.",
  },
  {
    id: "fh-08",
    name: "Alankar Filigree Festive Choker",
    category: "festive-heritage",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "FH38H7",
    weightGrams: 49.5,
    estimatedPriceINR: 422000,
    studioImage: "/images/cat-item-1.jpg",
    modelImage: "/images/model-look-3.jpg",
    origin: "Cuttack & Kolkata",
    gemstones: "Rose-Cut Diamonds, Champagne Sapphire Drops",
    description:
      "Lace-like Tarakasi openwork crafted entirely in solid 22K gold, creating dramatic heirloom presence at a fraction of expected weight.",
    craftNote: "Every scroll twisted by hand under jeweler's loupe.",
  },

  // ===================== 4. SIGNATURE RINGS & BANGLES (8 ITEMS) =====================
  {
    id: "rb-01",
    name: "Gajendra Carved Antique Gold Kada Pair",
    category: "rings-bangles",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "RB51A8",
    weightGrams: 62.4,
    estimatedPriceINR: 538000,
    studioImage: "/images/cat-item-5.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Jaipur & Coimbatore",
    gemstones: "Uncut Polki Accents, Deep Emerald Inlays",
    description:
      "Bold openable heirloom kadas crowned by sculpted royal elephant reliefs, textured beadwork, and hidden hinge clasps.",
    craftNote: "Precision-cast inner comfort rim prevents snagging silk drapes.",
    isSignature: true,
  },
  {
    id: "rb-02",
    name: "Empress Emerald-Cut Solitaire Ring",
    category: "rings-bangles",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "RB52B4",
    weightGrams: 6.8,
    estimatedPriceINR: 342000,
    studioImage: "/images/cat-item-5.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Mumbai Fine Atelier",
    gemstones: "2.40 ct Zambian Emerald & Tapered Baguette Diamonds",
    description:
      "A museum-grade step-cut green emerald framed between crisp diamond baguettes on a knife-edge 18K champagne-gold band.",
    craftNote: "Accompanied by independent Gübelin-standard color certificate.",
    isSignature: true,
  },
  {
    id: "rb-03",
    name: "Navratna Royal Court Signet Ring",
    category: "rings-bangles",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "RB53C1",
    weightGrams: 11.4,
    estimatedPriceINR: 118000,
    studioImage: "/images/cat-item-7.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Jaipur Royal Karkhana",
    gemstones: "9 Natural Vedic Planetary Gemstones",
    description:
      "A balanced octagonal halo uniting ruby, diamond, pearl, coral, hessonite, blue sapphire, cat's eye, yellow sapphire, and emerald.",
    craftNote: "Open-back setting allows unobstructed light through each planetary stone.",
  },
  {
    id: "rb-04",
    name: "Kundan Polki Mirror Cocktail Ring",
    category: "rings-bangles",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "RB54D6",
    weightGrams: 14.8,
    estimatedPriceINR: 156000,
    studioImage: "/images/cat-item-1.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Bikaner, Rajasthan",
    gemstones: "Oversized Flat-Cut Syndicate Polki, Ruby Rim",
    description:
      "An unforgettable heirloom cocktail ring showcasing a sweeping mirror-like polki diamond rimmed in crimson enamel beading.",
    craftNote: "Adjustable hidden sizing sleeve inside the carved band.",
  },
  {
    id: "rb-05",
    name: "Todi Antique Filigree Bangle Trio",
    category: "rings-bangles",
    purity: "22K",
    hallmarkLabel: "22K BIS 916",
    huid: "RB55E2",
    weightGrams: 48.0,
    estimatedPriceINR: 412000,
    studioImage: "/images/cat-item-5.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Pune & Kolhapur",
    gemstones: "Solid 22K Hand-Tooled Gold (No Stones)",
    description:
      "A signature Maharashtrian bangle trio pairing beaded Todi ridges with subtle matte antique stippling ideal for stacking.",
    craftNote: "High-density gold forging resists daily denting or warping.",
  },
  {
    id: "rb-06",
    name: "Zoya Sapphire & Diamond Bypass Ring",
    category: "rings-bangles",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "RB56F9",
    weightGrams: 5.9,
    estimatedPriceINR: 164000,
    studioImage: "/images/cat-item-3.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Mumbai Fine Atelier",
    gemstones: "1.30 ct Unheated Ceylon Sapphire & 0.45 ct Diamonds",
    description:
      "Asymmetric sculpted embrace bringing together royal blue sapphire fire and delicate champagne-gold pave ribbons.",
    craftNote: "Hand-sculpted wax casting gives unique organic flow.",
  },
  {
    id: "rb-07",
    name: "Panna Emerald Tennis Cuff Bracelet",
    category: "rings-bangles",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "RB57G5",
    weightGrams: 18.6,
    estimatedPriceINR: 396000,
    studioImage: "/images/cat-item-8.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Jaipur & Mumbai",
    gemstones: "4.20 ctw Alternating Emeralds & Round Diamonds",
    description:
      "A sleek modern cuff echoing our flagship Deep Emerald heritage—effortless stacked alongside heirloom 22K kadas.",
    craftNote: "Spring-loaded flexible hinge fits wrist circumferences smoothly.",
  },
  {
    id: "rb-08",
    name: "Suhani Sculpted Lotus Solitaire Ring",
    category: "rings-bangles",
    purity: "18K",
    hallmarkLabel: "18K BIS 750",
    huid: "RB58H0",
    weightGrams: 5.2,
    estimatedPriceINR: 189000,
    studioImage: "/images/cat-item-7.jpg",
    modelImage: "/images/model-look-4.jpg",
    origin: "Bengaluru Atelier",
    gemstones: "1.02 ct E-VS1 Round Brilliant Solitaire (GIA)",
    description:
      "Six delicate carved lotus petals cradle a luminous center diamond, uniting timeless Indian symbolism with contemporary solitaire engineering.",
    craftNote: "Signature knife-edge shank tapered for supreme finger comfort.",
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
