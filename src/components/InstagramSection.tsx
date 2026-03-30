import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

/* Simple pooja-themed SVG placeholders for each Instagram post */
const postIcons = [
  // Diya
  <svg key="1" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path d="M20 6C20 6 16 12 16 15C16 17.2 17.8 19 20 19C22.2 19 24 17.2 24 15C24 12 20 6 20 6Z" fill="#C5A54E" opacity="0.4" />
    <ellipse cx="20" cy="22" rx="10" ry="3" fill="#C5A54E" opacity="0.3" />
    <path d="M10 22C10 22 9 30 14 33C16 34 18 34 20 34C22 34 24 34 26 33C31 30 30 22 30 22" fill="#C5A54E" opacity="0.2" />
  </svg>,
  // Flower
  <svg key="2" width="40" height="40" viewBox="0 0 40 40" fill="none">
    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
      <ellipse
        key={i}
        cx="20"
        cy="20"
        rx="4"
        ry="8"
        fill="#C5A54E"
        opacity="0.25"
        transform={`rotate(${angle} 20 20)`}
      />
    ))}
    <circle cx="20" cy="20" r="4" fill="#C5A54E" opacity="0.4" />
  </svg>,
  // Om symbol simplified
  <svg key="3" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path d="M12 24C12 28 16 30 20 30C24 30 28 28 28 24C28 20 24 18 20 20C16 22 12 20 12 16C12 12 16 10 20 10C24 10 28 12 28 16" stroke="#C5A54E" strokeWidth="1.5" opacity="0.4" fill="none" />
    <circle cx="28" cy="10" r="2" fill="#C5A54E" opacity="0.3" />
    <path d="M26 6Q32 6 30 12" stroke="#C5A54E" strokeWidth="1" opacity="0.3" fill="none" />
  </svg>,
  // Kalash
  <svg key="4" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <ellipse cx="20" cy="32" rx="8" ry="3" fill="#C5A54E" opacity="0.3" />
    <path d="M12 32V22C12 18 16 14 20 14C24 14 28 18 28 22V32" fill="#C5A54E" opacity="0.2" />
    <path d="M16 14C16 14 14 10 20 6C26 10 24 14 24 14" fill="#C5A54E" opacity="0.3" />
    <path d="M20 6V3" stroke="#C5A54E" strokeWidth="1" opacity="0.4" />
    <path d="M18 4C18 4 20 2 22 4" stroke="#C5A54E" strokeWidth="0.8" opacity="0.3" fill="none" />
  </svg>,
];

export default function InstagramSection() {
  return (
    <section className="py-16 md:py-24 bg-cream-bg">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <InstagramIcon className="w-6 h-6 text-maroon-deep" />
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-maroon-deep">
                Follow Our Journey
              </h2>
            </div>
            <a
              href="https://instagram.com/ramvarnam"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-gold-primary hover:text-gold-light transition-colors duration-200 text-lg font-medium"
            >
              @ramvarnam
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {postIcons.map((icon, i) => (
              <a
                key={i}
                href="https://instagram.com/ramvarnam"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group aspect-square rounded-xl bg-cream-dark flex items-center justify-center overflow-hidden border border-gold-pale/20"
              >
                {icon}
                {/* Hover overlay */}
                <div className="insta-overlay absolute inset-0 bg-maroon-deep/60 flex items-center justify-center rounded-xl">
                  <InstagramIcon className="w-8 h-8 text-white" />
                </div>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
