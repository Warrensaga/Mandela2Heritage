import React, { useState } from "react";
import { Hammer, Ruler, Leaf, Compass, Calendar, Droplets, MapPin, Sparkles, Sliders, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface WoodSpecies {
  name: string;
  scientificName: string;
  source: string;
  density: string;
  durability: string;
  lifetime: string;
  description: string;
  colorHex: string;
  bestFor: string;
}

const woodSpecies: WoodSpecies[] = [
  {
    name: "Genuine Red Mahogany",
    scientificName: "Khaya anthotheca",
    source: "Mount Kenya & Kakamega forests",
    density: "830 kg/m³ (Heavy Hardwood)",
    durability: "Termite proof, deep grain seal",
    lifetime: "75+ Years",
    description: "Deep красно-brown hue that deepens with rub and age. Unrivaled structural strength for heavy dining tables, secure bed frameworks, and ornate sofa frames.",
    colorHex: "#5c2a18",
    bestFor: "Dining tables, majestic king beds, executive study desks"
  },
  {
    name: "Afrormosia (African Teak)",
    scientificName: "Pericopsis elata",
    source: "Equatorial sustainably managed tracts",
    density: "710 kg/m³ (High Density)",
    durability: "Water resistant, high oil retention",
    lifetime: "60+ Years",
    description: "Golden sand-yellow to dark amber tint. Exceptional stability with minimal shrinkage over seasonal weather shifts in high-altitude Nairobi.",
    colorHex: "#a06a30",
    bestFor: "Outdoor lounge furniture, vanity stands, premium cabinetry"
  },
  {
    name: "East African Camphor",
    scientificName: "Ocotea usambarensis",
    source: "Aberdare Highlands timber valleys",
    density: "650 kg/m³ (Medium-Heavy)",
    durability: "Aromatic insect-repelling resins",
    lifetime: "50+ Years",
    description: "Pale olive-yellow with sweeping ribbon grain patterns. Features the famous premium camphoric scent that keeps bedrooms fresh and pristine forever.",
    colorHex: "#8f6b40",
    bestFor: "Wardrobes, tufted headboards, bedside cabinets"
  },
  {
    name: "Solid Treated Pine",
    scientificName: "Pinus sylvestris",
    source: "Timboroa highland plantations",
    density: "510 kg/m³ (Treated Softwood)",
    durability: "Pressure kiln treated against dampness",
    lifetime: "30+ Years",
    description: "Light cream straw base color with beautiful pronounced circular knots. Offers structural flexibility and light modern aesthetics for kids playzones.",
    colorHex: "#e3c698",
    bestFor: "Bunk beds, modern minimalist TV stands, shoe cabinets"
  }
];

interface FoamDensity {
  grade: string;
  description: string;
  lifespan: string;
  firmness: string;
}

const foamGrades: FoamDensity[] = [
  {
    grade: "HDX-40 Heavy Orthopedic",
    description: "Maximum core back support. Retains 98.7% thickness under high pressure cycles. Recommended for back pain recovery.",
    lifespan: "15-20 Years",
    firmness: "Extra Firm (8.5/10)"
  },
  {
    grade: "Super-Lux Camphor Wrap",
    description: "Medium-firm plush layering. Wrapped in high-density resilient polyester batting for that classic visual sink-in crown.",
    lifespan: "10-15 Years",
    firmness: "Medium Plush (6.5/10)"
  },
  {
    grade: "Ultra-Soft Cloud Cozy",
    description: "Super light luxury topper for deep lounge cozy chairs. Soft feathered padding combined with heavy resilient base cores.",
    lifespan: "8-10 Years",
    firmness: "Feather Soft (4/10)"
  }
];

export default function ArtisanWorkshop() {
  const [selectedWood, setSelectedWood] = useState<WoodSpecies>(woodSpecies[0]);
  const [selectedFoam, setSelectedFoam] = useState<FoamDensity>(foamGrades[1]);
  const [showBlueprintDetail, setShowBlueprintDetail] = useState(true);

  return (
    <section 
      id="artisan-workshop-simulation" 
      className="py-16 md:py-20 px-4 md:px-6 bg-navy text-white relative overflow-hidden text-left"
    >
      {/* Decorative Blueprint Grid Background in Navy canvas */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none" 
        style={{
          backgroundImage: "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(to right, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />
      
      {/* Gold Amber Corner highlights and layout brackets */}
      <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-accent/25 m-4 pointer-events-none hidden md:block" />
      <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-accent/25 m-4 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* SECTION HEADER BLOCK */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center gap-2 text-accent text-[11px] font-bold tracking-[0.25em] uppercase mb-3 bg-white/5 py-1 px-3 rounded-full border border-white/10">
              <Compass size={12} className="text-accent animate-spin-slow" />
              <span>THE DESIGN STUDIO'S AUDACIOUS PROPOSAL</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
              Interactive Artisan Workshop
            </h2>
            <p className="text-sm text-white/70 mt-3 leading-relaxed font-light">
              We rejects flat templates. Below, inspect the biological blueprints of the authentic Kenyan timbers and professional elements engineered live in our Ruiru Eastern Bypass workshop. Touch a wood species and foam density wrapper to craft your own visual commission.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-2xl">
            <span className="text-xs text-white/60 font-mono">Location Coordinates:</span>
            <span className="bg-primary hover:bg-accent text-white px-3 py-1 text-[11px] font-mono rounded-lg transition-colors font-bold">
              1.1969° S, 36.9459° E
            </span>
          </div>
        </div>

        {/* 2-COLUMN BOARD: SELECTION AND TECHNICAL BLUEPRINT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN A: SELECTORS AND CORE METRICS (size: LG:5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* WOOD SELECTOR CONTROLS */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold tracking-[0.15em] text-accent uppercase flex items-center gap-2">
                <Leaf size={14} />
                <span>Step 1: Select Your Timber Foundation</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {woodSpecies.map((wood) => (
                  <button
                    key={wood.name}
                    onClick={() => setSelectedWood(wood)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer focus:outline-none ${
                      selectedWood.name === wood.name 
                        ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                        : "bg-white/5 hover:bg-white/10 border-white/10 text-white/80"
                    }`}
                  >
                    {/* Circle wood color preview indicator */}
                    <span 
                      className="w-4 h-4 rounded-full border border-white/20 shrink-0 shadow-inner"
                      style={{ backgroundColor: wood.colorHex }}
                    />
                    <div className="overflow-hidden">
                      <div className="font-serif font-bold text-xs truncate leading-snug">
                        {wood.name.replace("Genuine ", "")}
                      </div>
                      <div className="text-[10px] opacity-60 font-mono truncate">
                        {wood.scientificName}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* DENSITY FOAM WRAP SELECTOR */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold tracking-[0.15em] text-accent uppercase flex items-center gap-2">
                <Sparkles size={14} />
                <span>Step 2: Cushioning &amp; Density Core</span>
              </h3>

              <div className="space-y-3">
                {foamGrades.map((foam) => (
                  <button
                    key={foam.grade}
                    onClick={() => setSelectedFoam(foam)}
                    className={`w-full flex justify-between items-center p-3.5 rounded-xl border text-left transition-all cursor-pointer focus:outline-none ${
                      selectedFoam.grade === foam.grade 
                        ? "bg-accent border-accent text-navy shadow-lg shadow-accent/15" 
                        : "bg-white/5 hover:bg-white/10 border-white/10 text-white/80"
                    }`}
                  >
                    <div>
                      <div className={`font-serif font-bold text-xs ${selectedFoam.grade === foam.grade ? 'text-navy' : 'text-white'}`}>
                        {foam.grade}
                      </div>
                      <div className={`text-[10px] mt-0.5 max-w-sm leading-normal ${selectedFoam.grade === foam.grade ? 'text-navy/80' : 'text-white/60'}`}>
                        {foam.description}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold shrink-0 pl-1.5 uppercase tracking-wider">
                      {foam.firmness.split(" ")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* SPECIAL CUSTOM ACCENT CARD: REAL WORKSHOP SPEC */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute top-2 right-2 opacity-5">
                <Hammer size={80} />
              </div>
              <h4 className="font-serif font-bold text-sm text-white mb-1.5 flex items-center gap-2">
                <Hammer size={15} className="text-accent" />
                <span>100% Solid Heritage Construction</span>
              </h4>
              <p className="text-[11px] text-white/70 leading-relaxed">
                Mandela Heritage has <strong className="text-white">zero particle boards (MDF/HDF)</strong> in our premium catalog lines. Every board is hand-milled, pressure treated, machine-planed and hand-sanded with premium lacquer sealants. Custom sketches welcome.
              </p>
            </div>

          </div>

          {/* COLUMN B: THE BLUEPRINT VISUALIZER DISPLAY (size: LG:7) */}
          <div className="lg:col-span-7 bg-[#011425] border-2 border-stone-800/40 rounded-3xl p-6 md:p-8 shadow-2xl relative">
            
            {/* Header Blueprint Plate */}
            <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-6 text-xs font-mono text-cyan-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
                <span className="text-[10px] font-bold tracking-wider text-accent uppercase">
                  MANDELA CAD TECHNICAL SPEC: D3-4402
                </span>
              </div>
              <button 
                onClick={() => setShowBlueprintDetail(!showBlueprintDetail)}
                className="hover:text-white transition-colors text-[10px] border border-cyan-400/30 rounded-md px-2 py-0.5 bg-cyan-400/5 cursor-pointer"
              >
                {showBlueprintDetail ? "Hide Specs" : "Show Specs"}
              </button>
            </div>

            {/* Real-time Draft Canvas simulation representational design */}
            <div className="relative aspect-video max-h-[350px] w-full rounded-2xl bg-navy/80 border border-white/5 p-4 flex flex-col justify-between overflow-hidden">
              
              {/* Draft Grid pattern overlay inside the visualizer board */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
                style={{
                  backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                  backgroundSize: "16px 16px"
                }}
              />

              {/* Top Details inside panel */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="text-left">
                  <div className="font-mono text-[9px] text-white/50">TIMBER CORE SPECIES</div>
                  <div className="font-serif font-bold text-base text-accent mt-0.5 uppercase tracking-wide">
                    {selectedWood.name}
                  </div>
                  <div className="font-mono text-[9.5px] text-white/80 italic mt-0.5">
                    {selectedWood.scientificName}
                  </div>
                </div>

                <div className="text-right font-mono text-[10px] text-white/60 bg-white/5 border border-white/10 p-2 rounded-lg">
                  <div className="font-bold text-accent">DENSITY RATIO</div>
                  <div className="font-semibold text-white mt-0.5">{selectedWood.density}</div>
                </div>
              </div>

              {/* Asymmetric Technical Drawing Overlay Grid (Our aesthetic Risk) */}
              <div className="relative z-10 my-4 flex items-center justify-center pointer-events-none py-6">
                
                {/* 3D blueprint outline box */}
                <div className="relative w-52 h-20 border border-dashed border-accent/40 rounded-lg flex items-center justify-center">
                  <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                  
                  {/* Internal core timber grain block display dynamic color shade based on colorHex */}
                  <div 
                    className="w-48 h-14 rounded flex flex-col items-center justify-center p-2 text-center transition-all duration-500 overflow-hidden"
                    style={{ backgroundColor: selectedWood.colorHex + "dd" }}
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold">
                      {selectedWood.name.replace("Genuine ", "")} CORE
                    </span>
                    <span className="text-[7.5px] text-white/75 uppercase tracking-wider mt-0.5 truncate max-w-full">
                      Treated &amp; Sanded &bull; Moisture Metre Certified
                    </span>
                  </div>

                  {/* Mechanical callout indicator line */}
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <div className="w-[1px] h-4 bg-accent/40 border-dashed border-l" />
                    <span className="bg-accent text-navy text-[7px] font-mono font-black py-0.5 px-1.5 rounded-full uppercase scale-90 whitespace-nowrap">
                      {selectedFoam.grade.split(" ")[0]} WRAPPED
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Specs Ticker */}
              <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-3.5 text-[9px] font-mono text-white/40">
                <div>
                  <div>SOURCE ORIGIN</div>
                  <div className="text-white font-semibold">{selectedWood.source}</div>
                </div>
                <div className="text-right">
                  <div>RECOMMENDED LIFE</div>
                  <div className="text-accent font-bold tracking-wider">{selectedWood.lifetime} GUARANTEE</div>
                </div>
              </div>

            </div>

            {/* EXPANDABLE SPEC SHEETS INFO TABLE */}
            {showBlueprintDetail && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono border-t border-white/10 pt-6">
                
                <div className="space-y-3.5">
                  <div className="flex justify-between pb-1.5 border-b border-white/5">
                    <span className="text-white/40 flex items-center gap-1">
                      <Leaf size={11} /> Species Core:
                    </span>
                    <span className="text-white font-semibold">100% Authentic Timber</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-white/5">
                    <span className="text-white/40 flex items-center gap-1">
                      <Compass size={11} /> Durability Rate:
                    </span>
                    <span className="text-[#a0c5fe] font-semibold">{selectedWood.durability}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-white/5">
                    <span className="text-white/40 flex items-center gap-1">
                      <Calendar size={11} /> Custom Timeline:
                    </span>
                    <span className="text-accent font-semibold">5 - 8 Days Assembly</span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div className="flex justify-between pb-1.5 border-b border-white/5">
                    <span className="text-white/40 flex items-center gap-1">
                      <Compass size={11} /> Foam Volume:
                    </span>
                    <span className="text-white font-semibold">{selectedFoam.grade.split(" ")[0]}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-white/5">
                    <span className="text-white/40 flex items-center gap-1">
                      <Compass size={11} /> Cushioning:
                    </span>
                    <span className="text-white">{selectedFoam.firmness}</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-white/5">
                    <span className="text-white/40 flex items-center gap-1">
                      <Leaf size={11} /> Core Lifespan:
                    </span>
                    <span className="text-emerald-400 font-semibold">{selectedFoam.lifespan}</span>
                  </div>
                </div>

              </div>
            )}

            {/* Explanatory description box */}
            <div className="bg-white/5 rounded-2xl p-4 mt-6 text-xs text-white/80 leading-relaxed border border-white/10 italic">
              "We source only certified structural species, rejecting cheap plywood aggregates, ensuring our Nairobi showrooms represent authentic timber heritage."
            </div>

            {/* Consultation CTA targeting WhatsApp */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-primary/20 border border-primary/25 rounded-2xl p-4">
              <div className="text-left">
                <h4 className="font-serif font-bold text-xs text-white mb-0.5">Want this exact custom wood-grain spec combo?</h4>
                <p className="text-[10px] text-white/60">We will auto-format this blueprint recipe directly on WhatsApp!</p>
              </div>
              <a
                href={`https://wa.me/254701333358?text=Hi%20Mandela%20Heritage,%20I'd%20like%20to%20place%20a%20custom%20order%20using%20the%20following%20technical%20workshop%20blueprint:\n\n- %20Timber%20Core:%20${encodeURIComponent(selectedWood.name)}\n- %20Foam%20Firmness:%20${encodeURIComponent(selectedFoam.grade)}`}
                target="_blank"
                rel="noreferrer"
                className="bg-accent text-navy hover:bg-white hover:text-navy px-4 py-2.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 focus:outline-none transition-colors duration-200"
                id="btn-blueprint-wa-trigger"
              >
                <span>Consult with this blueprint</span>
                <ChevronRight size={12} />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
