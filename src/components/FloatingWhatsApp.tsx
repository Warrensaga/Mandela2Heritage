import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltips briefly after 3 seconds of load to catch user's eye
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    const closeTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);

    return () => {
      clearTimeout(timer);
      clearTimeout(closeTimer);
    };
  }, []);

  const handleClick = () => {
    window.open(
      "https://wa.me/254701333358?text=Hi%20Mandela%20Heritage%20Furnitures,%20I'd%20like%20to%20enquire%20about%20customizing/ordering%20furniture.",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
      id="floating-whatsapp-container"
    >
      {/* Informative Popover Help Alert Tooltip on Left */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            className="bg-white text-textDark text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl border border-gray-100 hidden sm:flex items-center gap-2 max-w-max whitespace-nowrap"
            id="whatsapp-tooltip"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-waGreen inline-block animate-ping" />
            <span>Chat live with our Nairobi showroom team</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Pulse Floating Green Circle Bubble Button */}
      <div className="relative">
        {/* Animated breathing ripple backdrop ring waves */}
        <span className="absolute inset-0 rounded-full bg-waGreen/30 animate-ping opacity-75 scale-110 z-0" />
        
        <button
          onClick={handleClick}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="relative z-10 w-14 h-14 bg-waGreen hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-108 focus:outline-none cursor-pointer"
          aria-label="Contact our customer care on WhatsApp"
          id="btn-floating-whatsapp"
        >
          {/* Lucide icon resembles WhatsApp beautifully */}
          <MessageCircle size={26} className="fill-white stroke-waGreen stroke-[1]" />
        </button>
      </div>
    </div>
  );
}
