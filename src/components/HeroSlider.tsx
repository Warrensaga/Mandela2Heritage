import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Slide {
  image: string;
  label: string;
  heading: string;
  sub: string;
  link: string;
  cta: string;
}

const slides: Slide[] = [
  {
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80",
    label: "LIVING ROOM COLLECTION",
    heading: "Stylish Comfort Transcending Time",
    sub: "Custom sofas crafted with premium fabrics for elegant Nairobi homes.",
    link: "/category/sofas",
    cta: "Shop Sofas",
  },
  {
    image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1600&q=80",
    label: "BEDROOM COLLECTION",
    heading: "Make Your Bedroom a Sanctuary",
    sub: "Heritage king, queen, and custom beds built to lasting standards.",
    link: "/category/beds",
    cta: "Shop Beds",
  },
  {
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80",
    label: "DINING COLLECTION",
    heading: "Bring the Family Together",
    sub: "4 to 8-seater customized dining sets carved from genuine Kenyan Mahogany.",
    link: "/category/dining-tables",
    cta: "Shop Dining Sets",
  }
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Set up auto scrolling timer
  useEffect(() => {
    timerRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide]);

  const handleManualControl = (action: () => void) => {
    if (timerRef.current) clearInterval(timerRef.current);
    action();
    timerRef.current = setInterval(nextSlide, 5000);
  };

  return (
    <div id="hero-slider" className="relative h-screen min-h-[580px] w-full overflow-hidden bg-navy">
      {/* Background slide images */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Dark overlay to ensure crisp readability */}
            <div className="absolute inset-0 bg-navy/60 md:bg-navy/55 mix-blend-multiply z-10" />
            <img
              src={slides[activeIndex].image}
              alt={slides[activeIndex].heading}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Active slide content */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="max-w-5xl mx-auto px-6 md:px-12 w-full text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-accent text-xs md:text-sm font-bold tracking-[0.25em] mb-4 md:mb-5 block uppercase"
              >
                {slides[activeIndex].label}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="text-white font-serif text-3xl md:text-5xl lg:text-6xl font-semibold leading-[1.12] mb-5 tracking-tight max-w-4xl"
              >
                {slides[activeIndex].heading}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-white/80 text-sm md:text-lg mb-8 max-w-2xl font-light tracking-wide leading-relaxed"
              >
                {slides[activeIndex].sub}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.4 }}
              >
                <Link
                  to={slides[activeIndex].link}
                  className="group relative inline-flex items-center gap-2.5 bg-primary text-white font-semibold text-xs py-3.5 px-8 rounded-full border border-primary/20 hover:bg-accent hover:border-accent transition-all duration-300 shadow-lg shadow-black/10 text-center"
                  id={`btn-hero-slidestate-${activeIndex}`}
                >
                  <span>{slides[activeIndex].cta}</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Manual Sliding controls */}
      <button
        onClick={() => handleManualControl(prevSlide)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/10 hover:bg-white/10 text-white rounded-full p-2.5 backdrop-blur-xs transition-colors focus:outline-none hidden sm:flex items-center justify-center border border-white/5"
        aria-label="Previous slide"
        id="btn-hero-prev"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={() => handleManualControl(nextSlide)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/10 hover:bg-white/10 text-white rounded-full p-2.5 backdrop-blur-xs transition-colors focus:outline-none hidden sm:flex items-center justify-center border border-white/5"
        aria-label="Next slide"
        id="btn-hero-next"
      >
        <ChevronRight size={24} />
      </button>

      {/* Pagination indicators */}
      <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-2.5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleManualControl(() => setActiveIndex(index))}
            className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
              activeIndex === index ? "w-7 bg-accent" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            id={`indicator-slide-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
