import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Play } from 'lucide-react';

export function HomeView({ setActiveView }: { setActiveView: (view: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({ container: containerRef });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const galleryBackgroundY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  
  return (
    <motion.div 
      initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      ref={containerRef} 
      className="w-full h-full overflow-y-auto overflow-x-hidden custom-scrollbar bg-[var(--color-ks-base)] text-[var(--color-ks-text)]"
    >
      
      {/* 1. Hero Section */}
      <section className="relative w-full h-[100dvh] flex flex-col justify-center items-center text-center overflow-hidden bg-white">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center z-0 scale-[1.2] origin-top mix-blend-multiply opacity-20"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop")',
            y: heroY
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-ks-base)]/40 to-[var(--color-ks-base)] z-0" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="font-serif text-[var(--color-ks-text)] text-[60px] md:text-[140px] leading-none mb-6 tracking-tighter relative z-10 font-medium">
            KINGSHADP
          </div>
          <div className="font-sans text-[var(--color-ks-accent-dark)] text-[12px] md:text-[16px] tracking-[8px] md:tracking-[12px] uppercase mb-12 relative z-10">
            ENTERPRISE // ASCENSION // APEX
          </div>
          <p className="max-w-2xl text-center text-[var(--color-ks-text)]/70 font-sans font-light text-sm md:text-md mb-16 px-6 tracking-wide leading-relaxed relative z-10">
            For the visionaries commanding reality. An enterprise built on distinction, power, and unapologetic ambition.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 relative z-10">
            <button 
              onClick={() => setActiveView('collection')}
              className="bg-white/80 backdrop-blur-lg border border-black/10 text-black px-10 py-5 font-sans text-[11px] tracking-[6px] uppercase hover:bg-black hover:text-white transition-all duration-1000 shadow-sm"
            >
              APPROACH THE COLLECTION
            </button>
            <button 
              onClick={() => setActiveView('about')}
              className="bg-transparent border border-black/10 text-black px-10 py-5 font-sans text-[11px] tracking-[6px] uppercase hover:bg-black/5 hover:border-black/30 transition-all duration-1000 flex items-center justify-center gap-3"
            >
              <Play className="w-3 h-3" />
              VIEW THE VISION
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. The Portal Section */}
      <section className="py-40 px-6 md:px-24 bg-white/50 relative overflow-hidden flex flex-col items-center text-center">
        <h2 className="font-sans text-[10px] tracking-[10px] text-[var(--color-ks-accent-dark)] uppercase mb-10 border-b border-black/10 pb-4">INITIATION REQUIRED</h2>
        <div className="font-serif text-3xl md:text-6xl lg:text-7xl leading-tight max-w-5xl mx-auto italic font-medium">
          "True wealth is quiet. True power is unmistakable."
        </div>
      </section>

      {/* 3. The Royal Mark */}
      <section className="py-32 px-6 md:px-24 flex flex-col md:flex-row items-center gap-16 md:gap-24 hidden md:flex border-y border-black/5 relative bg-[var(--color-ks-base)]">
         <div className="flex-1 relative aspect-square w-full max-w-lg mx-auto z-10">
            <div className="absolute inset-0 border border-black/10 bg-white rotate-3 transition-transform hover:rotate-0 duration-1000 shadow-xl" />
            <div className="absolute inset-0 bg-cover bg-center transition-all duration-1000" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1627916607164-7b20241dd9d6?q=80&w=800&auto=format&fit=crop")' }} />
         </div>
         <div className="flex-1 flex flex-col justify-center items-start text-left z-10">
            <h2 className="font-sans text-[10px] tracking-[8px] text-[var(--color-ks-accent-dark)] uppercase mb-6">THE MARK OF THE ARCHITECT</h2>
            <h3 className="font-serif text-4xl md:text-6xl mb-8">The Crest of Enterprise</h3>
            <p className="text-black/60 font-sans font-light leading-relaxed mb-10 max-w-md text-lg tracking-wide">
              You are no longer a participant. You are a director of the narrative. The crest signifies absolute distinction in a crowded world.
            </p>
         </div>
      </section>

      {/* 4. Featured Drop */}
      <section className="py-40 px-6 md:px-24 bg-white/50 relative border-y border-black/5">
        <div className="flex flex-col items-center text-center mb-24 relative z-10">
          <h2 className="font-serif text-5xl md:text-7xl mb-6">THE PREMIERE COLLECTION</h2>
          <p className="text-[var(--color-ks-accent-dark)] font-sans text-xs tracking-[8px] uppercase max-w-2xl leading-loose font-bold">
            Curated high-end acquisitions for immediate integration.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 max-w-7xl mx-auto">
          {[1, 2, 3].map((item) => (
            <div key={item} className="group relative bg-[#F9F9F9] overflow-hidden cursor-pointer border border-black/5 hover:border-black/20 transition-colors duration-700 shadow-md hover:shadow-2xl">
               <div className="absolute top-4 right-4 z-20 text-[9px] font-mono tracking-[4px] text-black bg-white/80 px-2 py-1 shadow-sm">EXCLUSIVE</div>
               <div className="aspect-[3/4] relative overflow-hidden bg-[var(--color-ks-base)]">
                 <img src={`https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=800&auto=format&fit=crop&sig=${item + 10}`} alt="Product" className="object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 grayscale group-hover:grayscale-0" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
               </div>
               <div className="p-8 flex flex-col items-center bg-white border-t border-black/5">
                  <h4 className="font-serif text-2xl mb-4 group-hover:text-[var(--color-ks-accent-dark)] transition-colors">Acquisition 0{item}</h4>
                  <button className="text-[10px] font-sans tracking-[6px] text-black uppercase border-b border-black/20 pb-1 group-hover:border-black transition-colors">
                    VIEW DETAILS
                  </button>
               </div>
            </div>
          ))}
        </div>
        <div className="mt-24 flex justify-center relative z-10">
           <button onClick={() => setActiveView('collection')} className="bg-transparent border border-black/20 text-black px-12 py-5 font-sans text-[11px] tracking-[6px] uppercase hover:bg-black hover:text-white hover:shadow-xl transition-all duration-1000">
             EXPLORE FULL COLLECTION
           </button>
        </div>
      </section>

      {/* 5. Creator // Create Split */}
      <section className="min-h-[80vh] flex flex-col md:flex-row border-y border-black/5 bg-white">
        <div className="flex-1 flex flex-col justify-center items-center text-center p-12 md:p-24 border-b md:border-b-0 md:border-r border-black/5 relative group overflow-hidden cursor-crosshair hover:bg-[var(--color-ks-base)] transition-colors duration-1000">
           <h2 className="relative z-10 font-sans text-[10px] tracking-[10px] text-[var(--color-ks-accent-dark)] uppercase mb-8 border-b border-black/10 pb-2 px-6">THE CREATOR</h2>
           <div className="relative z-10 font-serif text-5xl md:text-6xl italic">Vision. Power. Ambition.</div>
        </div>
        <div className="flex-1 flex flex-col justify-center items-center text-center p-12 md:p-24 relative group overflow-hidden cursor-crosshair hover:bg-[var(--color-ks-base)] transition-colors duration-1000">
           <h2 className="relative z-10 font-sans text-[10px] tracking-[10px] text-[var(--color-ks-accent-dark)] uppercase mb-8 border-b border-black/10 pb-2 px-6">THE CREATED</h2>
           <div className="relative z-10 font-serif text-5xl md:text-6xl italic">Reality. Impact. Legacy.</div>
        </div>
      </section>

      {/* 6. Sound / Music Section */}
      <section className="py-40 px-6 md:px-24 bg-[var(--color-ks-base)] relative border-y border-black/5 overflow-hidden">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20 relative z-10">
            <div className="flex-1 order-2 md:order-1">
               <h2 className="font-sans text-[10px] tracking-[8px] text-[var(--color-ks-accent-dark)] uppercase mb-6 font-bold">EXECUTIVE CAMPAIGNS</h2>
               <p className="font-serif text-4xl md:text-6xl mb-10 leading-tight">
                 Sight and sound curated for the upper echelon.
               </p>
               <button onClick={() => setActiveView('music')} className="bg-white border border-black/10 text-black hover:bg-black hover:text-white transition-colors px-12 py-5 font-sans text-[11px] tracking-[6px] uppercase shadow-sm">
                 VIEW CAMPAIGNS
               </button>
            </div>
            <div className="flex-1 order-1 md:order-2 w-full aspect-video bg-white flex items-center justify-center border border-black/10 relative overflow-hidden group shadow-lg">
               <div className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity duration-1000 scale-105 group-hover:scale-100 grayscale hover:grayscale-0" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1000&auto=format&fit=crop")' }} />
               <div className="w-24 h-24 rounded-full border border-white/50 flex items-center justify-center backdrop-blur-md bg-white/20 group-hover:bg-white group-hover:scale-110 transition-all duration-700 shadow-xl">
                  <Play className="w-10 h-10 text-black relative z-10 ml-2" />
               </div>
            </div>
         </div>
      </section>

      {/* 7. Lifestyle Visual Gallery */}
      <section className="py-40 bg-white overflow-hidden relative">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center opacity-5 scale-[1.3] pointer-events-none"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop")',
            y: galleryBackgroundY
          }}
        />
        <div className="text-center mb-24 relative z-10">
          <h2 className="font-sans text-[10px] tracking-[8px] text-[var(--color-ks-accent-dark)] uppercase mb-6 border-b border-black/10 inline-block pb-2">THE FACILITIES</h2>
          <div className="font-serif text-4xl md:text-5xl max-w-3xl mx-auto italic">"Spaces designed for peak performance and sovereignty."</div>
        </div>
        
        {/* Horizontal scroll */}
        <div className="flex w-full overflow-x-auto gap-8 px-6 md:px-24 pb-16 custom-scrollbar snap-x">
          {[
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
          ].map((src, i) => (
             <div key={i} className="min-w-[80vw] md:min-w-[50vw] aspect-[16/9] relative snap-center group cursor-crosshair">
                <img src={src} alt="Atmosphere" className="w-full h-full object-cover grayscale opacity-80 transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105" />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 z-20 hover:ring-black/20 transition-all" />
                <div className="absolute bottom-6 left-6 z-30 font-mono text-[9px] text-black tracking-[4px] bg-white/90 px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity uppercase shadow-sm">Facility 0{i + 1}</div>
             </div>
          ))}
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="py-48 px-6 bg-[var(--color-ks-base)] flex flex-col items-center text-center relative border-t border-black/5 shadow-2xl">
         <h2 className="font-serif text-5xl md:text-8xl max-w-6xl leading-[1.1] mb-20 relative z-10">
           BUILD THE EMPIRE.<br/><span className="italic text-[var(--color-ks-accent-dark)]">LEAVE A LEGACY.</span>
         </h2>
         <div className="flex flex-col sm:flex-row gap-8 relative z-10">
            <button 
              onClick={() => setActiveView('collection')}
              className="bg-black text-white px-16 py-6 font-sans text-[12px] tracking-[6px] uppercase hover:bg-white hover:text-black hover:border-black border border-transparent transition-all duration-700 shadow-xl"
            >
              INVEST NOW
            </button>
            <button 
              onClick={() => setActiveView('about')}
              className="bg-transparent border border-black text-black px-16 py-6 font-sans text-[12px] tracking-[6px] uppercase hover:bg-black hover:text-white transition-all duration-700"
            >
              READ THE VISION
            </button>
         </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-black/10 text-center bg-white">
        <div className="font-sans text-[9px] tracking-[4px] uppercase text-black/40">
          © {new Date().getFullYear()} KINGSHADP ENTERPRISE. ALL RIGHTS RESERVED.
        </div>
      </footer>

    </motion.div>
  );
}
