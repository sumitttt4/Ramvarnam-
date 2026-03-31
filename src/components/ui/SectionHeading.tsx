interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-6">
      <h2 className="font-display font-semibold text-[38px] text-maroon-deep mb-0 leading-tight">
        {title}
      </h2>
      
      {subtitle && (
        <p className="text-text-muted font-body font-normal text-[15px] leading-[1.6] max-w-xl mx-auto mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}
