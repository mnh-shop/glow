import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Star, Truck, ShieldCheck, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-glow-charcoal via-glow-charcoal to-glow-charcoal/90">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-glow-gold to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glow-gold/10 border border-glow-gold/20 text-glow-gold text-sm font-medium">
              <Star className="w-4 h-4 fill-current" />
              <span>#1 Looksmaxxing Brand for Men</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              Maximize Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-glow-gold to-glow-accent">
                Potential
              </span>
            </h1>

            <p className="text-lg text-white/60 leading-relaxed max-w-lg">
              Premium skincare tools, healthmaxxing essentials, and sculpting tech — curated for men who take their self-care seriously. Tongue scrapers, gua sha sets, jaw exercisers, mouth tape, LED therapy & more.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg" variant="secondary">
                  Shop All Products
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                  Our Story
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div>
                <div className="text-2xl font-bold text-white">50K+</div>
                <div className="text-sm text-white/50">Happy Customers</div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-white">4.8★</div>
                <div className="text-sm text-white/50">Average Rating</div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-glow-gold">Free</div>
                <div className="text-sm text-white/50">Shipping $50+</div>
              </div>
            </div>
          </div>

          {/* Right — Product Grid Preview */}
          <div className="relative grid grid-cols-2 gap-4">
            {[
              { emoji: "👅", label: "Tongue Scrapers", tag: "Must Have" },
              { emoji: "🪨", label: "Gua Sha Sets", tag: "Bestseller" },
              { emoji: "😴", label: "Mouth Tape", tag: "Viral" },
              { emoji: "💡", label: "LED Mask", tag: "Premium" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <p className="text-white font-semibold text-sm">{item.label}</p>
                <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-glow-gold/10 text-glow-gold text-xs font-medium">
                  {item.tag}
                </span>
              </div>
            ))}
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-glow-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-lg">
                  ✓
                </div>
                <div>
                  <div className="font-semibold text-sm text-glow-charcoal">Ships to Colombia</div>
                  <div className="text-xs text-glow-muted">PSE, Nequi, Cards</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
