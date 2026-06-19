import React, { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronRight, ArrowLeft, SlidersHorizontal } from "lucide-react";
import { products } from "../data/products";
import { categories } from "../data/categories";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();

  // Find category detail
  const category = categories.find((c) => c.slug === slug);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    return products.filter((p) => p.category === slug);
  }, [slug]);

  useEffect(() => {
    // Scroll to top on category transition
    window.scrollTo({ top: 0, behavior: "instant" as any });
  }, [slug]);

  // Handle wrong category slug
  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center pt-[110px]">
        <div className="bg-white rounded-3xl p-10 max-w-sm shadow-md border border-gray-100 flex flex-col items-center">
          <div className="text-saleRed mb-4 p-3 bg-red-50 rounded-full border border-red-100">
            <SlidersHorizontal size={32} />
          </div>
          <h2 className="font-serif font-bold text-xl text-textDark mb-1">Category Not Found</h2>
          <p className="text-xs text-textMuted leading-relaxed mb-6">
            The category slug you matched does not map to our Nairobi showroom.
          </p>
          <Link
            to="/shop"
            className="bg-primary hover:bg-navy text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-full inline-flex items-center gap-1.5 focus:outline-none"
            id="btn-category-notfound-shop"
          >
            <ArrowLeft size={14} />
            <span>Go to All Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div id="category-page" className="min-h-screen bg-[#fafbfc] pt-[110px] pb-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* BREADCRUMB INDICATOR ROW */}
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-textMuted uppercase tracking-wider mb-6 text-left" id="category-breadcrumbs">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={11} className="text-gray-300" />
          <Link to="/shop" className="hover:text-primary">Showroom</Link>
          <ChevronRight size={11} className="text-gray-300" />
          <span className="text-textDark font-semibold">{category.label}</span>
        </div>

        {/* HERO HEADER INFO BANNER */}
        <div className="relative rounded-3xl overflow-hidden min-h-[180px] md:min-h-[220px] flex items-center p-6 md:p-10 mb-8 border border-neutral-100 shadow-xs">
          <img
            src={category.image}
            alt={category.label}
            className="absolute inset-0 w-full h-full object-cover z-0"
            referrerPolicy="no-referrer"
          />
          {/* Gentle dark gradient shading overlay */}
          <div className="absolute inset-0 bg-navy/60 z-10" />

          <div className="relative z-20 text-left text-white max-w-xl">
            <h1 className="font-serif font-bold text-2xl md:text-4xl text-white mb-2 leading-tight">
              {category.label} Collection
            </h1>
            <p className="text-white/80 text-xs md:text-sm font-light leading-relaxed">
              Explore our pristine range of handcrafted furniture models, built in Nairobi with solid timber, customized finishes, and luxurious density fillings.
            </p>
          </div>
        </div>

        {/* Dynamic Items count panel */}
        <div className="flex justify-between items-center mb-8 pb-3 border-b border-gray-100 text-left">
          <span className="font-serif font-bold text-sm text-textDark">
            Available {category.label} ({filteredProducts.length})
          </span>
          <Link to="/shop" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
            <span>&larr; View all showrooms</span>
          </Link>
        </div>

        {/* GRID OF PRODUCTS */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-105 rounded-2xl p-16 text-center text-sm text-textMuted max-w-lg mx-auto">
            No products categorized under {category.label} right now. Select "View all showrooms" to discover models!
          </div>
        )}

      </div>
    </div>
  );
}
