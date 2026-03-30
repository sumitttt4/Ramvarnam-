import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const categories = [
  { name: "Agarbatti & Dhoop", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M10 22h4"/><path d="M12 2c-2 2-2 5 0 7 2-2 2-5 0-7z"/></svg> },
  { name: "Havan Samagri", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h12l-2-14H8L6 18z"/><path d="M4 18h16v-2H4v2z"/><path d="M12 10s-3-4-1-6c2-2 5 1 2 4"/></svg> },
  { name: "Pooja Kits", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M4 14h16"/></svg> },
  { name: "Camphor", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 18a6 6 0 100-12 6 6 0 000 12z"/><path d="M12 10v2"/><path d="M10 12h4"/></svg> },
  { name: "Pooja Jal", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M12 22A6 6 0 0012 10a6 6 0 000 12z"/><path d="M12 2ca3 3 5 7 5 10s-5-3-5 0-2-7 5-10z"/></svg> },
  { name: "Sacred Idols", icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A54E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 19V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14"/><path d="M5 22h14"/><path d="M12 14v5"/><path d="M12 10a2 2 0 100-4 2 2 0 000 4z"/><path d="M9 14h6"/></svg> }
];

export default function Categories() {
  return (
    <section id="categories" className="bg-cream-bg">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <SectionHeading title="Shop by Category" />
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={Math.min(i + 1, 4) as 1|2|3|4}>
              <a
                href="#shop"
                className="group flex flex-col items-center bg-white p-6 rounded-xl border border-gold-pale/30 hover:border-gold-primary transition-all duration-200 hover:scale-[1.03] shadow-sm hover:shadow-md cursor-pointer"
              >
                <div className="mb-3">
                  {cat.icon}
                </div>
                <span className="font-body text-[14px] font-semibold text-text-dark text-center group-hover:text-maroon-deep transition-colors duration-200">
                  {cat.name}
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
