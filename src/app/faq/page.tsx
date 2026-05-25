"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqSections = [
  {
    title: "Shipping & Delivery",
    icon: "🚚",
    items: [
      {
        q: "How long does shipping take to Colombia?",
        a: "Standard shipping to Colombia takes 15–30 business days. Express shipping takes 7–15 business days. Orders over $50 ship free. You'll receive a tracking number via email once your order ships.",
      },
      {
        q: "Do I have to pay import taxes or IVA?",
        a: "No! All our products ship under Colombia's $200 USD de minimis threshold. You will NOT pay IVA (19%) or import duties (10%). The price you see at checkout is the final price.",
      },
      {
        q: "What payment methods do you accept in Colombia?",
        a: "We accept PSE (bank transfer from any Colombian bank), Nequi, and all major credit/debit cards through Wompi — Colombia's leading payment gateway. You pay in COP at the daily exchange rate.",
      },
      {
        q: "Do you ship to other Latin American countries?",
        a: "Yes! We ship to all of Latin America. Shipping times range from 15–35 business days depending on the country. Check our Shipping Policy page for specific estimates.",
      },
      {
        q: "Can I track my order?",
        a: "Yes! You'll receive a tracking number via email within 1–2 business days of ordering. Note that tracking updates may take 24–48 hours to appear after the initial scan.",
      },
    ],
  },
  {
    title: "Products & Usage",
    icon: "🧴",
    items: [
      {
        q: "How do I use the tongue scraper?",
        a: "Stick out your tongue. Place the scraper at the back of your tongue. Pull forward gently with light pressure. Rinse the scraper. Repeat 3–5 times. Do this every morning before brushing your teeth. The difference in breath freshness is immediate.",
      },
      {
        q: "How do I use the gua sha tool?",
        a: "Apply your favorite serum or facial oil. Hold the gua sha at a 15° angle. Starting from the center of your face, scrape outward and downward. Jaw to ear (5x), under eye outward (5x), neck downward (5x). Use light pressure — it should never hurt. Clean after each use.",
      },
      {
        q: "How often should I use the jawline exerciser?",
        a: "Start with the lowest resistance (40lb) for the first week. Do 3 sets of 30 chews per day. Progress to medium (50lb) in week 2, and high (60lb) in week 3+. Most users report visible results in 30 days with consistent use.",
      },
      {
        q: "Is the mouth tape safe to use every night?",
        a: "Yes! Our mouth tape is made from hypoallergenic micropore material with skin-safe adhesive. It's latex-free and designed for nightly use. If you have sensitive skin, start with every other night and work up to nightly use. If you have sleep apnea or breathing issues, consult your doctor first.",
      },
      {
        q: "How do I use the LED face mask?",
        a: "Clean and dry your face. Put on the mask and select your light mode: Red for anti-aging, Blue for acne, Yellow for inflammation. Use for 15 minutes per session, once daily. Charge via USB-C. Visible results typically appear after 4 weeks of consistent use.",
      },
      {
        q: "When should I apply the retinol cream?",
        a: "Apply retinol only at night — it breaks down in sunlight. Start with every other night for the first 2 weeks to build tolerance. Always use SPF 30+ the next morning. Use vitamin C serum in the AM and retinol in the PM for best results.",
      },
    ],
  },
  {
    title: "Returns & Refunds",
    icon: "↩️",
    items: [
      {
        q: "What is your return policy?",
        a: "30-day money-back guarantee on all products. If you're not satisfied for any reason, contact us for a full refund. Items should be in original condition. Return shipping is free for defective products.",
      },
      {
        q: "How do I start a return?",
        a: "Email support@glowskincare.com with your order number and reason for return. We'll send you a return label (free for defective items) and instructions. Refunds are processed within 5–7 business days of receiving the returned item.",
      },
      {
        q: "What if my product arrives damaged?",
        a: "Send us a photo of the damaged product and packaging within 48 hours of delivery. We'll send a replacement immediately at no cost — no need to return the damaged item.",
      },
    ],
  },
  {
    title: "Orders & Payments",
    icon: "💳",
    items: [
      {
        q: "Can I pay with cryptocurrency?",
        a: "Yes! We accept Bitcoin, Ethereum, USDC, USDT, Solana, and 100+ other cryptocurrencies through NOWPayments. Select 'Crypto' at checkout and you'll receive a payment address.",
      },
      {
        q: "Is my payment information secure?",
        a: "Absolutely. Card payments are processed through Stripe (PCI Level 1 certified). Colombian payments go through Wompi. We never store your card details on our servers.",
      },
      {
        q: "Can I modify or cancel my order?",
        a: "Orders can be modified or cancelled within 1 hour of placement. After that, the order enters fulfillment and cannot be changed. Contact us immediately if you need to make changes.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-glow-charcoal mb-4">Frequently Asked Questions</h1>
        <p className="text-glow-muted">Everything you need to know about GLOW products, shipping, and more.</p>
      </div>

      <div className="space-y-8">
        {faqSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xl font-bold text-glow-charcoal mb-4 flex items-center gap-2">
              <span>{section.icon}</span>
              {section.title}
            </h2>
            <div className="space-y-2">
              {section.items.map((faq, i) => {
                const key = `${section.title}-${i}`;
                return (
                  <div key={key} className="border border-glow-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => toggle(key)}
                      className="w-full flex items-center justify-between p-5 text-left cursor-pointer hover:bg-glow-cream/50 transition-colors"
                    >
                      <span className="font-semibold text-glow-charcoal pr-4">{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-glow-muted transition-transform flex-shrink-0 ${
                          openIndex === key ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openIndex === key && (
                      <div className="px-5 pb-5 text-glow-muted leading-relaxed">{faq.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-glow-cream rounded-2xl border border-glow-border text-center">
        <h3 className="font-bold text-glow-charcoal mb-2">Still have questions?</h3>
        <p className="text-glow-muted mb-4">We typically respond within 24 hours.</p>
        <a href="/contact" className="inline-flex items-center px-6 py-3 rounded-xl bg-glow-charcoal text-white font-semibold hover:bg-glow-charcoal/90 transition-colors">
          Contact Us
        </a>
      </div>
    </div>
  );
}
