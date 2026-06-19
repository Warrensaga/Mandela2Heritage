import React, { useState, useEffect } from "react";
import { X, Mail, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    // Check if user has already seen or closed the popup
    const seen = localStorage.getItem("mhf_newsletter_seen");
    if (seen !== "true") {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 8000); // Trigger after 8 seconds of interaction

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem("mhf_newsletter_seen", "true");
    setOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      // Auto-close after 3 seconds showing coupon reward
      setTimeout(() => {
        handleClose();
      }, 3500);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop Mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs"
            id="newsletter-overlay-backdrop"
          />

          {/* Centered Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-2xl relative border border-gray-100 flex flex-col md:flex-row"
              id="newsletter-popup-card"
            >
              {/* Close Button top-right */}
              <button
                onClick={handleClose}
                className="absolute top-3.5 right-3.5 z-20 bg-black/10 hover:bg-black/25 text-white md:bg-gray-100 md:hover:bg-gray-200 md:text-textDark p-1.5 rounded-full transition-all focus:outline-none cursor-pointer"
                aria-label="Dismiss newsletter promo"
                id="btn-newsletter-close"
              >
                <X size={15} />
              </button>

              {/* LEFT COLUMN: Visual Art background (Hidden on micro mobile, elegant on bigger displays) */}
              <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-auto md:relative bg-navy overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
                  alt="Aesthetic interior room"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
              </div>

              {/* RIGHT COLUMN: Content & Form */}
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center text-left">
                {!subscribed ? (
                  <>
                    <span className="text-accent text-[10px] font-bold tracking-widest uppercase mb-1">
                      EXTREME OFFERS
                    </span>
                    <h2 className="font-serif font-bold text-xl md:text-2xl text-textDark mb-2 leading-tight">
                      Get 5% Off Your First Order
                    </h2>
                    <p className="text-textMuted text-xs leading-relaxed mb-5">
                      Subscribe for exclusive deals on customized handiwork, new design drops, and home decorating guides direct to your inbox.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textMuted" size={16} />
                        <input
                          type="email"
                          placeholder="your.email@example.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:border-primary transition-colors focus:bg-white"
                          id="input-newsletter-email"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-primary hover:bg-navy text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl transition-all duration-200 focus:outline-none shadow-xs cursor-pointer"
                        id="btn-newsletter-submit"
                      >
                        Unlocks First Discount
                      </button>
                    </form>
                  </>
                ) : (
                  /* REWARDED SUCCESS STATE */
                  <div className="text-center py-6 flex flex-col items-center justify-center">
                    <div className="bg-emerald-50 text-waGreen p-2.5 rounded-full border border-emerald-100 mb-4 shrink-0 animate-bounce">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-textDark mb-1">
                      Welcome to the Family!
                    </h3>
                    <p className="text-xs text-textMuted leading-relaxed mb-4">
                      Thank you for subscribing. Use the exclusive coupon code below when checking out on WhatsApp to redeem:
                    </p>
                    <div className="bg-blueLight border-2 border-dashed border-primary/30 text-primary font-mono font-extrabold text-base py-2.5 px-6 rounded-xl select-all select-text tracking-widest uppercase">
                      MANDELA5
                    </div>
                    <span className="text-[10px] text-textMuted mt-4 block">
                      Code copied! Closing window...
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
