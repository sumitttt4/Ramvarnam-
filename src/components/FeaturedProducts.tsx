import ScrollReveal from "./ui/ScrollReveal";
import SectionHeading from "./ui/SectionHeading";

// Using elegant unsplash stock imagery representing pooja/traditional vibe for products 
const products = [
  { name: "Chandan Premium Agarbatti", img: "https://images.unsplash.com/photo-1605333396783-daff15206ab6?auto=format&fit=crop&q=80&w=400", price: 349, mrp: 499 },
  { name: "Navagraha Havan Samagri", img: "https://images.unsplash.com/photo-1596704017254-9b121068fc22?auto=format&fit=crop&q=80&w=400", price: 449, mrp: 699 },
  { name: "Bhimseni Kapoor Pure", img: "https://images.unsplash.com/photo-1615555518296-a073f3281203?auto=format&fit=crop&q=80&w=400", price: 199, mrp: 349 },
  { name: "Brass Diya Set", img: "https://images.unsplash.com/photo-1542841791-ae28122d66d4?auto=format&fit=crop&q=80&w=400", price: 799, mrp: 999 },
];

export default function FeaturedProducts() {
  return (
    <section id="shop" className="bg-cream-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <SectionHeading title="Bestsellers" />
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <ScrollReveal key={product.name} delay={Math.min(i + 1, 4) as 1|2|3|4}>
              <div className="bg-white rounded-xl shadow-sm border border-gold-pale/20 overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-200">
                {/* 1:1 image area with cream-dark bg */}
                <div className="relative aspect-square bg-cream-dark w-full overflow-hidden">
                  <img src={product.img} alt={product.name} className="object-cover w-full h-full mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500" />
                </div>

                <div className="p-4 md:p-5 flex flex-col flex-grow">
                  <h3 className="font-body text-[15px] font-semibold text-text-dark mb-2 truncate">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-body font-bold text-maroon-deep text-lg">₹{product.price}</span>
                    <span className="font-body text-text-muted text-sm line-through decoration-text-muted/50">₹{product.mrp}</span>
                  </div>

                  <button className="mt-auto w-full py-2.5 rounded-full border border-gold-primary text-gold-primary font-body font-semibold text-[13px] hover:bg-gold-primary hover:text-maroon-deep transition-all duration-200 cursor-pointer">
                    Add to Cart
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
