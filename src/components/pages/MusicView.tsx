import { Play } from 'lucide-react';
import { motion } from 'motion/react';

export function MusicView() {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="w-full min-h-[100dvh] pt-32 px-6 md:px-24 bg-[var(--color-ks-base)] text-[var(--color-ks-text)] flex flex-col items-center">
       <div className="text-center mb-24 max-w-4xl">
        <h1 className="font-serif text-5xl md:text-[80px] mb-8 leading-none mt-12">THE CAMPAIGNS</h1>
        <p className="font-sans text-xl font-light text-[var(--color-ks-accent-dark)] leading-relaxed uppercase tracking-[10px] border-y border-black/10 py-6 font-bold">
          Global Influence. Absolute Reach.
        </p>
      </div>

      <div className="w-full max-w-[1400px] bg-white border border-black/5 flex flex-col md:flex-row gap-16 p-12 md:p-20 mb-32 shadow-sm hover:shadow-2xl transition-shadow duration-700 relative overflow-hidden">
        
        <div className="flex-1 aspect-square bg-[var(--color-ks-base)] relative group cursor-crosshair overflow-hidden border border-black/5 z-10">
           <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105" alt="Campaign Art" />
           <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="w-32 h-32 bg-white/80 backdrop-blur-xl flex items-center justify-center border border-black/10 group-hover:scale-110 group-hover:border-black transition-all duration-700 hover:bg-black group/play">
                <Play className="w-12 h-12 text-black group-hover/play:text-white ml-3 transition-colors" />
              </div>
           </div>
        </div>
        <div className="flex-1 flex flex-col justify-center text-left z-10">
           <div className="font-sans text-[12px] tracking-[10px] text-[var(--color-ks-accent-dark)] uppercase mb-6">Q3 GLOBAL INITIATIVE</div>
           <h2 className="font-serif text-6xl md:text-7xl mb-10 text-black">Market Dominance</h2>
           <p className="text-black/70 font-sans leading-loose mb-16 text-lg border-l-2 border-black/20 pl-8">
             Audio-visual assets engineered to assert brand presence in key international markets. This is not marketing; this is a hostile takeover of attention.
           </p>
           <div className="flex flex-col gap-6">
             <button className="bg-transparent border border-black text-black hover:text-white hover:bg-black w-full py-6 font-sans text-[12px] tracking-[8px] uppercase transition-all duration-500">
               VIEW METRICS
             </button>
             <button className="bg-transparent border border-black text-black hover:text-white hover:bg-black w-full py-6 font-sans text-[12px] tracking-[8px] uppercase transition-all duration-500">
               DOWNLOAD ASSETS
             </button>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
