import { useEffect } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    cartItems,
    cartOpen,
    setCartOpen,
    updateQty,
    removeFromCart,
    totalPrice,
    checkoutViaWhatsApp
  } = useCart();

  // Handle body scroll locking when drawer is active
  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [cartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop Overlay Mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs cursor-pointer"
            id="cart-overlay-backdrop"
          />

          {/* Drawer Panel Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed right-0 top-0 h-screen w-full sm:w-[420px] bg-white text-textDark z-50 shadow-2xl flex flex-col justify-between"
            id="cart-drawer-panel"
          >
            {/* STICKY TOP HEADER */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="text-primary text-xl shrink-0" size={20} />
                <h2 className="font-serif font-bold text-lg text-textDark">
                  Your Cart ({cartItems.length})
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors cursor-pointer text-textMuted hover:text-textDark focus:outline-none"
                aria-label="Close cart basket"
                id="btn-cart-drawer-close"
              >
                <X size={18} />
              </button>
            </div>

            {/* MAIN ITEMS SCROLL LIST */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.length > 0 ? (
                cartItems.map((item) => {
                  const currentPrice = item.salePrice !== null ? item.salePrice : item.price;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-b-0 hover:bg-neutral-50/40 p-1 rounded-xl transition-all"
                      id={`cart-item-${item.id}`}
                    >
                      {/* Product Image */}
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-xl shrink-0 border border-gray-100"
                        referrerPolicy="no-referrer"
                      />

                      {/* Title & Controls metadata */}
                      <div className="flex-1 text-left min-w-0">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-[#5A7A99]">
                          {item.category.replace("-", " ")}
                        </span>
                        <h4 className="font-serif font-semibold text-xs md:text-sm text-textDark truncate mt-0.5" title={item.name}>
                          {item.name}
                        </h4>
                        
                        {/* Dynamic price for quantity item */}
                        <div className="text-accent text-xs font-bold font-sans mt-0.5">
                          KES {currentPrice.toLocaleString()}
                        </div>

                        {/* Adjust qty bar */}
                        <div className="flex items-center gap-3.5 mt-2">
                          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-7 bg-white">
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1)}
                              className="px-2 hover:bg-neutral-50 text-textMuted hover:text-textDark focus:outline-none cursor-pointer"
                              aria-label="Decrease quantity"
                              id={`btn-cart-decrease-${item.id}`}
                            >
                              <Minus size={11} />
                            </button>
                            <span className="text-xs font-bold px-1.5 min-w-[16px] text-center font-sans">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              className="px-2 hover:bg-neutral-50 text-textMuted hover:text-textDark focus:outline-none cursor-pointer"
                              aria-label="Increase quantity"
                              id={`btn-cart-increase-${item.id}`}
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-saleRed p-1 rounded-md transition-colors font-medium text-xs flex items-center gap-1 focus:outline-none cursor-pointer"
                            title="Remove item"
                            id={`btn-cart-remove-${item.id}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                /* EMPTY BASKET STATE */
                <div className="flex flex-col items-center justify-center h-full text-center py-12 px-4">
                  <div className="bg-blueLight/50 p-6 rounded-full text-primary border border-primary/5 mb-4 shrink-0">
                    <ShoppingBag size={48} className="stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-textDark mb-1">
                    Your cart is empty
                  </h3>
                  <p className="text-xs text-textMuted max-w-[240px] mb-6 leading-relaxed">
                    Check out our luxury collection of handcrafted Kenya solid wood furniture.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="bg-primary hover:bg-navy text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-full inline-flex items-center gap-1.5 focus:outline-none cursor-pointer shadow-md transition-all duration-200"
                    id="btn-cart-browse"
                  >
                    <span>Browse Products</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* STICKY BOTTOM CHECKOUT */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-100 p-6 bg-gray-50/80 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-textMuted font-medium">Subtotal</span>
                  <span className="font-sans font-bold text-lg md:text-xl text-textDark">
                    KES {totalPrice.toLocaleString()}
                  </span>
                </div>
                
                <p className="text-[11px] text-textMuted leading-normal mb-5 flex items-center gap-1.5 justify-center">
                  <span>✨ Delivery &amp; assembly arrangements verified on WhatsApp</span>
                </p>

                {/* WhatsApp Action Button */}
                <button
                  onClick={checkoutViaWhatsApp}
                  className="w-full bg-waGreen hover:bg-emerald-600 text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 group transition-colors duration-200 cursor-pointer shadow-md focus:outline-none text-sm uppercase tracking-wide"
                  id="btn-cart-checkout-wa"
                >
                  <span>Checkout Via WhatsApp</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full text-center text-xs font-bold text-textMuted hover:text-textDark mt-4 transition-colors focus:outline-none cursor-pointer tracking-wider uppercase block"
                  id="btn-cart-continue-shop"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
