import { useEffect } from "react";
import { Truck, CheckCircle, Clock, MapPin, Hammer, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

interface TimelineItem {
  category: string;
  timeline: string;
  type: string;
}

const timelines: TimelineItem[] = [
  { category: "Sofas & Living Rooms Sets", timeline: "3–5 Business Days", type: "Home Delivery & Placement" },
  { category: "Solid Timber Beds & Frames", timeline: "5–7 Business Days", type: "Assembly Included" },
  { category: "Mahogany Dining Tables", timeline: "5–7 Business Days", type: "Assembly Included" },
  { category: "TV Stands & Lowside Tables", timeline: "3–5 Business Days", type: "Wall mounting brackets optioned" },
  { category: "Kids Bunk Beds & Safety Frames", timeline: "5–7 Business Days", type: "Full Assembly Guard Checked" },
  { category: "Airbnb Full Furnishing Packages", timeline: "7–10 Business Days", type: "Complementary Setup Staging" }
];

export default function DeliveryInfo() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as any });
  }, []);

  return (
    <div id="delivery-info-page" className="min-h-screen bg-[#fafbfc] pt-[110px] pb-16 px-4 md:px-6 text-left">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER BLOCK */}
        <div className="text-center mb-12">
          <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
            LOGISTICS STANDARDS
          </span>
          <h1 className="font-serif font-semibold text-3xl md:text-4xl text-textDark">
            Delivery &amp; Assembly Information
          </h1>
          <p className="text-xs md:text-sm text-textMuted mt-2 max-w-xl mx-auto leading-relaxed">
            How we safely transition customized artisan furniture from our Ruiru bypass showroom workshops straight to your living space.
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* 3 STEPS CARDS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
            <div className="bg-blueLight/50 text-primary p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4 border border-primary/5">
              <MessageSquare size={22} />
            </div>
            <h3 className="font-serif font-bold text-sm text-textDark mb-1">
              1. Shop &amp; Request
            </h3>
            <p className="text-xs text-textMuted leading-relaxed">
              Browse products, add desired items to your basket, and check out directly via WhatsApp to initiate a customized service call.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
            <div className="bg-blueLight/50 text-accent p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4 border border-accent/5">
              <Truck size={22} />
            </div>
            <h3 className="font-serif font-bold text-sm text-textDark mb-1">
              2. Confirm Details
            </h3>
            <p className="text-xs text-textMuted leading-relaxed">
              Our showroom reps will call you to confirm exact dimensions, fabric colors, delivery timing, and map orientations.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
            <div className="bg-blueLight/50 text-emerald-600 p-3 rounded-xl w-12 h-12 flex items-center justify-center mb-4 border border-emerald-50 text-center">
              <Hammer size={22} />
            </div>
            <h3 className="font-serif font-bold text-sm text-textDark mb-1">
              3. Deliver &amp; Assemble
            </h3>
            <p className="text-xs text-textMuted leading-relaxed">
              Our expert carpenters arrive to securely stage, assemble, and verify structural performance in your home with white-glove treatment.
            </p>
          </div>
        </div>

        {/* METRICS DETAIL ACCORDION CARDS */}
        <div className="space-y-6 mb-12">
          
          {/* FREE DELIVERY */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-xs flex flex-col md:flex-row gap-5">
            <div className="bg-primary/5 text-primary p-3 rounded-2xl w-12 h-12 flex items-center justify-center border border-primary/10 shrink-0">
              <CheckCircle size={24} />
            </div>
            <div>
              <h2 className="font-serif font-bold text-base md:text-lg text-textDark mb-1.5">
                Free Delivery Over KES 50,000+
              </h2>
              <p className="text-xs md:text-sm text-textMuted leading-relaxed">
                We provide complete complementary delivery across Nairobi and environs (Ruiru, Kasarani, Kiambu, Syokimau, Karen, Westlands, etc.) for orders summing above KES 50,000. Under this threshold, a minor, competitive transport fee calculated on showroom-to-home distance will be added.
              </p>
            </div>
          </div>

          {/* ASSEMBLY TERMS */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-xs flex flex-col md:flex-row gap-5">
            <div className="bg-accent/5 text-accent p-3 rounded-2xl w-12 h-12 flex items-center justify-center border border-accent/10 shrink-0">
              <Hammer size={24} />
            </div>
            <div>
              <h2 className="font-serif font-bold text-base md:text-lg text-textDark mb-1.5">
                Complimentary In-Home Assembly
              </h2>
              <p className="text-xs md:text-sm text-textMuted leading-relaxed">
                Handcrafting heavy timber beds, large executive dining setups, and modular bunk beds means structural assembly must be handled with precision. We never leave flatpacks on your doorstep! Our professional technicians unpack, align joint bolts, anchor drawers, and carry out wood inspections at no extra fee.
              </p>
            </div>
          </div>

          {/* COVERED AREAS */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-xs flex flex-col md:flex-row gap-5">
            <div className="bg-emerald-50 text-waGreen p-3 rounded-2xl w-12 h-12 flex items-center justify-center border border-emerald-100 shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h2 className="font-serif font-bold text-base md:text-lg text-textDark mb-1.5">
                Shipment Areas &amp; National Dispatches
              </h2>
              <p className="text-xs md:text-sm text-textMuted leading-relaxed">
                While we operate primarily around Ruiru Eastern Bypass we regularly ship and deliver custom commissions outside Nairobi (Mombasa, Kisumu, Nakuru, Eldoret, Nanyuki, Naivasha) via verified long-haul partner safe-vans. Get in touch on WhatsApp to discuss country-wide freighting!
              </p>
            </div>
          </div>

        </div>

        {/* TIMELINES SCHEDULE DETAILS TABLE */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden mb-12">
          <div className="bg-navy text-white px-6 py-4 flex items-center gap-2">
            <Clock size={18} className="text-accent" />
            <span className="font-serif font-bold text-sm md:text-base">Catalog Delivery Timelines</span>
          </div>
          <div className="divide-y divide-gray-100">
            {timelines.map((item, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 hover:bg-neutral-50/40 transition-colors">
                <div className="text-left py-1.5 sm:py-0">
                  <div className="font-serif font-bold text-xs md:text-sm text-textDark">
                    {item.category}
                  </div>
                  <div className="text-[10px] text-textMuted font-medium tracking-tight mt-0.5">
                    {item.type}
                  </div>
                </div>
                <div className="text-left sm:text-right font-bold text-xs md:text-sm text-primary py-0.5 sm:py-0 font-mono">
                  {item.timeline}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CALL TO ACTION ACCENT BOARD */}
        <div className="bg-blueLight/50 rounded-3xl p-8 border border-primary/10 text-center flex flex-col items-center">
          <h2 className="font-serif font-bold text-lg md:text-xl text-textDark mb-2">Have a Custom Project or Bespoke Sketches?</h2>
          <p className="text-xs text-textMuted max-w-md mb-6 leading-relaxed">
            Need custom colors, special sizing, drawers orientations or wood stains? Discuss directly with our technicians.
          </p>
          <a
            href="https://wa.me/254701333358?text=Hi%20Mandela%20Heritage,%20I'd%20like%20to%20consult%20regarding%20custom%20shipping/assembly%25"
            target="_blank"
            rel="noreferrer"
            className="bg-primary hover:bg-navy text-white text-xs font-bold uppercase tracking-wider py-3.5 px-8 rounded-full shadow-md focus:outline-none flex items-center justify-center gap-2 max-w-max transition-all"
            id="btn-delivery-cta-wa"
          >
            <MessageSquare size={14} />
            <span>Consult Showroom on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
}
