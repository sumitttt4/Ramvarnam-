import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";

const SectionDivider = () => (
  <div className="flex items-center justify-center py-20">
    <div className="flex items-center gap-4 opacity-40">
      <div className="w-16 md:w-32 h-[1px] bg-gold-primary"></div>
      <div className="w-2 h-2 rotate-45 bg-gold-primary"></div>
      <div className="w-16 md:w-32 h-[1px] bg-gold-primary"></div>
    </div>
  </div>
);

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <TrustBar />
        <SectionDivider />
        <Categories />
        <SectionDivider />
        <FeaturedProducts />
        <SectionDivider />
      </main>
      <Footer />
    </>
  );
} 
