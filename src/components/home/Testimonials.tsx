import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos M.",
    location: "Bogotá, Colombia",
    product: "Gua Sha + Tongue Scraper",
    text: "Llegó en 3 semanas a Bogotá. El gua sha es genuino rose quartz — se siente frío y pesado, no como los de plástico. Y el tongue scraper me cambió el aliento. 10/10.",
    rating: 5,
    initials: "CM",
    flag: "🇨🇴",
  },
  {
    name: "Jake R.",
    location: "Miami, FL",
    product: "Jawline Exerciser Pro",
    text: "I was skeptical but after 30 days my jawline is noticeably sharper. My girlfriend noticed before I even told them. The resistance levels are legit — level 3 is no joke.",
    rating: 5,
    initials: "JR",
    flag: "🇺🇸",
  },
  {
    name: "Andrés P.",
    location: "Medellín, Colombia",
    product: "LED Red Light Mask",
    text: "La máscara LED es increíble. La uso cada noche 15 minutos y mi acne ha mejorado mucho en 3 semanas. El envío fue rápido y sin problemas de aduanas.",
    rating: 5,
    initials: "AP",
    flag: "🇨🇴",
  },
  {
    name: "Marcus T.",
    location: "London, UK",
    product: "Mouth Tape 90 Pack",
    text: "Best sleep hack I've ever tried. I used to wake up with a dry mouth every morning. Now I sleep through the night and actually feel rested. 90 strips is great value.",
    rating: 5,
    initials: "MT",
    flag: "🇬🇧",
  },
  {
    name: "Diego S.",
    location: "Cali, Colombia",
    product: "Men's Starter Kit",
    text: "El starter kit tiene todo lo que necesitas. La rutina es simple: limpiar, moisturizer con SPF, y retinol en la noche. Mi piel se ve mucho mejor después de un mes.",
    rating: 5,
    initials: "DS",
    flag: "🇨🇴",
  },
  {
    name: "Ryan K.",
    location: "Toronto, Canada",
    product: "Ice Roller + Retinol",
    text: "The ice roller is stainless steel so it actually stays cold — not like the cheap gel ones. Paired with the retinol cream my morning routine is 2 minutes and my skin has never looked better.",
    rating: 5,
    initials: "RK",
    flag: "🇨🇦",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-glow-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glow-gold/10 text-glow-gold text-sm font-medium mb-4">
            <Star className="w-4 h-4 fill-current" />
            <span>4.8 Average Rating</span>
          </div>
          <h2 className="text-3xl font-bold text-glow-charcoal">What Our Customers Say</h2>
          <p className="text-glow-muted mt-2">Real results from real people in 30+ countries</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 border border-glow-border hover:shadow-lg hover:shadow-glow-charcoal/5 transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-glow-gold text-glow-gold" />
                ))}
              </div>
              <div className="relative mb-4">
                <Quote className="absolute -top-1 -left-1 w-6 h-6 text-glow-gold/20" />
                <p className="text-glow-charcoal leading-relaxed pl-5">{t.text}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-glow-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-glow-gold/10 flex items-center justify-center text-sm font-bold text-glow-gold">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-glow-charcoal">{t.flag} {t.name}</div>
                    <div className="text-xs text-glow-muted">{t.location}</div>
                  </div>
                </div>
                <span className="text-xs text-glow-muted bg-glow-cream px-2 py-1 rounded-full">{t.product}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
