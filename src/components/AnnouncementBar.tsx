export default function AnnouncementBar() {
  const message =
    "✦ Free Shipping on Orders Above ₹499 ✦ Pure & Authentic Pooja Essentials ✦ Cash on Delivery Available ✦ The Soul of Indian Rituals ✦ ";

  return (
    <div className="w-full bg-maroon-deep border-b border-gold-pale/30 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-2.5">
        {/* Duplicate text for seamless loop */}
        {[...Array(4)].map((_, i) => (
          <span
            key={i}
            className="font-body text-[12px] text-gold-primary uppercase tracking-[2px] mx-4"
          >
            {message}
          </span>
        ))}
      </div>
    </div>
  );
}
