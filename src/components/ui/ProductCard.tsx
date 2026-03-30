interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  mrp: number;
  badge?: "Bestseller" | "New";
  icon: React.ReactNode;
}

export default function ProductCard({
  name,
  description,
  price,
  mrp,
  badge,
  icon,
}: ProductCardProps) {
  return (
    <div className="product-card bg-white rounded-2xl overflow-hidden border border-gold-pale/40 group cursor-pointer">
      {/* Image Placeholder */}
      <div className="relative aspect-square bg-cream-dark flex items-center justify-center overflow-hidden">
        <div className="text-gold-primary/30 group-hover:text-gold-primary/50 transition-colors duration-300">
          {icon}
        </div>
        {badge && (
          <span className="absolute top-3 left-3 bg-gold-primary text-maroon-deep text-[11px] font-body font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-maroon-deep/0 group-hover:bg-maroon-deep/5 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        <h3 className="font-body font-semibold text-[15px] text-text-dark mb-1 leading-snug">
          {name}
        </h3>
        <p className="font-body text-[13px] text-text-muted mb-3 truncate">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-body font-bold text-maroon-deep text-lg">
              ₹{price}
            </span>
            <span className="font-body text-text-muted text-sm line-through">
              ₹{mrp}
            </span>
          </div>
          <button
            className="px-4 py-2 rounded-full border border-gold-primary text-gold-primary text-[13px] font-body font-semibold
                       hover:bg-gold-primary hover:text-maroon-deep transition-all duration-250 cursor-pointer"
            aria-label={`Add ${name} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
