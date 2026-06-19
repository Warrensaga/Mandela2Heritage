import { Link } from "react-router-dom";
import { Instagram, Facebook, MessageSquare, Phone, MapPin, Clock, Calendar, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-navy text-white pt-16 pb-8 border-t border-white/5 text-left">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Main 4 Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* COLUMN 1 - BRAND DETAIL */}
          <div className="space-y-4">
            <Link 
              to="/" 
              onClick={handleScrollToTop} 
              className="flex flex-col group max-w-max py-1"
            >
              <div className="flex items-center gap-3">
                {/* Official Hand-Sofa Logo Mark SVG */}
                <svg viewBox="0 0 100 100" className="w-[30px] h-[30px] text-accent hover:scale-105 transition-transform shrink-0" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                  {/* Back of the hand sofa support curve */}
                  <path d="M 25 15 C 10 30 10 70 25 85" />
                  {/* Stacked cushions/fingers matching the official brand shape */}
                  <path d="M 25 28 H 68 A 11 11 0 0 1 79 39 A 11 11 0 0 1 68 50 H 25" />
                  <path d="M 25 48 H 78 A 11 11 0 0 1 89 59 A 11 11 0 0 1 78 70 H 25" />
                  <path d="M 25 68 H 58 A 11 11 0 0 1 69 79 A 11 11 0 0 1 58 90 H 25" />
                </svg>

                {/* Vertical Elegant Divider Line */}
                <div className="h-7 w-[1.5px] bg-white/20" />

                {/* Logo Text Block */}
                <div className="flex flex-col text-left leading-none">
                  <span className="font-sans font-black text-[12px] md:text-[13px] tracking-[0.08em] text-white uppercase">
                    MANDELA
                  </span>
                  <span className="font-sans font-bold text-[10px] md:text-[11px] tracking-[0.06em] text-[#F3F7FA] uppercase mt-0.5">
                    HERITAGE
                  </span>
                  <span className="font-sans font-semibold text-[9px] md:text-[9.5px] tracking-[0.18em] text-accent uppercase mt-0.5">
                    FURNITURES
                  </span>
                </div>
              </div>

              {/* Cursive Tagline - Rendered in Dancing Script as in the official branding logo */}
              <div className="text-left pl-[42px] -mt-0.5">
                <span className="font-script text-accent text-xs tracking-wide block">
                  high comfort transcending time
                </span>
              </div>
            </Link>
            
            <p className="text-xs md:text-sm text-white/70 italic leading-relaxed font-light max-w-xs">
              "Stylish Comfort Transcending Time. We handcraft premium custom home &amp; office furniture built to weather generations."
            </p>

            {/* Social Redirection Panels */}
            <div className="flex gap-4.5 pt-2.5">
              <a
                href="https://www.instagram.com/mandela_heritagefurniture"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 text-white hover:bg-accent p-2 rounded-xl transition-all duration-300"
                aria-label="Instagram page"
                id="footer-social-instagram"
              >
                <Instagram size={17} />
              </a>

              <a
                href="https://www.facebook.com/102559195460931"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 text-white hover:bg-accent p-2 rounded-xl transition-all duration-300"
                aria-label="Facebook page"
                id="footer-social-facebook"
              >
                <Facebook size={17} />
              </a>

              <a
                href="https://wa.me/254701333358"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 text-white hover:bg-accent p-2 rounded-xl transition-all duration-300"
                aria-label="WhatsApp profile"
                id="footer-social-whatsapp"
              >
                <MessageSquare size={17} />
              </a>
            </div>
          </div>

          {/* COLUMN 2 - SHOP LINK PAGES */}
          <div>
            <h3 className="text-white font-serif font-bold text-sm uppercase tracking-wider mb-5 pb-1 border-b border-white/10 max-w-[80px]">
              Shop
            </h3>
            <ul className="space-y-3.5 text-xs text-white/70">
              <li>
                <Link to="/category/sofas" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Living Sofas
                </Link>
              </li>
              <li>
                <Link to="/category/beds" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Artisan Beds
                </Link>
              </li>
              <li>
                <Link to="/category/dining-tables" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Dining set carve outs
                </Link>
              </li>
              <li>
                <Link to="/category/tv-stands" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Floating TV Stands
                </Link>
              </li>
              <li>
                <Link to="/category/coffee-tables" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Coffee Tables Collection
                </Link>
              </li>
              <li>
                <Link to="/category/kids-beds" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Kids Bunk Beds
                </Link>
              </li>
              <li>
                <Link to="/category/accent-chairs" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Accent Reading Chairs
                </Link>
              </li>
              <li>
                <Link to="/category/airbnb" onClick={handleScrollToTop} className="hover:text-accent transition-colors block font-semibold text-accent">
                  Airbnb Furnish Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3 - GENERAL INFO LINKS */}
          <div>
            <h3 className="text-white font-serif font-bold text-sm uppercase tracking-wider mb-5 pb-1 border-b border-white/10 max-w-[124px]">
              Information
            </h3>
            <ul className="space-y-3.5 text-xs text-white/70">
              <li>
                <Link to="/shop" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  All Products Catalogs
                </Link>
              </li>
              <li>
                <Link to="/delivery" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Home Delivery Options
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Custom Orders Pricing
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={handleScrollToTop} className="hover:text-accent transition-colors block">
                  Find Our Showroom Map
                </Link>
              </li>
              <li>
                <span className="text-neutral-500 cursor-not-allowed">Privacy Policy (Terms)</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 4 - SHOWROOM DETAILED CONTACT */}
          <div className="space-y-4">
            <h3 className="text-white font-serif font-bold text-sm uppercase tracking-wider mb-1 pb-1 border-b border-white/10 max-w-[80px]">
              Contact
            </h3>

            <div className="space-y-3.5 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin size={17} className="text-accent shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Eastern Bypass, Ruiru, Nairobi, Kenya
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-accent shrink-0" />
                <a href="tel:0701333358" className="hover:text-accent transition-colors">
                  0701 333 358
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-accent shrink-0" />
                <span className="text-white/70">
                  sales@mandelaheritage.co.ke
                </span>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-white/60 text-[11px]">
                  <Clock size={13} className="text-accent shrink-0" />
                  <span>Mon–Sat: 9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center gap-2 text-white/65 text-[11px]">
                  <Calendar size={13} className="text-accent shrink-0" />
                  <span>Sun: Open by Appointment Only</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM METADATA BAR SECTION */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p className="text-center sm:text-left">
            &copy; {currentYear} Mandela Heritage Furnitures · Ruiru Eastern Bypass Showroom. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <span>Powering Kenyan Masonry</span>
            <span>·</span>
            <span>Delivery Across Nairobi Metro Area</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
