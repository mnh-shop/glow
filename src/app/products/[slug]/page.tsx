import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, Truck, ShieldCheck, RotateCcw, Minus, Plus, Check } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { Badge } from "@/components/ui/Input";
import { AddToCartButton } from "@/components/products/AddToCart";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-glow-muted mb-8">
        <Link href="/" className="hover:text-glow-charcoal transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-glow-charcoal transition-colors">Products</Link>
        <span>/</span>
        <span className="text-glow-charcoal">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl bg-white border border-glow-border overflow-hidden relative">
            <Image src={product.images[0]} alt={product.name} fill className="object-contain p-8" priority />
            {product.badge && (
              <div className="absolute top-4 left-4">
                <Badge variant="gold">{product.badge}</Badge>
              </div>
            )}
          </div>
          {product.compareAtPrice && (
            <div className="text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
                Save ${(product.compareAtPrice - product.price).toFixed(2)} ({Math.round((1 - product.price / product.compareAtPrice) * 100)}% off)
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-glow-charcoal">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-glow-gold text-glow-gold" : "text-glow-border"}`} />
                ))}
              </div>
              <span className="text-sm text-glow-muted">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <p className="text-3xl font-bold text-glow-charcoal">${product.price.toFixed(2)}</p>
            {product.compareAtPrice && (
              <p className="text-lg text-glow-muted line-through">${product.compareAtPrice.toFixed(2)}</p>
            )}
          </div>

          <p className="text-glow-muted leading-relaxed">{product.description}</p>

          <AddToCartButton product={product} />

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: "Free Shipping $50+" },
              { icon: ShieldCheck, label: "30-Day Guarantee" },
              { icon: RotateCcw, label: "Easy Returns" },
            ].map((t) => (
              <div key={t.label} className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-glow-cream border border-glow-border">
                <t.icon className="w-4 h-4 text-glow-gold" />
                <span className="text-xs text-glow-muted">{t.label}</span>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="space-y-3 pt-4 border-t border-glow-border">
            <h4 className="font-semibold text-sm text-glow-charcoal">What&apos;s Included</h4>
            {product.features.map((f) => (
              <div key={f} className="flex items-start gap-2 text-sm text-glow-charcoal">
                <Check className="w-4 h-4 text-glow-gold flex-shrink-0 mt-0.5" />
                <span>{f}</span>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="bg-glow-cream rounded-xl p-5 space-y-3">
            <h4 className="font-semibold text-sm text-glow-charcoal">Benefits</h4>
            {product.benefits.map((b) => (
              <div key={b} className="flex items-start gap-2 text-sm text-glow-muted">
                <span className="text-glow-gold mt-0.5">✓</span>
                <span>{b}</span>
              </div>
            ))}
          </div>

          {/* Colombia shipping note */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              🇨🇴 <strong>Ships to Colombia</strong> — Free shipping on orders $50+. No import taxes (under $200 de minimis). Pay with PSE, Nequi, or card via Wompi.
            </p>
          </div>
        </div>
      </div>

      <RelatedProducts products={related} />
    </div>
  );
}
