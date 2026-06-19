import { Product } from "../types";

export const products: Product[] = [
  // SOFAS
  {
    id: 1,
    name: "Royal L-Shape Sofa – 5 Seater",
    category: "sofas",
    price: 55000,
    salePrice: 45000,
    badge: "New",
    description: "Plush 5-seater L-shape with premium spring cushions. Tailored with a solid hardwood internal structure and hard-wearing premium microfiber fabric. Available in grey, cream, and brown. Free lumbar pillows included.",
    specs: { Seating: "5 Seater", Fabric: "Premium Microfibre", Cushions: "Spring Foam", Colors: "Grey, Cream, Brown", Frame: "Hardwood" },
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aaa4b5e4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: true,
    isBestSeller: false,
    isOnSale: true,
    delivery: "3–5 business days"
  },
  {
    id: 2,
    name: "U-Shape Sofa – 7 Seater",
    category: "sofas",
    price: 95000,
    salePrice: 78000,
    badge: "Hot",
    description: "Large family U-shaped sofa with premium bubble fabric and 4 lumbar pillows. Exceptionally deep seat for maximum comfort and relaxation during family movie nights.",
    specs: { Seating: "7 Seater", Fabric: "Bubble Fabric", Cushions: "Spring Foam", Colors: "Grey, Beige", Dimensions: "11ft x 8ft x 7ft" },
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: false,
    isBestSeller: true,
    isOnSale: true,
    delivery: "3–5 business days"
  },
  {
    id: 3,
    name: "3-Seater Classic Sofa",
    category: "sofas",
    price: 28000,
    salePrice: null,
    badge: null,
    description: "Solid wood frame 3-seater with elegant velvet upholstery. Its timeless layout and hand-finished button-tufted detail fits perfectly in both modern apartments and traditional living spaces.",
    specs: { Seating: "3 Seater", Fabric: "Velvet", Cushions: "High Density Foam", Colors: "Emerald, Burgundy, Mustard", Support: "Pocket Spring" },
    images: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aaa4b5e4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
    ],
    featured: false,
    isNew: true,
    isBestSeller: false,
    isOnSale: false,
    delivery: "3–5 business days"
  },
  // BEDS
  {
    id: 4,
    name: "Heritage King Bed – 6×6",
    category: "beds",
    price: 45000,
    salePrice: 38000,
    badge: "Sale",
    description: "Solid mahogany king bed with a deeply tufted upholstered headboard and heavy-duty hydraulic underbed storage. Built to last a lifetime with certified local Kenyan mahogany.",
    specs: { Size: "6×6 ft", Material: "Solid Mahogany", Headboard: "Tufted Upholstered", Storage: "Hydraulic Lift Base", Slats: "Solid Timber" },
    images: [
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505692952047-1a78307ca8f2?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: false,
    isBestSeller: true,
    isOnSale: true,
    delivery: "5–7 business days"
  },
  {
    id: 5,
    name: "Queen Bed with Mirror – 5×6",
    category: "beds",
    price: 35000,
    salePrice: 30000,
    badge: "Sale",
    description: "Elegant queen bed featuring a meticulously crafted classic mirror-accented headboard. Built using premium water-resistant engineered wood with safety-tempered glass detailing.",
    specs: { Size: "5×6 ft", Material: "Engineered Wood", Headboard: "Mirror Design", Storage: "Optional Drawer System", Support: "Sturdy MDF Boards" },
    images: [
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505692952047-1a78307ca8f2?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: false,
    isBestSeller: false,
    isOnSale: true,
    delivery: "5–7 business days"
  },
  // DINING TABLES
  {
    id: 6,
    name: "6-Seater Dining Set",
    category: "dining-tables",
    price: 62000,
    salePrice: 52000,
    badge: "Hot",
    description: "Solid mahogany dining table with 6 comfortably cushioned high-back chairs. Smooth protective surface coating prevents heat rings and food stains. Custom sizes can be requested.",
    specs: { Seats: "6 People", Material: "Solid Mahogany", Chairs: "Cushioned", Size: "180cm × 90cm", Style: "Classic Kenya Carver" },
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: false,
    isBestSeller: true,
    isOnSale: true,
    delivery: "5–7 business days"
  },
  {
    id: 7,
    name: "4-Seater Glass Dining Set",
    category: "dining-tables",
    price: 38000,
    salePrice: null,
    badge: "New",
    description: "Modern dining set featuring a 10mm tempered glass tabletop supported by industrial-grade metal legs. Accompanied by 4 ergonomic, easily washable leather-wrapped chairs.",
    specs: { Seats: "4 People", Material: "Tempered Glass + Steel", Chairs: "Leather Polyurethane", Size: "120cm × 80cm", "Glass Thickness": "10mm" },
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80"
    ],
    featured: false,
    isNew: true,
    isBestSeller: false,
    isOnSale: false,
    delivery: "5–7 business days"
  },
  // TV STANDS
  {
    id: 8,
    name: "Floating TV Stand – 6ft",
    category: "tv-stands",
    price: 22000,
    salePrice: 18000,
    badge: "Sale",
    description: "Sleek floating TV stand with slow-closing hydraulic runners, dedicated cable management channels, and open display shelving. Accommodates flat screens up to 75 inches.",
    specs: { Width: "6 ft", Style: "Floating Wall Mount", Runners: "Hydraulic Soft-close", "TV Size Supported": "Up to 75 inch", Storage: "2 Drawers + 1 Shelf" },
    images: [
      "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: false,
    isBestSeller: true,
    isOnSale: true,
    delivery: "3–5 business days"
  },
  // COFFEE TABLES
  {
    id: 9,
    name: "Oval Coffee Table",
    category: "coffee-tables",
    price: 15000,
    salePrice: 12000,
    badge: "Sale",
    description: "Sleek, toddler-safe oval coffee table in gorgeous dark walnut finish. Designed with a sturdy low shelf for books, magazines, and storage bins.",
    specs: { Shape: "Oval", Material: "Engineered Wood", Finish: "Dark Walnut Shellac", Size: "120cm × 70cm", Legs: "Angled Mid-Century Solid Timber" },
    images: [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80"
    ],
    featured: false,
    isNew: false,
    isBestSeller: false,
    isOnSale: true,
    delivery: "3–5 business days"
  },
  // KIDS BEDS
  {
    id: 10,
    name: "Kids Safety Bunk Bed",
    category: "kids-beds",
    price: 32000,
    salePrice: 28000,
    badge: "Hot",
    description: "Reliable and fun kids bunk bed crafted from heavy-duty solid pine. Integrates high safety rails on the top bunk, deep non-slip ladder steps, and can be split into two separate beds.",
    specs: { Style: "Bunk Bed", Material: "Solid Pine", Safety: "Guard Rails + Bolt Assembly", Colors: "Natural Wood, Snowy White, Midnight Blue", "Underbed clearance": "30cm" },
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: false,
    isBestSeller: true,
    isOnSale: true,
    delivery: "5–7 business days"
  },
  // ACCENT CHAIRS
  {
    id: 11,
    name: "Velvet Barrel Accent Chair",
    category: "accent-chairs",
    price: 18000,
    salePrice: 14000,
    badge: "Sale",
    description: "An elegant classic statement piece for your study or reading nook. Covered in deep plush velvet with gold-tipped solid hardwood legs.",
    specs: { Style: "Barrel Chair", Fabric: "Royal Velvet", Legs: "Hardwood with Brass Caps", Colors: "Emerald, Mustard, Burgundy", WeightLimit: "120kg" },
    images: [
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80"
    ],
    featured: false,
    isNew: true,
    isBestSeller: false,
    isOnSale: true,
    delivery: "3–5 business days"
  },
  // AIRBNB PACKAGES
  {
    id: 12,
    name: "1-Bedroom Airbnb Starter Package",
    category: "airbnb",
    price: 150000,
    salePrice: 120000,
    badge: "Popular",
    description: "A complete, stylishly curated set designed to earn you 5-star ratings instantly. Includes: a comfy 3-seater sofa, a full 5x6 Queen bed with Orthopedic mattress, a compact TV stand, a matching coffee table, plus 2 luxury lamps and 2 accent cushions. Fully delivered, assembled, and style-staged by our team.",
    specs: { Rooms: "1 Bedroom Complete Set", Includes: "Sofa, Bed + Mattress, TV Stand, Coffee Table, Accents", Setup: "Complementary Staging & Assembly", Delivery: "Free within Nairobi", LeadTime: "7–10 days" },
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80"
    ],
    featured: true,
    isNew: false,
    isBestSeller: false,
    isOnSale: true,
    delivery: "7–10 business days"
  }
];
