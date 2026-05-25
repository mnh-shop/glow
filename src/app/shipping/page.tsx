export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-glow-charcoal mb-2">Shipping Policy</h1>
      <p className="text-glow-muted mb-10">Last updated: May 2026</p>

      <div className="space-y-10">
        {/* Colombia */}
        <section>
          <h2 className="text-2xl font-bold text-glow-charcoal mb-4 flex items-center gap-2">
            🇨🇴 Shipping to Colombia
          </h2>
          <div className="bg-glow-cream rounded-2xl p-6 border border-glow-border space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 border border-glow-border">
                <h4 className="font-semibold text-glow-charcoal mb-1">Standard Shipping</h4>
                <p className="text-2xl font-bold text-glow-gold">15–30 business days</p>
                <p className="text-sm text-glow-muted mt-1">Free on orders $50+ / $5.99 under $50</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-glow-border">
                <h4 className="font-semibold text-glow-charcoal mb-1">Express Shipping</h4>
                <p className="text-2xl font-bold text-glow-gold">7–15 business days</p>
                <p className="text-sm text-glow-muted mt-1">$9.99 flat rate</p>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h4 className="font-semibold text-green-800 mb-1">✅ No Import Taxes (De Minimis)</h4>
              <p className="text-sm text-green-700">
                All our products ship under the $200 USD de minimis threshold. You will NOT pay IVA (19%) or import duties (10%) on your order. The price you see is the price you pay.
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-1">💳 Colombian Payment Methods</h4>
              <p className="text-sm text-blue-700">
                We accept PSE (bank transfer), Nequi, and all major credit/debit cards through Wompi — Colombia&apos;s leading payment gateway. Pay in COP at the daily exchange rate.
              </p>
            </div>
          </div>
        </section>

        {/* International */}
        <section>
          <h2 className="text-2xl font-bold text-glow-charcoal mb-4">🌎 International Shipping</h2>
          <div className="bg-glow-cream rounded-2xl p-6 border border-glow-border">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 border border-glow-border text-center">
                <h4 className="font-semibold text-glow-charcoal">United States</h4>
                <p className="text-xl font-bold text-glow-gold mt-1">10–25 days</p>
                <p className="text-xs text-glow-muted mt-1">Free $50+</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-glow-border text-center">
                <h4 className="font-semibold text-glow-charcoal">Latin America</h4>
                <p className="text-xl font-bold text-glow-gold mt-1">15–35 days</p>
                <p className="text-xs text-glow-muted mt-1">Free $50+</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-glow-border text-center">
                <h4 className="font-semibold text-glow-charcoal">Rest of World</h4>
                <p className="text-xl font-bold text-glow-gold mt-1">20–45 days</p>
                <p className="text-xs text-glow-muted mt-1">$9.99 flat</p>
              </div>
            </div>
          </div>
        </section>

        {/* Processing */}
        <section>
          <h2 className="text-2xl font-bold text-glow-charcoal mb-4">📦 Order Processing</h2>
          <div className="space-y-3 text-glow-muted leading-relaxed">
            <p>• Orders are processed within 1–2 business days (Monday–Friday)</p>
            <p>• You will receive a tracking number via email once your order ships</p>
            <p>• Tracking updates may take 24–48 hours to appear after shipping</p>
            <p>• During high-demand periods (sales, new launches), processing may take up to 3 business days</p>
          </div>
        </section>

        {/* Customs */}
        <section>
          <h2 className="text-2xl font-bold text-glow-charcoal mb-4">🛃 Customs & Duties</h2>
          <div className="space-y-3 text-glow-muted leading-relaxed">
            <p><strong className="text-glow-charcoal">Colombia:</strong> All orders ship under the $200 USD de minimis threshold. No IVA or import duties apply.</p>
            <p><strong className="text-glow-charcoal">Other countries:</strong> Customs policies vary. Customers are responsible for any local import duties or taxes. We recommend checking your country&apos;s de minimis threshold before ordering.</p>
          </div>
        </section>

        {/* Delays */}
        <section>
          <h2 className="text-2xl font-bold text-glow-charcoal mb-4">⚠️ Shipping Delays</h2>
          <div className="space-y-3 text-glow-muted leading-relaxed">
            <p>Shipping times are estimates and may vary due to:</p>
            <p>• Customs processing in your country</p>
            <p>• Weather or carrier delays</p>
            <p>• Chinese New Year (2–4 week delay, typically January–February)</p>
            <p>• High-volume shopping periods (Black Friday, etc.)</p>
            <p className="pt-2">If your order hasn&apos;t arrived within 10 business days of the estimated delivery window, contact us and we&apos;ll investigate.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
