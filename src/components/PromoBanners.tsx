import { MessageSquare, ArrowRight } from "lucide-react";

export default function PromoBanners() {
  const triggerWhatsApp = (topic: string) => {
    const msg = `Hi @Mandela Heritage Furnitures! I saw your promo banner and I'm interested in discussing details for: "${topic}". Could you please share more information regarding options, pricing, and timing?`;
    window.open(`https://wa.me/254701333358?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="promo-banners-section" className="py-12 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        
        {/* Banner 1: Airbnb Packages */}
        <div 
          onClick={() => triggerWhatsApp("Airbnb & Real Estate Furnishing Packages")}
          className="relative rounded-3xl overflow-hidden group shadow-md hover:shadow-xl cursor-pointer min-h-[300px] md:min-h-[340px] flex items-end p-6 md:p-10 transition-shadow duration-300"
          id="banner-promo-airbnb"
        >
          {/* Background Images with custom positioning */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80"
              alt="Airbnb Package setup"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {/* Navy blend gradient filter overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-[#0d2b4e]/30 transition-opacity group-hover:via-navy/75" />
          </div>

          {/* Copy Writing Block */}
          <div className="relative z-10 text-left text-white max-w-md">
            <span className="text-accent text-[10px] md:text-xs font-bold tracking-widest bg-white/10 backdrop-blur-xs py-1 px-3 rounded-full uppercase inline-block mb-3.5">
              Airbnb &amp; Real Estate
            </span>
            <h3 className="font-serif font-semibold text-2xl md:text-3xl text-white mb-2 leading-tight">
              Full Furnishing Packages
            </h3>
            <p className="text-white/80 text-xs md:text-sm mb-6 leading-relaxed">
              We specialize in custom design, carpentry, delivery and premium styling. Get ready for 5-star reviews on day one. One simple quote.
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                triggerWhatsApp("Airbnb & Real Estate Furnishing Packages");
              }}
              className="bg-accent hover:bg-white hover:text-accent font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-full inline-flex items-center gap-2 transition-all shadow-md focus:outline-none"
              id="btn-promo-airbnb-wa"
            >
              <MessageSquare size={14} />
              <span>Get a Package Quote &rarr;</span>
            </button>
          </div>
        </div>

        {/* Banner 2: Custom Orders */}
        <div 
          onClick={() => triggerWhatsApp("Bespoke Custom Furniture Orders")}
          className="relative rounded-3xl overflow-hidden group shadow-md hover:shadow-xl cursor-pointer min-h-[300px] md:min-h-[340px] flex items-end p-6 md:p-10 transition-shadow duration-300"
          id="banner-promo-custom"
        >
          {/* Background Images with custom positioning */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80"
              alt="Bespoke artisan woodworking"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {/* Primary blue blend gradient filter overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-primary/30 transition-opacity group-hover:via-primary/75" />
          </div>

          {/* Copy Writing Block */}
          <div className="relative z-10 text-left text-white max-w-md">
            <span className="text-white text-[10px] md:text-xs font-bold tracking-widest bg-white/10 backdrop-blur-xs py-1 px-3 rounded-full uppercase inline-block mb-3.5">
              Custom Commissions
            </span>
            <h3 className="font-serif font-semibold text-2xl md:text-3xl text-white mb-2 leading-tight">
              Built to Your Exact Specs
            </h3>
            <p className="text-white/80 text-xs md:text-sm mb-6 leading-relaxed">
              Have a custom Pinterest reference picture? Any dimensions, wood finishes, or structural choices. We handcraft it exclusively for your styling.
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                triggerWhatsApp("Bespoke Custom Furniture Orders");
              }}
              className="bg-navy hover:bg-white hover:text-navy font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-full inline-flex items-center gap-2 transition-all shadow-md focus:outline-none"
              id="btn-promo-custom-wa"
            >
              <MessageSquare size={14} />
              <span>Start Custom Order &rarr;</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
