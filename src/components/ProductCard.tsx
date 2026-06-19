import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, ShoppingCart, Truck, Star } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Product } from "../types";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
  key?: any;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  // Auto-calculate discount percentage
  const discountPercent = product.salePrice
    ? Math.round((1 - product.salePrice / product.price) * 100)
    : 0;

  // Render correct badge background color
  const getBadgeColor = (badge: string) => {
    switch (badge.toLowerCase()) {
      case "sale":
        return "bg-saleRed";
      case "hot":
        return "bg-accent";
      case "new":
        return "bg-primary";
      case "popular":
        return "bg-navy";
      default:
        return "bg-primary";
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleWhatsAppEnquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const currentPrice = product.salePrice !== null ? product.salePrice : product.price;
    const msg = `Hi @Mandela Heritage Furnitures Nairobi! I'm interested in buying: "${product.name}" listed at KES ${currentPrice.toLocaleString()}.\n\nCould you please confirm if this is available for home extraction/delivery?`;
    window.open(`https://wa.me/254701333358?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  const activePrice = product.salePrice !== null ? product.salePrice : product.price;

  return (
    <motion.div
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden relative flex flex-col group transition-shadow duration-300 h-full"
      id={`product-card-${product.id}`}
    >
      {/* Toast alert indicator */}
      {showToast && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 bg-primary text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
          <span>Added to Cart!</span>
        </div>
      )}

      {/* Image Gallery top box */}
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] w-full overflow-hidden bg-gray-50 shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Promo badges overlays */}
        {product.badge && (
          <span 
            className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm z-10 ${getBadgeColor(product.badge)}`}
            id={`badge-promo-${product.id}`}
          >
            {product.badge}
          </span>
        )}

        {discountPercent > 0 && (
          <span 
            className="absolute top-3 right-3 bg-saleRed text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm z-10"
            id={`badge-discount-${product.id}`}
          >
            {discountPercent}% OFF
          </span>
        )}
      </Link>

      {/* Product Information Container */}
      <div className="p-4 flex flex-col flex-1 text-left">
        {/* Category path */}
        <span className="text-[10px] text-textMuted uppercase font-semibold tracking-wider">
          {product.category.replace("-", " ")}
        </span>

        {/* Product Title */}
        <Link 
          to={`/product/${product.id}`}
          className="font-serif font-bold text-textDark hover:text-primary text-sm md:text-base tracking-tight line-clamp-2 mt-1 mb-2 hover:underline min-h-[40px] leading-snug"
          id={`product-title-${product.id}`}
        >
          {product.name}
        </Link>

        {/* Subtle ratings indicator */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-amber-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={11} fill="currentColor" />
            ))}
          </div>
          <span className="text-[10px] text-textMuted font-medium">(4.8)</span>
        </div>

        {/* Price panel */}
        <div className="flex items-baseline gap-2 mb-3">
          {product.salePrice !== null ? (
            <>
              <span className="text-accent font-sans font-bold text-base md:text-lg">
                KES {product.salePrice.toLocaleString()}
              </span>
              <span className="text-gray-400 font-sans text-xs line-through">
                KES {product.price.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="text-textDark font-sans font-bold text-base md:text-lg">
              KES {product.price.toLocaleString()}
            </span>
          )}
        </div>

        {/* Delivery Timeline text */}
        <div className="flex items-center gap-1.5 text-[11px] text-textMuted mb-4 border-t border-gray-50 pt-2.5 mt-auto">
          <Truck size={13} className="text-primary shrink-0" />
          <span>Delivery: <strong className="font-medium text-textDark">{product.delivery}</strong></span>
        </div>

        {/* Action Buttons Stack */}
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={handleAddToCart}
            className="w-full bg-primary hover:bg-navy text-white text-xs py-2.5 px-3 rounded-xl font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors duration-200 focus:outline-none"
            id={`btn-add-cart-${product.id}`}
          >
            <ShoppingCart size={13} />
            <span>Add to Basket</span>
          </button>

          <button
            onClick={handleWhatsAppEnquiry}
            className="w-full bg-waGreen hover:bg-emerald-600 text-white text-xs py-2.5 px-3 rounded-xl font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors duration-200 focus:outline-none"
            id={`btn-wa-order-${product.id}`}
          >
            <MessageSquare size={13} />
            <span>Order via WhatsApp</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
