export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-glow-charcoal mb-6">Privacy Policy</h1>
      <p className="text-sm text-glow-muted mb-8">Last updated: May 2026</p>
      <div className="prose text-glow-muted space-y-6 leading-relaxed">
        <h2 className="text-xl font-bold text-glow-charcoal pt-4">Information We Collect</h2>
        <p>When you place an order or contact us, we collect your name, email address, shipping address, phone number, and payment information. Payment details are processed securely by Stripe or Wompi and are never stored on our servers.</p>

        <h2 className="text-xl font-bold text-glow-charcoal pt-4">How We Use Your Information</h2>
        <p>We use your information to: process and fulfill your orders, send order confirmations and shipping updates, respond to customer service requests, and send marketing emails (only if you opt in).</p>

        <h2 className="text-xl font-bold text-glow-charcoal pt-4">Information Sharing</h2>
        <p>We do not sell, trade, or rent your personal information. We share data only with service providers necessary to fulfill your order (shipping carriers, payment processors).</p>

        <h2 className="text-xl font-bold text-glow-charcoal pt-4">Cookies</h2>
        <p>We use cookies to maintain your shopping cart, remember preferences, and analyze site traffic. You can disable cookies in your browser settings.</p>

        <h2 className="text-xl font-bold text-glow-charcoal pt-4">Data Retention</h2>
        <p>We retain order information for up to 7 years for tax and accounting purposes. You can request deletion of your personal data at any time by contacting support@glowskincare.com.</p>

        <h2 className="text-xl font-bold text-glow-charcoal pt-4">Contact</h2>
        <p>For privacy-related questions, email support@glowskincare.com.</p>
      </div>
    </div>
  );
}
