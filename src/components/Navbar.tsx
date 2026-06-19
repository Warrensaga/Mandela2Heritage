import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { Product } from "../types";

export default function Navbar() {
  const { totalItems, setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopHover, setShopHover] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close search/menu on page change
  useEffect(() => {
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setSearchQuery("");
  }, [location]);

  // Client-side search filtering
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const query = searchQuery.toLowerCase();
      const filtered = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Handle search submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const handleSearchResultClick = (productId: number) => {
    navigate(`/product/${productId}`);
    setSearchOpen(false);
  };

  // Determine if our navbar should have dark solid style automatically
  // Simple pages without high hero images look better with a solid navbar always
  const needsSolidBg = scrolled || location.pathname !== "/";

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          needsSolidBg
            ? "bg-navy shadow-md py-3 text-white"
            : "bg-black/20 backdrop-blur-xs py-4 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo - Styled precisely to match the official logo icon, text & colors */}
          <Link id="logo" to="/" className="flex flex-col group py-1">
            <div className="flex items-center gap-3">
              {/* Official Hand-Sofa Logo Mark SVG */}
              <svg viewBox="0 0 100 100" className="w-[34px] h-[34px] md:w-[38px] md:h-[38px] text-accent hover:scale-105 transition-transform shrink-0" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                {/* Back of the hand sofa support curve */}
                <path d="M 25 15 C 10 30 10 70 25 85" />
                {/* Stacked cushions/fingers matching the official brand shape */}
                <path d="M 25 28 H 68 A 11 11 0 0 1 79 39 A 11 11 0 0 1 68 50 H 25" />
                <path d="M 25 48 H 78 A 11 11 0 0 1 89 59 A 11 11 0 0 1 78 70 H 25" />
                <path d="M 25 68 H 58 A 11 11 0 0 1 69 79 A 11 11 0 0 1 58 90 H 25" />
              </svg>

              {/* Vertical Elegant Divider Line */}
              <div className="h-9 w-[1.5px] bg-white/20" />

              {/* Logo Text Block */}
              <div className="flex flex-col text-left leading-none">
                <span className="font-sans font-black text-[13px] md:text-[15px] tracking-[0.08em] text-white uppercase">
                  MANDELA
                </span>
                <span className="font-sans font-bold text-[11px] md:text-[12.5px] tracking-[0.06em] text-[#F3F7FA] uppercase mt-0.5">
                  HERITAGE
                </span>
                <span className="font-sans font-semibold text-[9.5px] md:text-[11px] tracking-[0.18em] text-accent uppercase mt-0.5">
                  FURNITURES
                </span>
              </div>
            </div>

            {/* Cursive Tagline - Rendered in Dancing Script as in the official branding logo */}
            <div className="text-left select-text pl-[46px] md:pl-[52px] -mt-0.5">
              <span className="font-script text-accent text-xs md:text-sm tracking-wide block">
                high comfort transcending time
              </span>
            </div>
          </Link>

          {/* Nav Links - Desktop */}
          <div className="hidden lg:flex items-center gap-8 font-medium">
            <Link
              to="/"
              className={`hover:text-accent transition-colors py-2 text-sm uppercase tracking-wide ${
                location.pathname === "/" ? "text-accent" : "text-white"
              }`}
            >
              Home
            </Link>

            {/* Shop with Dropdown Hover container */}
            <div
              className="relative py-2"
              onMouseEnter={() => setShopHover(true)}
              onMouseLeave={() => setShopHover(false)}
            >
              <Link
                to="/shop"
                className={`hover:text-accent flex items-center gap-1 transition-colors text-sm uppercase tracking-wide ${
                  location.pathname.startsWith("/shop") || location.pathname.startsWith("/category")
                    ? "text-accent"
                    : "text-white"
                }`}
              >
                Shop <ChevronDown size={14} className={`transition-transform duration-200 ${shopHover ? "rotate-180" : ""}`} />
              </Link>

              {/* Mega Dropdown */}
              <AnimatePresence>
                {shopHover && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-1 bg-white text-textDark rounded-2xl shadow-xl w-[480px] p-6 border border-gray-100"
                  >
                    <div className="text-xs uppercase font-bold tracking-widest text-primary mb-4 pb-1 border-b border-gray-100">
                      Explore Categories
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/category/${cat.slug}`}
                          onClick={() => setShopHover(false)}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-blueLight group transition-all duration-200"
                        >
                          <img
                            src={cat.image}
                            alt={cat.label}
                            className="w-10 h-10 object-cover rounded-lg shrink-0 border border-gray-100"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="font-serif font-medium text-sm text-textDark group-hover:text-primary transition-colors">
                              {cat.label}
                            </div>
                            <div className="text-[10px] text-textMuted">
                              Premium range
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-5 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                      <span className="text-textMuted font-normal">Need custom sizing?</span>
                      <a href="https://wa.me/254701333358" target="_blank" rel="noreferrer" className="text-accent underline font-semibold hover:text-primary">
                        Discuss with raw sketches
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/delivery"
              className={`hover:text-accent transition-colors py-2 text-sm uppercase tracking-wide ${
                location.pathname === "/delivery" ? "text-accent" : "text-white"
              }`}
            >
              Delivery Info
            </Link>

            <Link
              to="/contact"
              className={`hover:text-accent transition-colors py-2 text-sm uppercase tracking-wide ${
                location.pathname === "/contact" ? "text-accent" : "text-white"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Action Icons Panel */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Search toggler */}
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                setTimeout(() => searchInputRef.current?.focus(), 100);
              }}
              className="hover:text-accent p-1.5 rounded-full transition-colors focus:outline-none"
              aria-label="Toggle Search"
              id="btn-search-toggle"
            >
              <Search size={20} />
            </button>

            {/* Profile UI indicator (non-functional) */}
            <button
              className="hover:text-accent p-1.5 rounded-full transition-colors cursor-not-allowed hidden sm:block focus:outline-none"
              title="Customer Login (Coming soon)"
              id="btn-profile-dummy"
            >
              <User size={20} />
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => setCartOpen(true)}
              className="hover:text-accent p-1.5 rounded-full relative transition-colors focus:outline-none"
              aria-label="Open Cart Drawer"
              id="btn-navbar-cart"
            >
              <ShoppingBag size={21} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-saleRed text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-navy">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Hamburger (Mobile menu toggle) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden hover:text-accent p-1.5 rounded-full transition-colors focus:outline-none"
              aria-label="Toggle Mobile Menu"
              id="btn-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Slide-Down Search Bar Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 w-full z-40 bg-white shadow-xl pt-[76px] pb-5 text-textDark border-b border-gray-100"
          >
            <div className="max-w-4xl mx-auto px-4">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search size={22} className="absolute left-4 text-textMuted" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Describe your desired furniture (e.g., Mahogany, Royal Sofa)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-16 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-base focus:outline-none focus:border-primary transition-colors focus:bg-white"
                  id="input-navbar-search"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-14 text-textMuted hover:text-textDark p-2"
                  >
                    <X size={18} />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-3 bg-primary text-white text-xs px-4 py-2 rounded-xl hover:bg-opacity-90 transition-opacity font-medium"
                >
                  Go
                </button>
              </form>

              {/* Dynamic Instant Results Grid */}
              {searchResults.length > 0 && (
                <div className="mt-4 bg-white border border-gray-100 rounded-2xl overflow-hidden max-h-[320px] overflow-y-auto shadow-md">
                  <div className="text-[10px] text-textMuted uppercase font-bold tracking-widest px-4 py-2 bg-gray-50 border-b border-gray-100">
                    Instant Matches ({searchResults.length})
                  </div>
                  <div className="divide-y divide-gray-50">
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSearchResultClick(product.id)}
                        className="flex items-center gap-4 p-3 hover:bg-blueLight/50 cursor-pointer transition-colors"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-semibold text-sm text-textDark truncate">
                            {product.name}
                          </h4>
                          <p className="text-xs text-textMuted truncate">
                            {product.description}
                          </p>
                        </div>
                        <div className="text-right font-semibold text-xs text-accent">
                          KES {Number(product.salePrice || product.price).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {searchQuery.trim().length > 1 && searchResults.length === 0 && (
                <div className="mt-3 px-4 py-3 bg-gray-50 rounded-xl text-center text-sm text-textMuted">
                  No instant matches. Press Enter or click "Go" to search across our full inventory list.
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation Screen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy z-40 lg:hidden flex flex-col pt-24 pb-8 px-6 text-white overflow-y-auto"
          >
            {/* Primary Nav List */}
            <div className="flex flex-col gap-6 text-left border-b border-white/10 pb-8">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-2xl hover:text-accent transition-colors"
              >
                Home
              </Link>
              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-2xl hover:text-accent transition-colors"
              >
                All Products
              </Link>
              <Link
                to="/delivery"
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-2xl hover:text-accent transition-colors"
              >
                Delivery Information
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-2xl hover:text-accent transition-colors"
              >
                Contact Us
              </Link>
            </div>

            {/* Compact Category Grid inside Mobile Drawer */}
            <div className="mt-8">
              <h3 className="text-accent text-[11px] font-bold uppercase tracking-widest mb-4">
                Shop By Category
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
                  >
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-8 h-8 object-cover rounded-md"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-xs font-medium truncate">
                      {cat.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact details footer of mobile screen */}
            <div className="mt-auto pt-8 flex flex-col gap-2.5 text-xs text-white/70 text-center">
              <p>📍 Showroom: Eastern Bypass, Ruiru, Nairobi</p>
              <a href="tel:0701333358" className="hover:text-accent">
                📞 Call: 0701 333358
              </a>
              <div className="flex gap-4 justify-center mt-3">
                <a
                  href="https://wa.me/254701333358"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-waGreen text-white px-4 py-2 rounded-full font-medium flex items-center gap-1.5 text-xs"
                >
                  Chat with Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
