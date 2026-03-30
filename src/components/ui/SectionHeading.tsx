interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-semibold text-maroon-deep mb-4 leading-tight">
        {title}
      </h2>
      {/* Ornamental gold divider with lotus/diamond center */}
      <div className="flex items-center justify-center gap-3 mt-4">
        <span className="block h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent to-gold-primary" />
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="text-gold-primary flex-shrink-0"
        >
          <path
            d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5L10 0Z"
            fill="currentColor"
          />
        </svg>
        <span className="block h-[1px] w-12 md:w-20 bg-gradient-to-l from-transparent to-gold-primary" />
      </div>
      {subtitle && (
        <p className="text-text-muted font-body text-base md:text-lg mt-4 max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
