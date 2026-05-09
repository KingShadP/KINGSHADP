import { motion } from 'motion/react';
import { ShieldAlert, Fingerprint, Lock } from 'lucide-react';

export function AcquisitionView() {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="w-full min-h-[100dvh] pt-32 px-6 md:px-24 bg-[var(--color-ks-base)] text-[var(--color-ks-text)] flex flex-col items-center pb-32">
      
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-16 relative">
        {/* Left: Imagery */}
        <div className="flex-1 relative z-10 group">
          <div className="aspect-[3/4] bg-[var(--color-ks-base)] border border-black/5 relative overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-700">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 z-10" />
            
            <img 
              src="https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=1200&auto=format&fit=crop" 
              alt="Asset" 
              className="w-full h-full object-cover grayscale mix-blend-multiply group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-90" 
            />
            
            <div className="absolute top-6 left-6 z-30 font-mono text-[9px] tracking-[4px] text-white bg-black/90 px-3 py-1 border border-black/10">
              ASSET: OBSIDIAN EXOSKELETON
            </div>
            <div className="absolute bottom-6 right-6 z-30 font-mono text-[9px] tracking-[4px] text-[var(--color-ks-accent-dark)] bg-white/90 px-3 py-1 border border-black/5">
              STATUS: RESERVED
            </div>
          </div>
        </div>

        {/* Right: Dossier / Purchase Form */}
        <div className="flex-1 flex flex-col justify-center relative z-10">
          <div className="border-b border-black/10 pb-6 mb-8">
            <h2 className="font-sans text-[10px] tracking-[10px] text-[var(--color-ks-accent-dark)] uppercase mb-4 flex items-center gap-3">
              <ShieldAlert className="w-4 h-4 text-black" />
              RESTRICTED ACQUISITION PROTOCOL
            </h2>
            <h1 className="font-serif text-5xl md:text-7xl text-black mb-4">
              Obsidian Exoskeleton
            </h1>
            <p className="font-sans text-xl font-light text-black/60 tracking-[4px] italic">
              VALUATION: $68,000.00 USD
            </p>
          </div>

          <p className="text-black/60 font-sans leading-loose text-sm md:text-md mb-10">
            A biometric defense layer tailored exclusively for Sovereign Tier executives. 
            Woven with non-Newtonian ballistic silk and carbon-laced atmospheric regulators. 
            <strong> Submission of clearance request does not guarantee allocation.</strong>
          </p>

          {/* Specs Table */}
          <div className="grid grid-cols-2 gap-px bg-black/5 border border-black/5 mb-12">
            <div className="bg-white p-4 flex flex-col gap-1">
              <span className="font-sans text-[8px] tracking-[4px] text-black/50">TENSILE STRENGTH</span>
              <span className="font-mono text-xs text-black">4500 MPa</span>
            </div>
            <div className="bg-white p-4 flex flex-col gap-1">
              <span className="font-sans text-[8px] tracking-[4px] text-black/50">THERMAL RATING</span>
              <span className="font-mono text-xs text-black">-50°C to +120°C</span>
            </div>
            <div className="bg-white p-4 flex flex-col gap-1">
              <span className="font-sans text-[8px] tracking-[4px] text-black/50">ORIGIN</span>
              <span className="font-mono text-xs text-black">THE FACILITIES / SECTOR 4</span>
            </div>
            <div className="bg-white p-4 flex flex-col gap-1">
              <span className="font-sans text-[8px] tracking-[4px] text-black/50">STOCK STATUS</span>
              <span className="font-mono text-xs text-[var(--color-ks-accent-dark)] font-bold">3 UNITS REMAINING</span>
            </div>
          </div>

          {/* Acquisition Form */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
               <label className="font-sans text-[9px] tracking-[4px] text-black/50">ENTER EXECUTIVE IDENTIFIER (EMAIL)</label>
               <input 
                 type="email" 
                 placeholder="EXECUTIVE@ENTERPRISE.INC"
                 className="bg-white border border-black/10 p-4 font-mono text-sm text-black focus:outline-none focus:border-black transition-colors placeholder:text-black/20 shadow-sm"
               />
            </div>
            <button className="bg-black text-white w-full py-6 font-sans text-[12px] uppercase tracking-[6px] hover:bg-black/80 transition-all duration-500 shadow-xl flex items-center justify-center gap-3 mt-4">
              <Fingerprint className="w-5 h-5" />
              SUBMIT EXECUTIVE CLEARANCE
            </button>
            <p className="text-center font-sans text-[8px] tracking-[4px] text-black/40 uppercase mt-4 flex items-center justify-center gap-2">
               <Lock className="w-3 h-3" />
               ENCRYPTED 256-BIT // ALLOCATION IS FINAL
            </p>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
