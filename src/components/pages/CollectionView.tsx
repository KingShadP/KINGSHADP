import { motion } from 'motion/react';
import { Luxury3DView } from '../Luxury3DView';

interface CollectionViewProps {
  setActiveView?: (view: string) => void;
}

export function CollectionView({ setActiveView }: CollectionViewProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="w-full min-h-[100dvh] pt-32 px-6 md:px-24 bg-[var(--color-ks-base)] text-[var(--color-ks-text)] flex flex-col items-center">
      <div className="text-center mb-16 relative w-full pt-12">
        <h1 className="font-serif text-5xl md:text-[100px] mb-8 relative z-10 leading-none text-black">THE COLLECTION</h1>
        <p className="font-sans text-md md:text-lg font-light text-black/60 max-w-4xl leading-relaxed uppercase tracking-[8px] mx-auto relative z-10 mt-8 border-t border-black/10 pt-8">
          A definitive statement of authority. Curated acquisitions for the architects of tomorrow.
        </p>
      </div>

      {/* 3D Focal Object Section */}
      <div className="w-full max-w-[1400px] mb-32 relative">
        <div className="absolute inset-0 border border-black/5 pointer-events-none" />
        <div className="bg-white/50 backdrop-blur-sm p-4 md:p-8">
          <Luxury3DView />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-16 w-full max-w-[1800px] pb-32 px-4">
        {[
          { name: "Executive Overcoat 01", price: "24,000", clearance: "EXECUTIVE" },
          { name: "Tailored Silk Structure", price: "45,000", clearance: "BOARDROOM" },
          { name: "Obsidian Exoskeleton", price: "68,000", clearance: "FOUNDER" },
          { name: "Monolith Lounge Utility", price: "12,500", clearance: "EXECUTIVE" },
          { name: "Architectural Visor", price: "18,000", clearance: "BOARDROOM" },
          { name: "Merino Cashmere Hybrid", price: "22,000", clearance: "FOUNDER" }
        ].map((item, i) => (
          <div key={i} className="group cursor-crosshair bg-white p-6 border border-black/5 hover:border-black/20 transition-colors duration-700 shadow-sm hover:shadow-2xl relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 p-4 z-20">
              <span className="bg-black text-white font-mono text-[8px] px-2 py-1 tracking-[4px]">TIER: {item.clearance}</span>
            </div>
            <div className="aspect-[3/4] bg-[var(--color-ks-base)] mb-8 overflow-hidden relative border border-black/5 group-hover:border-black/10 transition-colors duration-700">
               <img src={`https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=800&auto=format&fit=crop&sig=${i + 13}`} alt="Apparel" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
            </div>
            <div className="flex flex-col gap-4 border-b border-black/10 pb-6 grow justify-end">
              <div>
                <h3 className="font-serif text-2xl mb-2 group-hover:text-[var(--color-ks-accent-dark)] transition-colors">{item.name}</h3>
                <p className="font-sans text-[9px] tracking-[6px] text-black/50 uppercase font-bold">STATUS: AVAILABLE</p>
              </div>
              <button 
                onClick={() => setActiveView && setActiveView('acquisition')}
                className="w-full font-sans text-[10px] tracking-[4px] bg-transparent border border-black px-6 py-4 text-black hover:bg-black hover:text-white transition-all shadow-sm">
                ACQUIRE // ${item.price}
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
