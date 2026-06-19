import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, ArrowUpDown, RefreshCw, X } from "lucide-react";
import { products } from "../data/products";
import { categories } from "../data/categories";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearchQuery = searchParams.get("search") || "";

  // 1. FILTER STATES
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(200000);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlySale, setOnlySale] = useState(false);
  const [onlyBestSeller, setOnlyBestSeller] = useState(false);
  const [sortOption, setSortOption] = useState<string>("featured");

  // Sync state if query URL parameters update
  useEffect(() => {
    const q = searchParams.get("search");
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Handle category shortcut parameter if set (e.g., in category redirect links)
  const categoryParam = searchParams.get("category");
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
      // clear parameter to prevent sticking
      const newParams = new URLSearchParams(searchParams);
      newParams.delete("category");
      setSearchParams(newParams);
    }
  }, [categoryParam]);

  // Toggle category checkboxes helper
  const handleCategoryToggle = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug]
    );
  };

  // Reset all filters back to showroom standards
  const handleResetFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(200000);
    setSearchQuery("");
    setOnlyNew(false);
    setOnlySale(false);
    setOnlyBestSeller(false);
    setSortOption("featured");
    setSearchParams({});
  };

  // 2. CLIENT-SIDE COMPUTED DYNAMIC MATCHES
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Search query filter matching
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category selections filters
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Slider bounds filter
    result = result.filter((p) => {
      const activePrice = p.salePrice !== null ? p.salePrice : p.price;
      return activePrice <= maxPrice;
    });

    // Special status filters
    if (onlyNew) result = result.filter((p) => p.isNew);
    if (onlySale) result = result.filter((p) => p.isOnSale);
    if (onlyBestSeller) result = result.filter((p) => p.isBestSeller);

    // Sorting parameters logic
    switch (sortOption) {
      case "price-asc":
        result.sort((a, b) => {
          const priceA = a.salePrice !== null ? a.salePrice : a.price;
          const priceB = b.salePrice !== null ? b.salePrice : b.price;
          return priceA - priceB;
        });
        break;
      case "price-desc":
        result.sort((a, b) => {
          const priceA = a.salePrice !== null ? a.salePrice : a.price;
          const priceB = b.salePrice !== null ? b.salePrice : b.price;
          return priceB - priceA;
        });
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [searchQuery, selectedCategories, maxPrice, onlyNew, onlySale, onlyBestSeller, sortOption]);

  return (
    <div id="shop-page" className="min-h-screen bg-[#fafbfc] pt-[110px] pb-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* SHOP HERO BANNER HEADER */}
        <div className="text-left mb-10 pb-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif font-semibold text-3xl md:text-4xl text-textDark tracking-tight">
              All Products
            </h1>
            <p className="text-xs md:text-sm text-textMuted mt-1.5 leading-relaxed">
              Handcrafted hardwood furniture built on Eastern Bypass, Ruiru, Nairobi.
            </p>
          </div>
          
          <div className="text-xs text-textMuted font-medium shrink-0 bg-white border border-gray-100 px-3.5 py-1.5 rounded-full shadow-xs self-start sm:self-auto">
            Showing <strong className="text-textDark font-bold">{filteredAndSortedProducts.length}</strong> of <strong className="text-textDark font-bold">{products.length}</strong> products
          </div>
        </div>

        {/* Query Tag indicators if search query is lingering */}
        {searchQuery && (
          <div className="flex items-center gap-2 mb-6 bg-blueLight/40 border border-primary/10 rounded-2xl p-3 text-sm self-start max-w-max">
            <span className="text-textMuted text-xs">Search Filter:</span>
            <strong className="text-primary text-xs font-bold font-serif">"{searchQuery}"</strong>
            <button
              onClick={() => {
                setSearchQuery("");
                const newParams = new URLSearchParams(searchParams);
                newParams.delete("search");
                setSearchParams(newParams);
              }}
              className="text-textMuted hover:text-saleRed p-0.5 rounded-full transition-colors ml-1 cursor-pointer"
              title="Clear search"
              id="btn-clear-search-query"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* TWO PANEL INTERACTION GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* LEFT SIDEBAR FILTERS (Sticky on Desktop) */}
          <div id="shop-sidebar-filters" className="space-y-6 lg:sticky lg:top-24 h-max lg:border-r lg:border-gray-100 lg:pr-6 text-left">
            
            {/* Header reset control row */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <span className="font-serif font-bold text-base text-textDark flex items-center gap-1.5">
                <SlidersHorizontal size={16} className="text-primary" />
                <span>Filters &amp; Sort</span>
              </span>
              <button
                onClick={handleResetFilters}
                className="text-[10px] uppercase font-bold text-accent tracking-wider hover:text-primary transition-colors flex items-center gap-0.5 cursor-pointer"
                id="btn-reset-filters"
              >
                <RefreshCw size={11} />
                <span>Reset</span>
              </button>
            </div>

            {/* SORTING SELECT */}
            <div className="space-y-2.5">
              <label htmlFor="sort-dropdown" className="text-xs uppercase font-bold tracking-wider text-textMuted">
                 Sort Collection
              </label>
              <div className="relative">
                <select
                  id="sort-dropdown"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full bg-white border border-gray-250 hover:border-gray-300 px-3.5 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="featured">Featured / Showcase</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Catalog Newest first</option>
                </select>
                <ArrowUpDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none" />
              </div>
            </div>

            {/* CATEGORY CHECKBOX MULTISELECT */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <span className="text-xs uppercase font-bold tracking-wider text-textMuted block">
                Showroom Categories
              </span>
              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {categories.map((cat) => {
                  const itemsCount = products.filter((p) => p.category === cat.slug).length;
                  return (
                    <label
                      key={cat.slug}
                      className="flex items-center justify-between text-xs text-textDark hover:text-primary transition-colors cursor-pointer"
                      id={`label-category-filter-${cat.slug}`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.slug)}
                          onChange={() => handleCategoryToggle(cat.slug)}
                          className="rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                          id={`checkbox-category-${cat.slug}`}
                        />
                        <span className="font-serif font-medium capitalize">{cat.label}</span>
                      </div>
                      <span className="text-[10px] text-textMuted bg-neutral-100 px-2 py-0.5 rounded-full">
                        {itemsCount}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* PRICE RANGE SLIDER */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase font-bold tracking-wider text-textMuted block">
                  Price Limit
                </span>
                <span className="text-[10px] text-accent font-bold">
                  KES {maxPrice.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="10000"
                max="200000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary h-1.5 bg-gray-200 rounded-lg cursor-pointer"
                id="range-input-price"
              />
              <div className="flex items-center justify-between text-[11px] text-textMuted font-mono">
                <span>KES 10,000</span>
                <span>KES 200,000</span>
              </div>
            </div>

            {/* SEPARATED ACCORDION STATUS TAG FLAGS */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <span className="text-xs uppercase font-bold tracking-wider text-textMuted block">
                Quick Selection Filters
              </span>
              <div className="space-y-2.5">
                <label className="flex items-center gap-2.5 text-xs text-textDark cursor-pointer" id="label-only-new">
                  <input
                    type="checkbox"
                    checked={onlyNew}
                    onChange={(e) => setOnlyNew(e.target.checked)}
                    className="rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                    id="checkbox-only-new"
                  />
                  <span>New Arrivals Collection</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-textDark cursor-pointer" id="label-only-sale">
                  <input
                    type="checkbox"
                    checked={onlySale}
                    onChange={(e) => setOnlySale(e.target.checked)}
                    className="rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                    id="checkbox-only-sale"
                  />
                  <span className="text-saleRed font-semibold">Special Sale Deals</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-textDark cursor-pointer" id="label-only-best">
                  <input
                    type="checkbox"
                    checked={onlyBestSeller}
                    onChange={(e) => setOnlyBestSeller(e.target.checked)}
                    className="rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                    id="checkbox-only-best"
                  />
                  <span>Show Best Sellers Only</span>
                </label>
              </div>
            </div>

          </div>

          {/* RIGHT PRODUCTS RESULT GRID */}
          <div className="lg:col-span-3">
            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              /* EMPTY RESULT PLACEHOLDER MATCH */
              <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-xs flex flex-col items-center justify-center min-h-[360px]">
                <div className="bg-blueLight text-primary p-4 rounded-full border border-primary/5 mb-4 max-w-max">
                  <SlidersHorizontal size={32} />
                </div>
                <h3 className="font-serif font-bold text-lg text-textDark mb-1">
                  No matching models found
                </h3>
                <p className="text-xs text-textMuted max-w-sm mb-6 leading-relaxed">
                  Try unchecking some category flags, raising your maximum price limit sliders, or clearing your custom search phrases.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-primary hover:bg-navy text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-full transition-colors cursor-pointer focus:outline-none shadow-sm"
                  id="btn-reset-empty-result"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
