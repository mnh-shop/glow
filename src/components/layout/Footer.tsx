import Link from "next/link";
import { Instagram, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?cat=tools", label: "Sculpting Tools" },
    { href: "/products?cat=skincare", label: "Skincare" },
    { href: "/products?cat=kits", label: "Kits & Premium" },
  ],
  support: [
    { href: "/shipping", label: "Shipping Policy" },
    { href: "/returns", label: "Returns & Refunds" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact Us" },
  ],
  company: [
    { href: "/about", label: "Our Story" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-glow-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-glow-gold flex items-center justify-center">
                <span className="text-glow-charcoal font-bold text-sm">G</span>
              </div>
              <span className="text-xl font-bold tracking-tight">GLOW</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Premium looksmaxxing &amp; healthmaxxing products for men. Tongue scrapers, gua sha, jaw exercisers, mouth tape, LED therapy &amp; more.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" aria-label="Youtube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-glow-gold mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-glow-gold mb-4">Support</h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-glow-gold mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Colombia info bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-white/50">
              <span>🇨🇴 Ships to Colombia</span>
              <span className="hidden sm:inline">•</span>
              <span>PSE &amp; Nequi via Wompi</span>
              <span className="hidden sm:inline">•</span>
              <span>No import taxes under $200</span>
              <span className="hidden sm:inline">•</span>
              <span>Stripe &amp; Crypto accepted</span>
            </div>
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} GLOW. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
