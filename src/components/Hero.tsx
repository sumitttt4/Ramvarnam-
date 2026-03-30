import ScrollReveal from "./ui/ScrollReveal";

const HeroDiya = () => (
  <svg viewBox="0 0 100 100" className="w-[120px] h-[120px] md:w-[150px] md:h-[150px] mx-auto diya-glow text-gold-primary relative z-10" fill="currentColor">
    <path d="M50 20C50 20 40 40 40 50C40 55.5 44.5 60 50 60C55.5 60 60 55.5 60 50C60 40 50 20 50 20Z" fill="currentColor" opacity="0.8" />
    <path d="M30 65C30 65 25 80 50 80C75 80 70 65 70 65C70 65 65 70 50 70C35 70 30 65 30 65Z" fill="currentColor" />
    <ellipse cx="50" cy="85" rx="15" ry="3" fill="currentColor" opacity="0.6"/>
  </svg>
);

const HangingBell = ({ className }: {className?: string}) => (
  <svg className={className} viewBox="0 0 40 200" fill="none">
    {/* Chain */}
    <line x1="20" y1="0" x2="20" y2="150" stroke="#C5A54E" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
    {/* Bell top ring */}
    <circle cx="20" cy="150" r="3" fill="none" stroke="#C5A54E" strokeWidth="1.5" />
    {/* Bell body */}
    <path d="M20 153 C 12 153, 8 168, 6 180 L 34 180 C 32 168, 28 153, 20 153 Z" fill="#C5A54E" />
    {/* Bell clapper */}
    <circle cx="20" cy="180" r="3" fill="#4A1C2B" opacity="0.8"/>
  </svg>
);

const Toran = () => (
  <div className="absolute top-0 inset-x-0 w-full overflow-hidden leading-none z-0 opacity-80 flex gap-0 pointer-events-none">
    {[...Array(12)].map((_, i) => (
      <svg key={i} className="min-w-[8%] h-auto max-w-[100px]" viewBox="0 0 100 40" fill="none" preserveAspectRatio="none">
        <path d="M0 0 Q 50 25 100 0" stroke="#C5A54E" strokeWidth="1.5" opacity="0.7" fill="none" />
        <path d="M20 5 Q 25 15 20 25 Q 15 15 20 5" fill="#C5A54E" opacity="0.6"/>
        <path d="M50 12 Q 55 22 50 32 Q 45 22 50 12" fill="#4A1C2B" opacity="0.8"/>
        <path d="M80 5 Q 85 15 80 25 Q 75 15 80 5" fill="#C5A54E" opacity="0.6"/>
      </svg>
    ))}
  </div>
);

const CornerMandala = ({ className }: {className?: string}) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <path d="M50 0 L 65 35 L 100 50 L 65 65 L 50 100 L 35 65 L 0 50 L 35 35 Z" fill="#C5A54E" opacity="0.7" />
    <circle cx="50" cy="50" r="22" fill="none" stroke="#FAF5ED" strokeWidth="1.5" opacity="0.9"/>
    <circle cx="50" cy="50" r="12" fill="none" stroke="#FAF5ED" strokeWidth="1.5" opacity="0.9"/>
  </svg>
);

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] bg-cream-bg flex items-center py-24 overflow-hidden">
      {/* Decorative extracted from user new image */}
      <Toran />
      <HangingBell className="absolute top-0 left-4 md:left-12 w-8 md:w-10 h-auto opacity-70" />
      <HangingBell className="absolute top-0 right-4 md:right-12 w-8 md:w-10 h-auto opacity-70" />
      <CornerMandala className="absolute top-8 left-8 w-16 md:w-24 h-auto opacity-30 drop-shadow-sm pointer-events-none hidden md:block" />
      <CornerMandala className="absolute top-8 right-8 w-16 md:w-24 h-auto opacity-30 drop-shadow-sm pointer-events-none hidden md:block" />

      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-radial from-gold-primary/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-radial from-maroon-deep/[0.03] to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center z-10 relative">
        {/* Left Content */}
        <div className="text-center md:text-left z-10 pt-16 md:pt-10">
          <ScrollReveal>
            <span className="inline-block font-body text-[13px] text-gold-primary uppercase tracking-[3px] mb-6">
              ✦ Pure & Sacred
            </span>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <h1 className="font-display text-4xl md:text-[56px] font-bold text-maroon-deep leading-[1.2] mb-6 uppercase tracking-wider">
              A New Chapter Of <br />
              <span className="italic gold-shimmer block md:inline mt-2 md:mt-0 tracking-normal capitalize">Devotion Begins</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={2}>
            <p className="font-body text-base md:text-lg text-text-muted max-w-lg mx-auto md:mx-0 mb-10 leading-relaxed">
              Discover handcrafted pooja essentials made with devotion, purity,
              and the finest natural ingredients.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={3}>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a href="#shop" className="w-full sm:w-auto text-center bg-gold-primary text-maroon-deep font-body font-semibold text-[15px] px-8 py-3.5 rounded-full hover:bg-gold-light transition-all duration-200">
                Shop Collection
              </a>
              <a href="#about" className="w-full sm:w-auto text-center border-2 border-maroon-deep text-maroon-deep font-body font-semibold text-[15px] px-8 py-3.5 rounded-full hover:bg-maroon-deep hover:text-cream-bg transition-all duration-200">
                Our Story
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Content */}
        <div className="flex items-center justify-center relative pt-8 md:pt-0">
          <ScrollReveal delay={2} className="w-full max-w-[420px] relative z-10">
            {/* The Archway container mimicking the temple structure aesthetic */}
            <div className="relative w-full aspect-[4/5] bg-cream-dark/80 rounded-t-full rounded-b-xl border border-gold-primary/20 flex flex-col items-center justify-end overflow-hidden shadow-sm p-8 pt-16">
              {/* Inner arch border */}
              <div className="absolute inset-4 border border-gold-primary/20 rounded-t-full rounded-b-lg pointer-events-none"></div>
              
              <HeroDiya />
              
              {/* Base silhouette simulating temple stairs structure */}
              <div className="w-[80%] h-12 bg-maroon-deep/5 mt-8 border-t-2 border-gold-primary/30 relative flex flex-col items-center">
                 <div className="w-[80%] h-3 bg-maroon-deep/10 border-t border-gold-primary/20"></div>
                 <div className="w-[60%] h-3 bg-maroon-deep/15 border-t border-gold-primary/10"></div>
                 <div className="w-[40%] h-6 bg-maroon-deep/20 border-t border-gold-primary/10"></div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
