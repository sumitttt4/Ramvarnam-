import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const GoldStar = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="#C5A54E">
    <path d="M8 0l2.35 4.76L16 5.53l-4 3.9.94 5.5L8 12.42l-4.94 2.5.94-5.5-4-3.9 5.65-.77L8 0z" />
  </svg>
);

const testimonials = [
  {
    quote:
      "The fragrance of Ramvarnam agarbatti fills my prayer room with such divine energy. It truly elevates my daily pooja experience. Best quality I have found anywhere.",
    name: "Priya Sharma",
    location: "Lucknow, Uttar Pradesh",
  },
  {
    quote:
      "I have been using their havan samagri for all family ceremonies. The purity is unmatched — you can smell the difference from the very first offering. Highly recommended!",
    name: "Raghav Mishra",
    location: "Varanasi, Uttar Pradesh",
  },
  {
    quote:
      "Ordering the Dainik Pooja Kit was the best decision. Everything I need for my daily worship, beautifully packed and delivered right to my door. Wonderful quality and service.",
    name: "Anita Devi",
    location: "Patna, Bihar",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <SectionHeading title="Loved by Devotees" />
        </ScrollReveal>

        {/* Desktop grid / Mobile scroll */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={Math.min(i + 1, 3) as 1|2|3}>
              <div className="testimonial-card bg-white rounded-2xl p-7 md:p-8 shadow-sm h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <GoldStar key={j} />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-display italic text-[15px] md:text-[16px] text-text-dark leading-relaxed mb-6 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div>
                  <p className="font-body font-semibold text-[14px] text-maroon-deep">
                    {t.name}
                  </p>
                  <p className="font-body text-[13px] text-text-muted">
                    {t.location}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile horizontal scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory -mx-4 px-4">
          {testimonials.map((t) => (
            <div key={t.name} className="flex-shrink-0 w-[300px] snap-start">
              <div className="testimonial-card bg-white rounded-2xl p-6 shadow-sm h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <GoldStar key={j} />
                  ))}
                </div>
                <p className="font-display italic text-[15px] text-text-dark leading-relaxed mb-6 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-body font-semibold text-[14px] text-maroon-deep">
                    {t.name}
                  </p>
                  <p className="font-body text-[13px] text-text-muted">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
