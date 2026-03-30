"use client";

import { useState } from "react";
import ScrollReveal from "./ui/ScrollReveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-cream-dark">
      <div className="max-w-xl mx-auto px-4 md:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-maroon-deep mb-4">
            Stay Connected to Sacred Living
          </h2>
          <p className="font-body text-text-muted text-base mb-8">
            Get updates on new arrivals, festive collections, and exclusive offers
          </p>
        </ScrollReveal>

        <ScrollReveal delay={1}>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-5 py-3.5 rounded-full bg-white border border-gold-pale/50 font-body text-[14px] text-text-dark placeholder:text-text-muted/60
                         focus:outline-none focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/20 transition-all duration-200"
              id="newsletter-email"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-gold-primary text-maroon-deep font-body font-semibold text-[14px]
                         hover:bg-gold-light transition-all duration-250 shadow-md shadow-gold-primary/20 cursor-pointer whitespace-nowrap"
            >
              {submitted ? "✓ Subscribed!" : "Subscribe"}
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
