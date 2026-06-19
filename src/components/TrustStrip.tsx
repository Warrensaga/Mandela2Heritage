import React from "react";
import { Truck, RotateCcw, Ruler, MessageSquare, ShieldCheck } from "lucide-react";

interface TrustItem {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  desc: string;
}

const trustItems: TrustItem[] = [
  {
    icon: Truck,
    title: "Free Delivery",
    desc: "On Nairobi bookings over 50K",
  },
  {
    icon: RotateCcw,
    title: "3-Day Returns",
    desc: "Excludes bespoke cuts",
  },
  {
    icon: Ruler,
    title: "Custom Orders",
    desc: "To your precise sketches",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Advice",
    desc: "Rapid replies within 1 hr",
  },
  {
    icon: ShieldCheck,
    title: "Timber Warranty",
    desc: "Solid wood & prime fabrics",
  }
];

export default function TrustStrip() {
  return (
    <div 
      id="trust-strip" 
      className="bg-blueLight border-y border-primary/20 py-5 w-full overflow-x-auto scrollbar-none"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex min-w-max md:min-w-0 md:grid md:grid-cols-5 md:divide-x md:divide-primary/10 gap-8 justify-between">
        {trustItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div 
              key={idx} 
              className="flex items-center gap-3.5 px-4 first:pl-0 last:pr-0 divide-x-0"
              id={`trust-item-${idx}`}
            >
              <div className="bg-white p-2.5 rounded-xl shadow-xs text-primary shrink-0 border border-primary/5">
                <Icon size={22} className="text-primary" />
              </div>
              <div className="text-left flex flex-col leading-tight">
                <span className="font-serif font-bold text-xs md:text-sm text-textDark">
                  {item.title}
                </span>
                <span className="text-[10px] md:text-xs text-textMuted tracking-tight whitespace-nowrap mt-0.5">
                  {item.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
