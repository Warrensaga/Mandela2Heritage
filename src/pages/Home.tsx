import HeroSlider from "../components/HeroSlider";
import TrustStrip from "../components/TrustStrip";
import CategoryGrid from "../components/CategoryGrid";
import ProductTabs from "../components/ProductTabs";
import ArtisanWorkshop from "../components/ArtisanWorkshop";
import PromoBanners from "../components/PromoBanners";
import NewsletterPopup from "../components/NewsletterPopup";
import { motion } from "motion/react";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full relative overflow-hidden"
    >
      {/* 1. Cross-fade Dynamic Carousel Banner Slider */}
      <HeroSlider />

      {/* 2. Horizontal Scrollable Masonry Trust Metrics strip */}
      <TrustStrip />

      {/* 3. Shop by Categories bento columns */}
      <CategoryGrid />

      {/* 4. Tabbed filters collections carousel */}
      <ProductTabs />

      {/* 5. Asymmetric CAD Blueprint Artisan Workshop selection simulation */}
      <ArtisanWorkshop />

      {/* 6. Custom Orders & Airbnb combo packages graphics row */}
      <PromoBanners />

      {/* 7. Scheduled delay discount coupon subscription popover */}
      <NewsletterPopup />
    </motion.div>
  );
}
