"use client";

import { useState } from "react";
import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const categories = [
  { name: "Agarbatti & Dhoop", img: "/images/cat-agarbatti.jpg", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M10 22h4"/><path d="M12 2c-2 2-2 5 0 7 2-2 2-5 0-7z"/></svg> },
  { name: "Havan Samagri", img: "/images/cat-havan.jpg", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h12l-2-14H8L6 18z"/><path d="M4 18h16v-2H4v2z"/><path d="M12 10s-3-4-1-6c2-2 5 1 2 4"/></svg> },
  { name: "Pooja Kits", img: "/images/cat-pooja-kit.jpg", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M4 14h16"/></svg> },
  { name: "Camphor", img: "/images/cat-camphor.jpg", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 18a6 6 0 100-12 6 6 0 000 12z"/><path d="M12 10v2"/><path d="M10 12h4"/></svg> },
  { name: "Pooja Jal", img: "/images/cat-pooja-jal.jpg", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M12 22A6 6 0 0012 10a6 6 0 000 12z"/><path d="M12 2ca3 3 5 7 5 10s-5-3-5 0-2-7 5-10z"/></svg> },
  { name: "Sacred Idols", img: "/images/cat-idols.jpg", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 19V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14"/><path d="M5 22h14"/><path d="M12 14v5"/><path d="M12 10a2 2 0 100-4 2 2 0 000 4z"/><path d="M9 14h6"/></svg> }
];

function CategoryCard({ cat }: { cat: typeof categories[0] }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <a
        href="#shop"
        className="group flex flex-col items-center justify-center bg-[#F2EBE0] rounded-xl border border-[rgba(197,165,78,0.15)] hover:border-[#C5A54E] transition-all duration-250 ease-in-out hover:scale-[1.03] cursor-pointer text-center aspect-[3/2] relative overflow-hidden"
      >
        <div className="w-[44px] h-[44px] flex items-center justify-center [&>svg]:w-[44px] [&>svg]:h-[44px] text-[#C5A54E]">
          {cat.icon}
        </div>
        <span className="font-body text-[13px] mt-[12px] font-semibold text-[#4A1C2B]">
          {cat.name}
        </span>
      </a>
    );
  }

  return (
    <a
      href="#shop"
      className="group block relative rounded-xl overflow-hidden aspect-[3/2] cursor-pointer w-full"
    >
      <img 
        src={cat.img} 
        alt={cat.name} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.08] z-0"
        onError={() => setImageError(true)}
      />
      <div 
        className="absolute inset-0 z-10 transition-opacity duration-500 ease-in-out group-hover:opacity-75"
        style={{
          background: "linear-gradient(to top, rgba(74,28,43,0.85) 0%, rgba(74,28,43,0.3) 50%, transparent 100%)"
        }}
      />
      <div className="absolute bottom-0 left-0 w-full p-[20px] z-20 flex items-center justify-between">
        <span className="font-display font-semibold text-[20px] text-white">
          {cat.name}
        </span>
        <span className="text-[#C5A54E] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </a>
  );
}

export default function Categories() {
  return (
    <section id="categories" className="bg-cream-bg py-12">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <SectionHeading title="Shop by Category" />
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={Math.min(i + 1, 4) as 1|2|3|4}>
              <CategoryCard cat={cat} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
