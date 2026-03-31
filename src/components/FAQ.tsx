"use client";

import { useState } from "react";
import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const faqs = [
  {
    question: "What makes Ramvarnam's pooja essentials unique?",
    answer: "All our products are 100% natural, handcrafted in Champaran using traditional Vedic methods, and completely free from harmful chemicals or synthetic fragrances."
  },
  {
    question: "Do your incense sticks contain charcoal?",
    answer: "No, our premium agarbatti and dhoop are completely charcoal-free and bamboo-less, ensuring a clean, low-smoke, and spiritually pure burning experience."
  },
  {
    question: "Do you ship across India?",
    answer: "Yes, we provide secure pan-India shipping. Orders are beautifully packaged and typically dispatched within 24-48 hours to reach your doorstep safely."
  },
  {
    question: "Are your products safe for daily indoor use?",
    answer: "Absolutely. Because our formulations rely on natural herbs, pure desi cow dung, and essential oils, they are non-irritating, low smoke, and perfect for daily indoor devotion."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#FAF5ED] py-12">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <SectionHeading title="Frequently Asked Questions" />
        </ScrollReveal>

        <div className="mt-8 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={index} delay={((index % 4) + 1) as 1|2|3|4}>
                <div 
                  className={`border border-[rgba(197,165,78,0.2)] rounded-xl overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-white shadow-[0_4px_14px_rgba(197,165,78,0.05)]' : 'bg-transparent hover:bg-white/50'}`}
                >
                  <button
                    className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className={`font-display font-semibold text-[17px] md:text-[19px] transition-colors duration-300 ${isOpen ? 'text-[#C5A54E]' : 'text-[#4A1C2B]'}`}>
                      {faq.question}
                    </span>
                    <span className={`text-[#C5A54E] flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </span>
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[200px] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="px-6 font-body text-[15px] leading-relaxed text-[#7A6B5D]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
