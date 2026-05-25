export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  images: string[];
  features: string[];
  benefits: string[];
  badge?: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
}

export const products: Product[] = [
  // ── SCULPTING TOOLS ──
  {
    id: "tongue-scraper",
    name: "Stainless Steel Tongue Scraper (3-Pack)",
    slug: "tongue-scraper-stainless-steel",
    description:
      "Medical-grade stainless steel tongue scrapers that remove bacteria, dead cells, and toxins from your tongue. The #1 most overlooked healthmaxxing tool — clean your tongue, transform your breath, and improve your sense of taste overnight. Includes 3 scrapers so you always have a spare.",
    price: 14.99,
    compareAtPrice: 21.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Tongue+Scraper",
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Tongue+Scraper+2",
    ],
    features: [
      "304 medical-grade stainless steel",
      "Dual-edge scraping design",
      "Rust-proof & dishwasher safe",
      "3-pack — one for every bathroom",
      "Includes travel pouch",
    ],
    benefits: [
      "Eliminates bad breath at the source",
      "Removes bacteria & toxins",
      "Improves taste perception",
      "Better oral hygiene in 10 seconds",
    ],
    badge: "Must Have",
    rating: 4.8,
    reviewCount: 342,
    inStock: true,
  },
  {
    id: "gua-sha-rose",
    name: "Rose Quartz Gua Sha Sculpting Tool",
    slug: "gua-sha-rose-quartz",
    description:
      "Handcrafted 100% natural rose quartz gua sha tool. The curved S-shaped edge contours your face, reduces puffiness, and promotes lymphatic drainage. Use it morning and night for a more sculpted jawline, reduced under-eye bags, and better product absorption. Feels like a spa treatment at home.",
    price: 24.99,
    compareAtPrice: 34.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Gua+Sha",
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Gua+Sha+2",
    ],
    features: [
      "100% natural rose quartz stone",
      "Ergonomic S-shaped contour edge",
      "Cool-to-touch for instant depuffing",
      "Includes velvet storage pouch",
      "Hand-polished smooth finish",
    ],
    benefits: [
      "Reduces facial puffiness in 60 seconds",
      "Contours & defines jawline over time",
      "Boosts blood circulation",
      "Enhances skincare product absorption",
    ],
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 518,
    inStock: true,
  },
  {
    id: "jade-roller",
    name: "Jade Roller Face Massager (Double-Ended)",
    slug: "jade-roller-face-massager",
    description:
      "Authentic natural jade stone roller with dual-ended design. The large end smooths cheeks, forehead, and neck. The small end targets under-eyes, nose, and hard-to-reach areas. Roll away morning puffiness, boost circulation, and wake up glowing. Keep it in the fridge for an extra cooling effect.",
    price: 19.99,
    compareAtPrice: 27.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Jade+Roller",
    ],
    features: [
      "Natural jade stone — not dyed",
      "Double-ended: large + small roller",
      "Easy-grip metal handle",
      "Silky-smooth rolling action",
      "Includes cotton storage bag",
    ],
    benefits: [
      "Instant morning depuffing",
      "Soothes tired, stressed skin",
      "Boosts serum absorption by 3x",
      "Relieves tension & headaches",
    ],
    badge: "Popular",
    rating: 4.7,
    reviewCount: 289,
    inStock: true,
  },
  {
    id: "ice-roller",
    name: "Stainless Steel Ice Roller",
    slug: "ice-roller-stainless-steel",
    description:
      "Professional-grade stainless steel ice roller that stays cold 3x longer than gel alternatives. No freezer burn, no leaking, no mess. Perfect for morning depuffing, post-workout skin calming, reducing redness, and tightening pores. The ultimate wake-up tool for your face.",
    price: 21.99,
    compareAtPrice: 29.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Ice+Roller",
    ],
    features: [
      "304 stainless steel cooling head",
      "Stays cold for 20+ minutes",
      "Ergonomic non-slip handle",
      "No gel, no leaking, no freezer burn",
      "Easy to clean — just wipe",
    ],
    benefits: [
      "Instant depuffing & skin tightening",
      "Reduces inflammation & redness",
      "Minimizes appearance of pores",
      "Calms irritated or sunburned skin",
    ],
    badge: "Trending",
    rating: 4.8,
    reviewCount: 203,
    inStock: true,
  },
  {
    id: "jawline-pro",
    name: "Jawline Exerciser Pro (3 Resistance Levels)",
    slug: "jawline-exerciser-pro",
    description:
      "Medical-grade silicone jawline exerciser with 3 resistance levels (40lb, 50lb, 60lb). Strengthens and defines your jaw muscles in just 5 minutes a day. Users report visible jawline definition in 30 days. The #1 most effective non-surgical jawline tool. Includes carrying case.",
    price: 18.99,
    compareAtPrice: 26.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Jawline+Exerciser",
    ],
    features: [
      "Medical-grade BPA-free silicone",
      "3 resistance levels included",
      "Ergonomic mouth-fit design",
      "Includes hard-shell carrying case",
      "Anti-bacterial & easy to clean",
    ],
    benefits: [
      "Defines & sharpens jawline",
      "Strengthens masseter muscles",
      "Reduces double chin appearance",
      "Just 5 minutes per day",
    ],
    badge: "Trending",
    rating: 4.6,
    reviewCount: 445,
    inStock: true,
  },

  // ── SKINCARE ──
  {
    id: "retinol-night",
    name: "Retinol Night Cream 2%",
    slug: "retinol-night-cream",
    description:
      "Clinical-strength 2% pure retinol cream for overnight skin renewal. Formulated with hyaluronic acid, peptides, and squalane to minimize irritation while maximizing results. The single most proven anti-aging ingredient — reduces fine lines, evens skin texture, and minimizes pores. Wake up to visibly smoother skin.",
    price: 34.99,
    compareAtPrice: 49.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Retinol+Cream",
    ],
    features: [
      "2% pure retinol (clinical strength)",
      "Hyaluronic acid + peptides",
      "Squalane for moisture barrier support",
      "Fragrance-free, paraben-free",
      "Airless pump preserves potency",
    ],
    benefits: [
      "Reduces fine lines & wrinkles",
      "Evens skin texture & tone",
      "Minimizes pore appearance",
      "Boosts collagen production",
    ],
    badge: "Premium",
    rating: 4.9,
    reviewCount: 612,
    inStock: true,
  },
  {
    id: "vitamin-c-serum",
    name: "Vitamin C Serum 20% with E & Ferulic",
    slug: "vitamin-c-serum",
    description:
      "High-potency 20% L-ascorbic acid serum with vitamin E and ferulic acid — the gold-standard brightening formula. Fades dark spots, hyperpigmentation, and acne scars. Protects against environmental damage and UV stress. A daily essential for glowing, even-toned skin.",
    price: 28.99,
    compareAtPrice: 39.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Vitamin+C+Serum",
    ],
    features: [
      "20% L-ascorbic acid (maximum efficacy)",
      "Vitamin E + ferulic acid boost",
      "Airless pump prevents oxidation",
      "Lightweight, fast-absorbing",
      "Suitable for all skin types",
    ],
    benefits: [
      "Brightens dull complexion",
      "Fades dark spots & acne scars",
      "Antioxidant protection",
      "Boosts collagen synthesis",
    ],
    rating: 4.8,
    reviewCount: 387,
    inStock: true,
  },
  {
    id: "mouth-tape",
    name: "Mouth Tape for Sleeping — 90 Pack (Hypoallergenic)",
    slug: "mouth-tape-sleeping",
    description:
      "Hypoallergenic micropore mouth tape that gently seals your lips during sleep to promote nasal breathing. Better sleep, reduced snoring, improved oxygen intake, and yes — better jawline development over time. 90 strips per pack = 3 months of better sleep. Latex-free, skin-safe adhesive.",
    price: 16.99,
    compareAtPrice: 24.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Mouth+Tape",
    ],
    features: [
      "Hypoallergenic micropore material",
      "Latex-free, skin-safe adhesive",
      "90 strips per pack (3-month supply)",
      "Gentle removal — no skin pulling",
      "Individually wrapped for travel",
    ],
    benefits: [
      "Promotes nasal breathing during sleep",
      "Reduces snoring & dry mouth",
      "Improves sleep quality & recovery",
      "Supports proper oral posture",
    ],
    badge: "Viral",
    rating: 4.7,
    reviewCount: 521,
    inStock: true,
  },

  // ── KITS & PREMIUM ──
  {
    id: "starter-kit",
    name: "Men's Skincare Starter Kit",
    slug: "mens-skincare-starter-kit",
    description:
      "Everything a guy needs to start his skincare and looksmaxxing routine. Includes: gentle cleanser, hydrating moisturizer with SPF 30, retinol night cream, and a rose quartz gua sha tool. No-nonsense 3-step routine that actually works. Saves $15 vs buying separately. QR code links to video tutorials.",
    price: 49.99,
    compareAtPrice: 64.99,
    category: "kits",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Starter+Kit",
    ],
    features: [
      "4-piece complete routine set",
      "Cleanser + SPF moisturizer + retinol + gua sha",
      "Travel-friendly sizes included",
      "QR code to video tutorials",
      "Premium GLOW packaging",
    ],
    benefits: [
      "Complete routine in one box",
      "Perfect for beginners",
      "Saves $15 vs individual purchase",
      "Results visible in 2-4 weeks",
    ],
    badge: "Best Value",
    rating: 4.9,
    reviewCount: 734,
    inStock: true,
  },
  {
    id: "led-mask",
    name: "LED Red Light Therapy Face Mask",
    slug: "led-red-light-therapy-mask",
    description:
      "Professional-grade LED face mask with 3 light wavelengths: red (630nm) for anti-aging & collagen, blue (415nm) for acne killing, and yellow (590nm) for inflammation & redness. Wireless, rechargeable, 15-minute sessions. The same technology used by dermatologists — now at home. Visible results in 4 weeks.",
    price: 69.99,
    compareAtPrice: 99.99,
    category: "kits",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=LED+Mask",
    ],
    features: [
      "3 wavelengths: red, blue, yellow LED",
      "Medical-grade 120 LED chips",
      "Wireless & rechargeable (USB-C)",
      "15-minute auto-timer sessions",
      "One-size-fits-all adjustable strap",
    ],
    benefits: [
      "Reduces wrinkles & fine lines",
      "Kills acne-causing bacteria",
      "Reduces inflammation & redness",
      "Boosts collagen production",
    ],
    badge: "Premium",
    rating: 4.7,
    reviewCount: 198,
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export const categories = [
  { id: "all", name: "All Products" },
  { id: "tools", name: "Sculpting Tools" },
  { id: "skincare", name: "Skincare" },
  { id: "kits", name: "Kits & Premium" },
];
