export default function ReturnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-glow-charcoal mb-6">Returns & Refunds</h1>
      <p className="text-glow-muted mb-8">Last updated: May 2026</p>

      <div className="space-y-8">
        <section className="bg-glow-cream rounded-2xl p-6 border border-glow-border">
          <h2 className="text-xl font-bold text-glow-charcoal mb-4">30-Day Money-Back Guarantee</h2>
          <p className="text-glow-muted leading-relaxed">
            We want you to love your GLOW products. If you&apos;re not satisfied for any reason, return any product within 30 days of delivery for a full refund. Items should be in original condition with packaging.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-glow-charcoal mb-4">How to Return</h2>
          <ol className="list-decimal pl-6 space-y-3 text-glow-muted">
            <li>Email <strong className="text-glow-charcoal">support@glowskincare.com</strong> with your order number and reason for return</li>
            <li>We&apos;ll send you a return shipping label (free for defective items)</li>
            <li>Pack the item securely in its original packaging</li>
            <li>Drop off at the specified carrier location</li>
            <li>Refund is processed within 5–7 business days of receiving the returned item</li>
          </ol>
        </section>

        <section className="bg-green-50 border border-green-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-green-800 mb-4">Defective or Damaged Products</h2>
          <p className="text-green-700 leading-relaxed">
            If your item arrives damaged or defective, send us a photo within 48 hours of delivery. We&apos;ll send a replacement immediately at no cost — no need to return the damaged item.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-glow-charcoal mb-4">Non-Returnable Items</h2>
          <ul className="list-disc pl-6 space-y-2 text-glow-muted">
            <li>Products opened and used beyond initial testing (hygiene reasons for oral/skincare tools)</li>
            <li>Gift cards and promotional items</li>
            <li>Items marked as final sale</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-glow-charcoal mb-4">Refund Timeline</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-glow-cream rounded-xl p-4 border border-glow-border text-center">
              <p className="text-2xl font-bold text-glow-gold">1–2 days</p>
              <p className="text-sm text-glow-muted mt-1">Return received &amp; inspected</p>
            </div>
            <div className="bg-glow-cream rounded-xl p-4 border border-glow-border text-center">
              <p className="text-2xl font-bold text-glow-gold">3–5 days</p>
              <p className="text-sm text-glow-muted mt-1">Refund processed</p>
            </div>
            <div className="bg-glow-cream rounded-xl p-4 border border-glow-border text-center">
              <p className="text-2xl font-bold text-glow-gold">5–10 days</p>
              <p className="text-sm text-glow-muted mt-1">Appears on your statement</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
