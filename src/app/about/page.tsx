export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glow-gold/10 text-glow-gold text-sm font-medium mb-6">
          Est. 2024
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-glow-charcoal mb-6">
          Looksmaxxing, <span className="text-glow-gold">Simplified</span>
        </h1>
        <p className="text-lg text-glow-muted max-w-2xl mx-auto leading-relaxed">
          GLOW was born from a frustration: the men&apos;s skincare market is full of overpriced products with underwhelming results. We decided to fix that.
        </p>
      </div>

      {/* Story */}
      <div className="space-y-8 mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold text-glow-charcoal mb-4">The Problem</h2>
            <p className="text-glow-muted leading-relaxed mb-4">
              In 2024, our founder spent over $2,000 on men&apos;s skincare products. Most were watered-down formulas in fancy packaging. The &quot;gua sha&quot; was plastic. The &quot;retinol&quot; was 0.25% — barely effective. The tongue scraper didn&apos;t exist in the men&apos;s market at all.
            </p>
            <p className="text-glow-muted leading-relaxed">
              Meanwhile, the looksmaxxing community on TikTok was exploding — but the products available were either cheap AliExpress junk or $200+ luxury markups. There was no middle ground.
            </p>
          </div>
          <div className="bg-glow-cream rounded-2xl p-8 border border-glow-border">
            <div className="text-center space-y-4">
              <div className="text-5xl">💡</div>
              <h3 className="text-xl font-bold text-glow-charcoal">The GLOW Difference</h3>
              <p className="text-glow-muted text-sm">
                Premium quality. Honest pricing. No fillers, no BS. Every product is tested, verified, and priced to give you real results — not just a fancy unboxing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-glow-charcoal mb-8 text-center">Our Values</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              icon: "🔬",
              title: "Evidence-Based",
              desc: "Every product is backed by science. Retinol at 2%, not 0.1%. Vitamin C at 20%, not 5%. Real concentrations, real results.",
            },
            {
              icon: "💰",
              title: "Honest Pricing",
              desc: "We source directly from manufacturers and skip the middlemen. Our gua sha costs $24.99 — not $80. Our LED mask is $69.99 — not $300.",
            },
            {
              icon: "🌎",
              title: "Global Access",
              desc: "We ship to 30+ countries with a focus on Latin America. PSE, Nequi, crypto — we accept the payment methods you actually use.",
            },
          ].map((v) => (
            <div key={v.title} className="bg-white rounded-2xl p-6 border border-glow-border text-center">
              <div className="text-3xl mb-3">{v.icon}</div>
              <h3 className="font-bold text-glow-charcoal mb-2">{v.title}</h3>
              <p className="text-sm text-glow-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Promise */}
      <div className="bg-glow-charcoal rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-2xl font-bold text-white mb-6">Our Promise</h2>
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {[
            "Clinically-proven ingredients only",
            "No parabens, sulfates, or fillers",
            "30-day money-back guarantee",
            "Free shipping on orders $50+",
            "Ships to Colombia & Latin America",
            "PSE, Nequi, cards & crypto accepted",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 text-left">
              <span className="text-glow-gold text-lg">✓</span>
              <span className="text-white/80 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
