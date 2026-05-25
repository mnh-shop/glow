import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { Badge } from "@/components/ui/Input";
import { AddToCartButton } from "@/components/products/AddToCart";
import { RelatedProducts } from "@/components/products/RelatedProducts";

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
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="aspect-square rounded-2xl bg-glow-cream border border-glow-border overflow-hidden relative">
          <Image src={product.images[0]} alt={product.name} fill className="object-contain p-8" priority />
          {product.badge && <div className="absolute top-4 left-4"><Badge>{product.badge}</Badge></div>}
        </div>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-glow-charcoal">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-glow-gold text-glow-gold" />)}</div>
              <span className="text-sm text-glow-muted">(128 reviews)</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-glow-gold">${product.price.toFixed(2)}</p>
          <p className="text-glow-muted leading-relaxed">{product.description}</p>
          <AddToCartButton product={product} />
          <div className="space-y-3 pt-4 border-t border-glow-border">
            {product.features.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-glow-charcoal">
                <span className="w-1.5 h-1.5 rounded-full bg-glow-gold" />{f}
              </div>
            ))}
          </div>
          <div className="bg-glow-cream rounded-xl p-4 space-y-2">
            <h4 className="font-semibold text-sm text-glow-charcoal">Benefits</h4>
            {product.benefits.map((b) => (
              <div key={b} className="flex items-center gap-2 text-sm text-glow-muted">
                <span className="text-glow-gold">OK</span> {b}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[{icon:Truck, l:"Free $50+"}, {icon:ShieldCheck, l:"Guaranteed"}, {icon:RotateCcw, l:"30-Day Return"}].map(t => (
              <div key={t.l} className="flex flex-col items-center text-center gap-1 p-3 rounded-xl bg-glow-cream">
                <t.icon className="w-4 h-4 text-glow-gold" /><span className="text-xs text-glow-muted">{t.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <RelatedProducts products={related} />
    </div>
  );
}
