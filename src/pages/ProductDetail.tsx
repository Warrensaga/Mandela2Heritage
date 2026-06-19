import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ChevronRight, Star, ShoppingCart, MessageSquare, Truck, ShieldCheck, Ruler, ArrowLeft, RotateCcw } from "lucide-react";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Find product by id from state
  const product = products.find((p) => p.id === Number(id));

  // If no product is matched redirection/back page
  useEffect(() => {
    // Scroll to top on load of detail pages
    window.scrollTo({ top: 0, behavior: "instant" as any });
  }, [id]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedQty, setSelectedQty] = useState(1);
  const [showToast, setShowToast] = useState(false);

  // If product not found in hardcoded list
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center pt-[110px]">
        <div className="bg-white rounded-3xl p-10 max-w-md shadow-md border border-gray-100 flex flex-col items-center">
          <div className="text-saleRed mb-4 p-3 bg-red-50 rounded-full border border-red-100">
            <RotateCcw size={32} />
          </div>
          <h2 className="font-serif font-bold text-xl text-textDark mb-1.5">Furniture Model Not Found</h2>
          <p className="text-xs text-textMuted leading-relaxed mb-6">
            The design or furniture package specification you tried loading does not exist or has been retired from the catalog.
          </p>
          <Link
            to="/shop"
            className="bg-primary hover:bg-navy text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-full inline-flex items-center gap-1.5 focus:outline-none shadow-xs"
            id="btn-notfound-shop"
          >
            <ArrowLeft size={14} />
            <span>Go Back to Showroom</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleQtyChange = (val: number) => {
    if (val < 1) return;
    setSelectedQty(val);
  };

  const handleAddToBasket = () => {
    addToCart(product, selectedQty);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleWhatsAppCheckout = () => {
    const currentPrice = product.salePrice !== null ? product.salePrice : product.price;
    const msg = `Hi @Mandela Heritage Furnitures! I would like to order:\n\n• ${product.name} x${selectedQty} @ KES ${currentPrice.toLocaleString()} each\n\nTotal: KES ${(currentPrice * selectedQty).toLocaleString()}\n\nPlease verify availability and delivery costs to my address.`;
    window.open(`https://wa.me/254701333358?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  // Filter 4 related models in same category
  const relatedModels = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const activePrice = product.salePrice !== null ? product.salePrice : product.price;
  const discountPercent = product.salePrice
    ? Math.round((1 - product.salePrice / product.price) * 100)
    : 0;

  return (
    <div id="product-detail-page" className="min-h-screen bg-[#fafbfc] pt-[110px] pb-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* BREADCRUMB INDICATOR ROW */}
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-textMuted uppercase tracking-wider mb-6 text-left flex-wrap" id="detail-breadcrumbs">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={11} className="text-gray-300" />
          <Link to="/shop" className="hover:text-primary">Showroom</Link>
          <ChevronRight size={11} className="text-gray-300" />
          <Link to={`/category/${product.category}`} className="hover:text-primary capitalize">
            {product.category.replace("-", " ")}
          </Link>
          <ChevronRight size={11} className="text-gray-300" />
          <span className="text-textDark font-semibold truncate max-w-[180px] md:max-w-none">{product.name}</span>
        </div>

        {/* DETAILS TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 bg-white rounded-3xl p-5 md:p-8 border border-gray-100 shadow-xs mb-16">
          
          {/* LEFT: IMAGE MINI-GALLERY */}
          <div className="space-y-4">
            
            {/* Main Primary Selected Image frame */}
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-gray-50 border border-neutral-100 select-all">
              <img
                src={product.images[activeImageIdx]}
                alt={`${product.name} primary shot`}
                className="w-full h-full object-cover"
                id="main-detail-photo"
                referrerPolicy="no-referrer"
              />

              {/* Status Promo Badges overlay */}
              {product.badge && (
                <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-sm z-10">
                  {product.badge}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="absolute top-4 right-4 bg-saleRed text-white text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-sm z-10 animate-pulse">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Thumbnails list row */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto scrollbar-none py-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 md:w-24 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border-2 cursor-pointer transition-all focus:outline-none ${
                      activeImageIdx === idx ? "border-accent shadow-sm scale-102" : "border-gray-100 hover:border-gray-300"
                    }`}
                    id={`thumb-btn-${idx}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: TEXT DETAIL INFORMATION COLUMN */}
          <div className="flex flex-col text-left justify-center">
            
            {/* Tag + Title headings */}
            <div>
              <span className="text-xs text-accent uppercase font-semibold tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-100 max-w-max inline-block mb-3.5">
                {product.category.replace("-", " ")} Collection
              </span>
              <h1 className="font-serif font-bold text-2xl md:text-3.5xl text-textDark tracking-tight leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Ratings row */}
            <div className="flex items-center gap-2 mt-3 mb-5 border-b border-gray-100 pb-4">
              <div className="flex text-amber-400 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <span className="text-xs text-textDark font-bold">4.8</span>
              <span className="text-xs text-textMuted font-normal">(12 Customer Showroom Reviews)</span>
            </div>

            {/* Price section */}
            <div className="mb-6 flex items-baseline gap-3">
              {product.salePrice !== null ? (
                <>
                  <span className="text-accent font-sans font-extrabold text-2xl md:text-3xl">
                    KES {product.salePrice.toLocaleString()}
                  </span>
                  <span className="text-gray-400 font-sans text-sm line-through">
                    KES {product.price.toLocaleString()}
                  </span>
                </>
              ) : (
                <span className="text-textDark font-sans font-extrabold text-2xl md:text-3xl">
                  KES {product.price.toLocaleString()}
                </span>
              )}
            </div>

            {/* Long copy writing paragraph description */}
            <p className="text-textMuted text-xs md:text-sm leading-relaxed mb-6 font-light">
              {product.description}
            </p>

            {/* DYNAMIC COMPILER SPECS METADATA TABLE */}
            <div className="mb-6">
              <h3 className="font-serif font-bold text-sm text-textDark mb-3 flex items-center gap-1.5 pb-1 border-b border-gray-100">
                <Ruler size={14} className="text-primary" />
                <span>Product Specifications</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-2 bg-neutral-50 p-4 rounded-2xl border border-gray-100">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex flex-col border-b border-neutral-100 md:border-b-0 pb-1.5 md:pb-0">
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">
                      {key}
                    </span>
                    <span className="text-xs text-textDark font-medium font-serif mt-0.5">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery indicator */}
            <div className="mb-6 flex items-start gap-2 text-xs md:text-sm text-textMuted leading-relaxed">
              <Truck size={17} className="text-primary shrink-0 mt-0.5" />
              <div>
                <span>Est Delivery Timeline: </span>
                <strong className="text-textDark font-semibold">{product.delivery}</strong>
                <span className="block text-[11px] text-[#5A7A99] mt-0.5">Fully assembled and handcart-staged at your site.</span>
              </div>
            </div>

            {/* ACTION ROW: Quantity select + CTA double Buttons */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              
              {/* Quantity selecting controls block */}
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase font-bold tracking-wider text-textMuted">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden h-9 bg-white">
                  <button
                    onClick={() => handleQtyChange(selectedQty - 1)}
                    className="px-3 py-1.5 hover:bg-neutral-50 text-textMuted font-bold focus:outline-none cursor-pointer"
                    id="btn-qty-minus"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold px-4 min-w-[28px] text-center font-sans">
                    {selectedQty}
                  </span>
                  <button
                    onClick={() => handleQtyChange(selectedQty + 1)}
                    className="px-3 py-1.5 hover:bg-neutral-50 text-textMuted font-bold focus:outline-none cursor-pointer"
                    id="btn-qty-plus"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Toast confirmation */}
              {showToast && (
                <div className="bg-emerald-50 text-waGreen border border-emerald-100 rounded-xl p-3 text-xs font-medium text-center">
                  ✨ Successfully added {selectedQty} item(s) of "{product.name}" to your basket list!
                </div>
              )}

              {/* Dual button panel assembly */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1.5">
                <button
                  onClick={handleAddToBasket}
                  className="bg-primary hover:bg-navy text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 group transition-colors duration-200 cursor-pointer shadow-xs focus:outline-none text-xs uppercase tracking-wider"
                  id="btn-detail-add-basket"
                >
                  <ShoppingCart size={15} />
                  <span>Add To Basket</span>
                </button>

                <button
                  onClick={handleWhatsAppCheckout}
                  className="bg-waGreen hover:bg-emerald-600 text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 group transition-colors duration-200 cursor-pointer shadow-xs focus:outline-none text-xs uppercase tracking-wider"
                  id="btn-detail-wa-checkout"
                >
                  <MessageSquare size={15} />
                  <span>Order via WhatsApp</span>
                </button>
              </div>
            </div>

            {/* TRUST STAGE ICON ROW FOOTER */}
            <div className="grid grid-cols-3 gap-2 border-t border-gray-100 mt-6 pt-5 text-center text-[10px] md:text-xs text-textMuted">
              <div className="flex flex-col items-center gap-1">
                <Truck size={16} className="text-primary shrink-0" />
                <span className="font-bold text-textDark text-[11px]">Free delivery</span>
                <span>orders KES 50k+</span>
              </div>
              <div className="flex flex-col items-center gap-1 border-x border-neutral-100">
                <RotateCcw size={16} className="text-primary shrink-0" />
                <span className="font-bold text-textDark text-[11px]">3-day returns</span>
                <span>on stock models</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck size={16} className="text-primary shrink-0" />
                <span className="font-bold text-textDark text-[11px]">Premium build</span>
                <span>local Kenya timber</span>
              </div>
            </div>

          </div>

        </div>

        {/* RELATED PRODUCTS BOTTOM CAROUSEL SECTION */}
        {relatedModels.length > 0 && (
          <div className="border-t border-gray-150 pt-12 text-left">
            <h2 className="font-serif font-bold text-xl md:text-2xl text-textDark mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedModels.map((model) => (
                <ProductCard key={model.id} product={model} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
