"use client";
import { useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { products, categories } from "@/data/products";
import { SlidersHorizontal } from "lucide-react";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const filtered = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-glow-charcoal">All Products</h1>
        <p className="text-glow-muted mt-2">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""} — Premium looksmaxxing &amp; healthmaxxing essentials
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <SlidersHorizontal className="w-4 h-4 text-glow-muted" />
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              activeCategory === cat.id
                ? "bg-glow-charcoal text-white"
                : "bg-glow-cream text-glow-charcoal hover:bg-glow-border/50"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-glow-muted">No products found in this category.</p>
        </div>
      )}

      {/* Colombia CTA */}
      <div className="mt-16 bg-glow-charcoal rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-2xl font-bold text-white mb-3">Shipping to Colombia? 🇨🇴</h2>
        <p className="text-white/60 max-w-xl mx-auto mb-6">
          All orders ship free over $50. No import taxes (under $200 de minimis). Pay with PSE, Nequi, card, or crypto.
        </p>
        <a href="/shipping" className="inline-flex items-center px-6 py-3 rounded-xl bg-glow-gold text-glow-charcoal font-semibold hover:bg-glow-gold/90 transition-colors">
          View Shipping Policy
        </a>
      </div>
    </div>
  );
}
