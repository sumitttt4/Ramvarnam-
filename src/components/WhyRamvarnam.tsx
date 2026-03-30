import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const values = [
  {
    title: "Rooted in Tradition",
    description:
      "Every product carries the wisdom of ancient Indian rituals, passed down through generations in Champaran, Bihar. We honour the sacred practices that connect us to the divine.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Namaste / Prayer hands */}
        <path d="M20 8V4" />
        <path d="M14 20C14 20 14 14 20 10C26 14 26 20 26 20" />
        <path d="M14 20L12 30C12 32 14 34 16 34H24C26 34 28 32 28 30L26 20" />
        <path d="M17 20V26" />
        <path d="M23 20V26" />
        <path d="M20 10L20 20" />
      </svg>
    ),
  },
  {
    title: "Pure Ingredients Only",
    description:
      "We source only the finest natural ingredients — pure sandalwood, authentic herbs, and organic materials. No chemicals, no shortcuts, no compromises on purity.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Leaf / Plant */}
        <path d="M20 36V20" />
        <path d="M20 28C14 28 8 24 8 16C8 8 16 4 20 4" />
        <path d="M20 20C26 20 32 16 32 10C32 4 24 4 20 4" />
        <path d="M12 22C14 20 17 19 20 20" />
        <path d="M28 12C26 14 23 15 20 14" />
      </svg>
    ),
  },
  {
    title: "Handcrafted with Care",
    description:
      "Each item is carefully handcrafted by skilled artisans who treat their work as worship. From rolling agarbatti to blending havan samagri — every step is an act of devotion.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Hand / Artisan */}
        <path d="M10 22C10 22 10 18 14 16C18 14 18 12 18 10" />
        <path d="M18 10C18 8 16 6 14 6C12 6 10 8 10 10V22" />
        <path d="M18 14H24C26 14 28 16 28 18V20" />
        <path d="M28 20C30 20 32 22 32 24C32 26 30 28 28 28H14C12 28 10 26 10 24V22" />
        <path d="M14 28V34" />
        <path d="M28 28V34" />
        <circle cx="20" cy="8" r="2" />
      </svg>
    ),
  },
];

export default function WhyRamvarnam() {
  return (
    <section id="about" className="py-16 md:py-24 bg-cream-bg">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <SectionHeading title="Why Ramvarnam?" />
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {values.map((val, i) => (
            <ScrollReveal key={val.title} delay={Math.min(i + 1, 3) as 1|2|3}>
              <div className="value-card bg-white rounded-2xl p-7 md:p-8 border-t-4 border-t-gold-primary shadow-sm h-full">
                <div className="w-14 h-14 rounded-xl bg-gold-pale/40 flex items-center justify-center text-gold-primary mb-5">
                  {val.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-maroon-deep mb-3">
                  {val.title}
                </h3>
                <p className="font-body text-[14px] text-text-muted leading-relaxed">
                  {val.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
