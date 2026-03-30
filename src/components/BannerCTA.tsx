import ScrollReveal from "./ui/ScrollReveal";

const SmallDiya = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="diya-glow mx-auto mb-4">
    <path d="M24 6C24 6 20 12 20 16C20 18.2 21.8 20 24 20C26.2 20 28 18.2 28 16C28 12 24 6 24 6Z" fill="#F0E6C8" className="flame-flicker" />
    <ellipse cx="24" cy="24" rx="10" ry="3.5" fill="#D4B86A" />
    <path d="M14 24C14 24 12 32 16 36C18 38 20 38 24 38C28 38 30 38 32 36C36 32 34 24 34 24" fill="#C5A54E" opacity="0.8" />
    <ellipse cx="24" cy="40" rx="8" ry="2.5" fill="#D4B86A" opacity="0.6" />
  </svg>
);

export default function BannerCTA() {
  return (
    <section className="relative py-20 md:py-28 bg-maroon-deep overflow-hidden mandala-bg">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,165,78,0.06)_0%,transparent_60%)]" />

      {/* Decorative corner dots */}
      <div className="absolute top-8 left-8 w-2 h-2 rounded-full bg-gold-primary/20" />
      <div className="absolute top-8 right-8 w-2 h-2 rounded-full bg-gold-primary/20" />
      <div className="absolute bottom-8 left-8 w-2 h-2 rounded-full bg-gold-primary/20" />
      <div className="absolute bottom-8 right-8 w-2 h-2 rounded-full bg-gold-primary/20" />

      {/* Decorative border lines */}
      <div className="absolute top-4 left-4 right-4 bottom-4 border border-gold-primary/[0.07] rounded-lg pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 md:px-8 text-center">
        <ScrollReveal>
          <SmallDiya />
        </ScrollReveal>

        <ScrollReveal delay={1}>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[40px] font-semibold text-gold-primary leading-snug mb-5">
            Sacred Essentials, Delivered
            <br className="hidden md:block" /> to Your Doorstep
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={2}>
          <p className="font-body text-cream-bg/80 text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            From the heart of Champaran, Bihar — crafted with generations of devotion
          </p>
        </ScrollReveal>

        <ScrollReveal delay={3}>
          <a
            href="#shop"
            className="inline-flex items-center gap-2 bg-gold-primary text-maroon-deep font-body font-semibold text-[15px] px-8 py-3.5 rounded-full
                       hover:bg-gold-light transition-all duration-250 shadow-lg shadow-black/20"
          >
            Explore All Products
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
