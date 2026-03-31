"use client";

import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";
import { Button } from "@/components/ui/button";

// Using elegant unsplash stock imagery representing pooja/traditional vibe for products 
const products = [
  { name: "Chandan Premium Agarbatti", img: "/products/agarbatti.png", price: 349, mrp: 499 },
  { name: "Navagraha Havan Samagri", img: "/products/havan_samagri.png", price: 449, mrp: 699 },
  { name: "Bhimseni Kapoor Pure", img: "/products/bhimseni_kapoor.png", price: 199, mrp: 349 },
  { name: "Brass Diya Set", img: "/products/brass_diya.png", price: 799, mrp: 999 },
];

export default function FeaturedProducts() {
  const handleAddToCart = (name: string) => {
    alert(`🛒 Added ${name} to your cart!`);
  };

  return (
    <section id="shop" className="bg-cream-bg pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <SectionHeading title="Bestsellers" />
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <ScrollReveal key={product.name} delay={Math.min(i + 1, 4) as 1|2|3|4}>
              <div className="bg-white rounded-2xl border border-[rgba(197,165,78,0.12)] p-0 overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-200">
                {/* 1:1 image area with cream-dark bg */}
                <div className="relative aspect-square bg-[#F2EBE0] flex items-center justify-center w-full overflow-hidden">
                  <img src={product.img} alt={product.name} className="object-cover w-full h-full mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-400 ease-in-out" />
                </div>

                <div className="flex flex-col flex-grow">
                  <h3 className="font-display font-semibold text-[16px] text-[#2D1A0E] mt-4 px-4 truncate leading-[1.6]">
                    {product.name}
                  </h3>
                  
                  <div className="px-4 mt-[2px] mb-2">
                    <span className="font-body font-bold text-[#4A1C2B] text-[16px]">₹{product.price}</span>
                    <span className="font-body text-[#7A6B5D] font-normal text-[14px] line-through ml-2">₹{product.mrp}</span>
                  </div>

                  <button 
                    onClick={() => handleAddToCart(product.name)}
                    className="mx-4 mb-4 mt-auto py-[10px] rounded-full border-[1.5px] border-[#C5A54E] text-[#C5A54E] font-body font-semibold text-[13px] uppercase tracking-[0.06em] hover:bg-[#C5A54E] hover:text-[#4A1C2B] transition-colors duration-200 cursor-pointer text-center bg-transparent"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ScrollReveal delay={1}>
            <button 
              onClick={() => alert("Redirecting to full collection. . .")}
              className="inline-flex flex-row items-center gap-2 bg-[#4A1C2B] text-cream-bg font-body font-semibold text-[14px] uppercase tracking-[0.08em] px-[32px] py-[14px] rounded-full hover:bg-maroon-medium hover:scale-[1.02] shadow-md transition-all duration-200 ease-in-out border-none"
            >
              View All Bestsellers
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
