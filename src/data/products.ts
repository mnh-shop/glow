export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  features: string[];
  benefits: string[];
  badge?: string;
}

export const products: Product[] = [
  {
    id: "gua-sha-rose",
    name: "Gua Sha Rose Quartz Tool",
    slug: "gua-sha-rose-quartz",
    description:
      "Handcrafted rose quartz gua sha sculpting tool. Designed to contour your face, reduce puffiness, and promote lymphatic drainage. The smooth, cool stone feels incredible on skin and helps your skincare products absorb better.",
    price: 24.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Gua+Sha",
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Gua+Sha+2",
    ],
    features: ["100% natural rose quartz", "Ergonomic S-shaped edge", "Includes velvet pouch"],
    benefits: ["Reduces facial puffiness", "Improves blood circulation", "Contours jawline"],
    badge: "Bestseller",
  },
  {
    id: "jade-roller",
    name: "Jade Roller Face Massager",
    slug: "jade-roller-face-massager",
    description:
      "Authentic jade stone roller with dual-ended design. The large end smooths cheeks and forehead, the small end targets under-eyes and nose. Roll away tension and wake up glowing.",
    price: 19.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Jade+Roller",
    ],
    features: ["Natural jade stone", "Double roller design", "Easy-grip handle"],
    benefits: ["Depuffs morning face", "Soothes tired skin", "Boosts product absorption"],
    badge: "Popular",
  },
  {
    id: "retinol-night",
    name: "Retinol Night Cream 2%",
    slug: "retinol-night-cream",
    description:
      "Clinical-strength 2% retinol cream for overnight skin renewal. Formulated with hyaluronic acid and peptides to minimize irritation while maximizing results. Wake up to smoother, more refined skin.",
    price: 34.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Retinol+Cream",
    ],
    features: ["2% pure retinol", "Hyaluronic acid infused", "Fragrance-free"],
    benefits: ["Fine lines reduction", "Even skin texture", "Pore minimization"],
    badge: "Premium",
  },
  {
    id: "vitamin-c-serum",
    name: "Vitamin C Serum 20%",
    slug: "vitamin-c-serum",
    description:
      "High-potency 20% L-ascorbic acid serum with vitamin E and ferulic acid. Brightens dark spots, fades hyperpigmentation, and protects against environmental damage. A daily essential for glowing skin.",
    price: 28.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Vitamin+C",
    ],
    features: ["20% L-ascorbic acid", "With vitamin E + ferulic acid", "Airless pump bottle"],
    benefits: ["Brightens complexion", "Fades dark spots", "Antioxidant protection"],
  },
  {
    id: "hyaluronic-moisturizer",
    name: "Hyaluronic Acid Moisturizer",
    slug: "hyaluronic-acid-moisturizer",
    description:
      "Triple-weight hyaluronic acid moisturizer that hydrates on every level. Lightweight gel-cream formula absorbs instantly without greasiness. Perfect under makeup or alone.",
    price: 22.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=HA+Moisturizer",
    ],
    features: ["3 molecular weights", "Oil-free formula"],
    benefits: ["Deep hydration", "Plumps fine lines"],
  },
  {
    id: "jawline-pro",
    name: "Jawline Exerciser Pro",
    slug: "jawline-exerciser-pro",
    description:
      "Medical-grade jawline exerciser to strengthen and define your jaw muscles. 3 resistance levels included. Just 5 minutes a day can visibly sharpen your jawline in 30 days.",
    price: 16.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Jawline+Exerciser",
    ],
    features: ["Medical-grade silicone", "3 resistance levels", "Carrying case included"],
    benefits: ["Defines jawline", "Strengthens muscles", "Reduces double chin appearance"],
    badge: "Trending",
  },
  {
    id: "ice-roller",
    name: "Ice Roller Face Tool",
    slug: "ice-roller-face-tool",
    description:
      "Stainless steel ice roller that stays cold longer than gel alternatives. Perfect for morning depuffing, post-workout skin calming, and reducing redness. A skincare game-changer.",
    price: 21.99,
    category: "tools",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Ice+Roller",
    ],
    features: ["Stainless steel head", "Stays cold 20+ min", "Ergonomic handle"],
    benefits: ["Instant depuffing", "Reduces inflammation", "Tightens pores"],
  },
  {
    id: "starter-kit",
    name: "Men's Skincare Starter Kit",
    slug: "mens-skincare-starter-kit",
    description:
      "Everything a guy needs to start his skincare routine: gentle cleanser, hydrating moisturizer, SPF 30 sunscreen, and a gua sha tool. No-nonsense routine in 3 steps.",
    price: 49.99,
    category: "kits",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Starter+Kit",
    ],
    features: ["4-piece set", "Travel sizes available", "QR code to tutorial videos"],
    benefits: ["Complete routine", "Perfect for beginners", "Saves $15 vs buying separate"],
    badge: "Best Value",
  },
  {
    id: "eye-cream",
    name: "Anti-Aging Eye Cream",
    slug: "anti-aging-eye-cream",
    description:
      "Targeted eye treatment with caffeine, peptides, and retinol. Reduces dark circles, puffiness, and crow's feet. Lightweight formula that won't cake or crease.",
    price: 26.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Eye+Cream",
    ],
    features: ["Caffeine + retinol + peptides", "Cooling ceramic applicator"],
    benefits: ["Brightens under-eyes", "Smooths crow's feet"],
  },
  {
    id: "face-scrub",
    name: "Exfoliating Face Scrub",
    slug: "exfoliating-face-scrub",
    description:
      "Gentle but effective face scrub with jojoba beads and bamboo charcoal. Removes dead skin cells, unclogs pores, and leaves skin smooth without micro-tears. Use 2-3x per week.",
    price: 18.99,
    category: "skincare",
    images: [
      "https://placehold.co/600x600/1A1A2E/D4AF37?text=Face+Scrub",
    ],
    features: ["Jojoba bead exfoliation", "Bamboo charcoal", "Non-comedogenic"],
    benefits: ["Smoother skin", "Unclogs pores", "Prevents ingrown hairs"],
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
  { id: "kits", name: "Kits" },
];
