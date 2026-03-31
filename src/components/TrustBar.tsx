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
    desc: "Pure ingredients, no chemicals",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    label: "Authentic & Pure",
    desc: "Rooted in Vedic tradition",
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
    desc: "Delivered to your doorstep",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    label: "Made with Devotion",
    desc: "Handcrafted in Champaran, Bihar",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-[#FAF5ED] border-b border-[rgba(197,165,78,0.15)] py-[14px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-4 lg:gap-0 lg:divide-x-[1px] lg:divide-[rgba(197,165,78,0.15)] relative">
            {trustItems.map((item, i) => (
              <div key={i} className="flex flex-row items-center justify-start lg:justify-center text-left px-6 lg:px-4 gap-4">
                <div className="w-[36px] h-[36px] flex-shrink-0 rounded-full bg-[rgba(197,165,78,0.1)] border border-[rgba(197,165,78,0.2)] flex items-center justify-center">
                  <span className="text-[#C5A54E] w-[18px] h-[18px] [&_svg]:w-[18px] [&_svg]:h-[18px]">
                    {item.icon}
                  </span>
                </div>
                <div className="flex flex-col">
                  <h4 className="font-display font-semibold text-[13px] md:text-[14px] text-[#4A1C2B] leading-tight">
                    {item.label}
                  </h4>
                  <p className="font-body font-normal text-[11px] md:text-[12px] text-[#7A6B5D] leading-tight mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
