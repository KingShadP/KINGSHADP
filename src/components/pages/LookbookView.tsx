import { motion } from 'motion/react';

export function LookbookView() {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="w-full min-h-[100dvh] pt-32 px-6 md:px-24 bg-[var(--color-ks-base)] text-[var(--color-ks-text)] flex flex-col items-center">
       <div className="text-center mb-24 max-w-4xl">
        <h1 className="font-serif text-5xl md:text-[100px] mb-8 leading-none mt-12 relative">
          THE FACILITIES
        </h1>
        <p className="font-sans text-xl md:text-2xl font-light text-black/60 leading-relaxed italic border-t border-black/10 pt-8 mt-12 max-w-3xl mx-auto">
          "Architecture engineered for absolute performance. Discretion and distinction for the world's most demanding executives."
        </p>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12 mb-32 relative z-10">
        <div className="aspect-[4/5] bg-[var(--color-ks-base)] relative border border-black/5 overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-700">
          <div className="absolute top-6 left-6 z-20 font-sans text-[10px] tracking-[6px] uppercase text-black bg-white/90 px-4 py-2 border border-black/10 backdrop-blur-md">SECTOR 1: PRIVATE RESIDENCE</div>
          <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-1000 group-hover:scale-105 group-hover:opacity-100" alt="Estate View" />
        </div>
        <div className="aspect-[4/5] bg-[var(--color-ks-base)] relative border border-black/5 overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-700">
          <div className="absolute top-6 left-6 z-20 font-sans text-[10px] tracking-[6px] uppercase text-black bg-white/90 px-4 py-2 border border-black/10 backdrop-blur-md">SECTOR 2: WELLNESS PAVILION</div>
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-1000 group-hover:scale-105 group-hover:opacity-100" alt="Estate Pool" />
        </div>
        <div className="aspect-[16/9] bg-[var(--color-ks-base)] relative border border-black/5 overflow-hidden md:col-span-2 group shadow-sm hover:shadow-2xl transition-shadow duration-700 mt-12">
           <div className="absolute top-8 left-8 z-20 font-sans text-[12px] tracking-[8px] uppercase text-white bg-black px-6 py-3 shadow-lg">SECTOR 3: EXECUTIVE LOUNGE</div>
           <img src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-1000 group-hover:scale-105 group-hover:opacity-100" alt="Lounge" />
        </div>
      </div>
    </motion.div>
  );
}
