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
    <div className="product-card bg-white rounded-2xl overflow-hidden border border-[rgba(197,165,78,0.12)] p-0 group cursor-pointer flex flex-col h-full">
      {/* Image Placeholder */}
      <div className="relative aspect-square bg-[#F2EBE0] flex items-center justify-center w-full overflow-hidden">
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
      <div className="flex flex-col flex-grow">
        <h3 className="font-display font-semibold text-[16px] text-[#2D1A0E] mt-4 px-4 truncate leading-[1.6]">
          {name}
        </h3>
        {description && (
          <p className="font-body text-[13px] text-text-muted px-4 mt-1 truncate">
            {description}
          </p>
        )}
        <div className="px-4 mt-[2px] mb-2 flex flex-grow items-center">
          <span className="font-body font-bold text-[#4A1C2B] text-[16px]">₹{price}</span>
          <span className="font-body text-[#7A6B5D] font-normal text-[14px] line-through ml-2">₹{mrp}</span>
        </div>

        <button className="mx-4 mb-4 mt-auto py-[10px] rounded-full border-[1.5px] border-[#C5A54E] text-[#C5A54E] font-body font-semibold text-[13px] uppercase tracking-[0.06em] hover:bg-[#C5A54E] hover:text-[#4A1C2B] transition-colors duration-200 cursor-pointer text-center bg-transparent">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
