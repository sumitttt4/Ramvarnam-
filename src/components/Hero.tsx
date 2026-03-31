"use client";

import { useState, useEffect } from "react";
import ScrollReveal from "./ui/ScrollReveal";

const slides = [
  {
    image: "/hero/1.png",
    subtitle: "✦ Premium Agarbatti",
    title: "Redefining Spirituality <br />with Premium Incense",
    desc: "Discover our handcrafted bamboo-less and charcoal-free incense collection for your daily devotion.",
    features: [
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20 M12 2C8 6 8 10 12 14 M12 10c4 4 4 8 0 12"/></svg>, label: "LOW SMOKE" },
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="4" width="16" height="16" rx="8"/><path d="M12 8v4l3 3"/></svg>, label: "NON IRRITATING" },
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 16a4 4 0 100-8 4 4 0 000 8z"/></svg>, label: "PURE FRAGRANCE" }
    ]
  },
  {
    image: "/hero/2.png",
    subtitle: "✦ PURE & SACRED",
    title: "A New Chapter of <br /><span class='italic text-gold-primary'>Devotion Begins</span>",
    desc: "Discover handcrafted pooja essentials made with devotion, purity, and the finest natural ingredients from the heart of Champaran.",
    features: []
  },
  {
    image: "/hero/3.png",
    subtitle: "✦ Sacred Light",
    title: "Illuminate Your Space <br />With Heritage Diyas",
    desc: "Beautifully handcrafted traditional brass oil lamps that bring warmth and timeless devotion to your home.",
    features: [
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L12 10 M12 10C8 10 5 13 5 17L19 17C19 13 16 10 12 10z M5 17L19 17 M10 21L14 21"/></svg>, label: "SOLID BRASS" },
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L15 9l7 1-5 5 1 7-7-4-7 4 1-7-5-5 7-1z"/></svg>, label: "HANDCRAFTED" },
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2 M12 21v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M1 12h2 M21 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42"/></svg>, label: "AUSPICIOUS" }
    ]
  },
  {
    image: "/hero/4.png",
    subtitle: "✦ Herbal Harmony",
    title: "The Essence of Nature <br />in Every Havan",
    desc: "Premium dried spiritual herbs and pure dhoop cones sourced directly from nature for the perfect offering.",
    features: [
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/></svg>, label: "ORGANIC" },
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12s1.5 2 4 2 4-2 4-2"/></svg>, label: "AROMATIC" },
      { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20 M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>, label: "PURE" }
    ]
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden bg-black">
      {/* Background Images Crossfade */}
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100" : "opacity-0"}`}
          style={{ backgroundImage: `url('${slide.image}')` }}
        />
      ))}
      
      {/* Gradient Overlay for text readability */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(20,10,5,0.9) 0%, rgba(20,10,5,0.7) 45%, rgba(20,10,5,0) 100%)" }}
      />

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 z-20 relative py-20 min-h-[500px] flex items-center">
        {slides.map((slide, index) => (
          <div 
            key={index} 
            className={`absolute left-4 md:left-8 max-w-[650px] text-left transition-all duration-1000 ease-in-out ${
              index === current 
                ? "opacity-100 translate-y-0 pointer-events-auto z-20" 
                : "opacity-0 translate-y-8 pointer-events-none z-0"
            }`}
          >
            <span className="inline-block font-body text-[14px] text-gold-primary uppercase tracking-[2px] mb-4 font-medium drop-shadow-sm">
              {slide.subtitle}
            </span>

            <h1 
              className="font-display font-semibold text-[44px] md:text-[56px] leading-[1.12] mb-6 text-[#FAF5ED] text-balance whitespace-pre-line"
              dangerouslySetInnerHTML={{ __html: slide.title }}
            />

            <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-[#FAF5ED]/90 mb-10 text-balance max-w-xl">
              {slide.desc}
            </p>

            {slide.features && slide.features.length > 0 && (
              <div className="flex flex-wrap items-center gap-6 md:gap-8 mb-10">
                {slide.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-[44px] h-[44px] rounded-full border border-gold-primary flex items-center justify-center text-gold-primary">
                      {feature.icon}
                    </div>
                    <span className="font-body text-[13px] font-bold text-[#FAF5ED] tracking-[0.1em] uppercase">
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className={`flex flex-col sm:flex-row items-center gap-4 ${(!slide.features || slide.features.length === 0) ? 'mt-8' : ''}`}>
              <a 
                href="#shop" 
                className="inline-flex items-center justify-center bg-gold-primary text-maroon-deep font-body font-semibold text-[14px] uppercase tracking-[0.08em] px-[32px] py-[14px] rounded-full hover:bg-[#B8963F] hover:scale-[1.02] shadow-[0_4px_14px_rgba(197,165,78,0.3)] transition-all duration-200 ease-in-out border-none"
              >
                Shop Collection
              </a>
              <a 
                href="#about" 
                className="inline-flex items-center justify-center bg-transparent border-[1.5px] border-gold-primary text-gold-primary font-body font-semibold text-[14px] uppercase tracking-[0.08em] px-[32px] py-[14px] rounded-full hover:bg-gold-primary hover:text-maroon-deep transition-all duration-200 ease-in-out"
              >
                Our Story
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === current ? "bg-gold-primary scale-125" : "bg-white/40 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

