import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

type TabType = "new" | "best" | "sale";

interface TabOption {
  key: TabType;
  label: string;
}

const tabOptions: TabOption[] = [
  { key: "new", label: "New Arrivals" },
  { key: "best", label: "Best Sellers" },
  { key: "sale", label: "On Sale" }
];

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState<TabType>("new");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Filter products based on active tab
  const filteredProducts = products.filter((p) => {
    if (activeTab === "new") return p.isNew;
    if (activeTab === "best") return p.isBestSeller;
    if (activeTab === "sale") return p.isOnSale;
    return true;
  });

  // Handle checking overflow and showing/hiding arrow sliders
  const checkScrollState = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 10);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  useEffect(() => {
    checkScrollState();
    window.addEventListener("resize", checkScrollState);
    return () => window.removeEventListener("resize", checkScrollState);
  }, [activeTab, filteredProducts]);

  const slide = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
      // Allow minor delay for smooth action to trigger event scroll checks
      setTimeout(checkScrollState, 400);
    }
  };

  return (
    <section id="collection-tabs-section" className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-3 border-b border-gray-100">
          <div className="text-left mb-6 md:mb-0">
            <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
              HERITAGE SELECTION
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-textDark font-semibold">
              Our Collection
            </h2>
          </div>

          {/* Tab buttons */}
          <div className="flex gap-4 md:gap-6 border-b-2 border-transparent overflow-x-auto scrollbar-none pb-0.5">
            {tabOptions.map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  if (scrollContainerRef.current) scrollContainerRef.current.scrollLeft = 0;
                }}
                className={`pb-3 font-serif font-semibold text-sm md:text-base border-b-2 tracking-wide transition-all duration-300 relative focus:outline-none whitespace-nowrap cursor-pointer ${
                  activeTab === tab.key
                    ? "border-primary text-primary font-bold scale-102"
                    : "border-transparent text-textMuted hover:text-textDark hover:border-textMuted/40"
                }`}
                id={`tab-btn-${tab.key}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive snap-scroll Carousel Container */}
        <div className="relative group">
          
          {/* Scroll left helper */}
          {canScrollLeft && (
            <button
              onClick={() => slide("left")}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg text-textDark rounded-full p-2.5 border border-gray-100 hover:bg-neutral-50 transition-all duration-200 focus:outline-none flex items-center justify-center cursor-pointer"
              aria-label="Scroll left"
              id="carousel-scroll-left"
            >
              <ChevronLeft size={20} className="text-textDark" />
            </button>
          )}

          {/* Carousel cards content with snap alignment */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScrollState}
            className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-6 pt-1"
            id="tabs-product-scroller"
          >
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="w-[78%] sm:w-[45%] md:w-[31%] xl:w-[23.5%] shrink-0 snap-start snap-always"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Scroll right helper */}
          {canScrollRight && (
            <button
              onClick={() => slide("right")}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg text-textDark rounded-full p-2.5 border border-gray-100 hover:bg-neutral-50 transition-all duration-200 focus:outline-none flex items-center justify-center cursor-pointer"
              aria-label="Scroll right"
              id="carousel-scroll-right"
            >
              <ChevronRight size={20} className="text-textDark" />
            </button>
          )}
        </div>

        {/* Extra Bottom Row CTAs */}
        <div className="text-center mt-10">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest hover:text-accent transition-colors"
            id="btn-collection-tabs-view-all"
          >
            <span>Browse Full Showroom Inventory</span>
            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}
