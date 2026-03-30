import ScrollReveal from "./ui/ScrollReveal";

const trustItems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8C17 5.24 14.76 3 12 3C9.24 3 7 5.24 7 8" />
        <path d="M12 3V1" />
        <path d="M6.5 9C3.46 9 1 11.46 1 14.5C1 17.54 3.46 20 6.5 20H17.5C20.54 20 23 17.54 23 14.5C23 11.46 20.54 9 17.5 9H6.5Z" />
        <path d="M12 12v5" />
        <path d="M9 15l3 3 3-3" />
      </svg>
    ),
    label: "100% Natural",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    label: "Authentic & Pure",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    label: "Pan-India Shipping",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    label: "Made with Devotion",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-cream-dark border-y border-gold-pale/30">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-gold-pale/50">
            {trustItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-3 px-4"
              >
                <span className="text-gold-primary flex-shrink-0">
                  {item.icon}
                </span>
                <span className="font-body text-[13px] md:text-[14px] text-text-dark font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
