import { useState, useEffect } from "react";
import { X, Truck, Wrench, MapPin } from "lucide-react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const isDismissed = sessionStorage.getItem("mhf_announcement_dismissed");
    if (isDismissed === "true") {
      setVisible(false);
    }
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem("mhf_announcement_dismissed", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div id="announcement-bar" className="bg-navy text-white text-xs py-2 px-4 relative z-[60] overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Marquee effect wrapper */}
        <div className="flex-1 overflow-hidden relative flex items-center h-4 md:h-auto">
          <div className="flex gap-12 whitespace-nowrap animate-marquee">
            {/* Set of messages */}
            <span className="flex items-center gap-1.5 text-[11px] md:text-xs">
              <Truck size={14} className="text-accent shrink-0" />
              <span>Free delivery on orders over <strong>KES 50,000</strong></span>
            </span>
            <span className="flex items-center gap-1.5 text-[11px] md:text-xs">
              <Wrench size={14} className="text-accent shrink-0" />
              <span>Custom furniture built to your exact specs — <strong>WhatsApp us</strong></span>
            </span>
            <span className="flex items-center gap-1.5 text-[11px] md:text-xs">
              <MapPin size={14} className="text-accent shrink-0" />
              <span>Eastern Bypass, Nairobi · Open <strong>Mon–Sat 9am–6pm</strong></span>
            </span>
            
            {/* Duplicated for smooth loop */}
            <span className="flex items-center gap-1.5 text-[11px] md:text-xs">
              <Truck size={14} className="text-accent shrink-0" />
              <span>Free delivery on orders over <strong>KES 50,000</strong></span>
            </span>
            <span className="flex items-center gap-1.5 text-[11px] md:text-xs">
              <Wrench size={14} className="text-accent shrink-0" />
              <span>Custom furniture built to your exact specs — <strong>WhatsApp us</strong></span>
            </span>
            <span className="flex items-center gap-1.5 text-[11px] md:text-xs">
              <MapPin size={14} className="text-accent shrink-0" />
              <span>Eastern Bypass, Nairobi · Open <strong>Mon–Sat 9am–6pm</strong></span>
            </span>
          </div>
        </div>
        
        <button 
          onClick={handleDismiss}
          className="text-white/80 hover:text-white transition-colors duration-200 ml-4 pl-2 focus:outline-none"
          aria-label="Dismiss announcements"
          id="btn-dismiss-announcement"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
