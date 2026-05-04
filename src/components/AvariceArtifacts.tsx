import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Database, Fingerprint, X, Eye } from 'lucide-react';
import { ScrambleText } from './ScrambleText';

const ARTIFACTS = [
  { id: 'AVR-01', title: 'The Blood Ledger - Complete Set', img: '/uploads/1722765275811326464/2047ffadfb5f4cd0_22384a7e4d8fb85c.jpg', val: 'CLASSIFIED' },
  { id: 'AVR-02', title: 'Character Manifest: Variants', img: '/uploads/1722765275811326464/731d167f549c4ef6_0f8cfda59fe41946.jpg', val: 'RESTRICTED' },
  { id: 'AVR-03', title: 'Core Cast: Visual Taxonomy', img: '/uploads/1722765275811326464/004a434fd0de4446_34e12dcde1463cf5.jpg', val: 'RESTRICTED' },
  { id: 'AVR-04', title: 'The Syndicate Portraits', img: '/uploads/1722765275811326464/7d9ce459ed304323_d2f70b1348107cd6.jpg', val: 'TIER 1' },
  { id: 'AVR-05', title: 'Physical Ledger Acquisition', img: '/uploads/1722765275811326464/2dd74455ebd54ca8_f147983696bc9d84.jpg', val: 'SECURED' },
  { id: 'AVR-06', title: 'Inferno State Simulation', img: '/uploads/1722765275811326464/7bbd3e1cfcf04a08_cf2b8c9480f2d480.jpg', val: 'ANOMALY' },
  { id: 'AVR-07', title: 'Electric State Simulation', img: '/uploads/1722765275811326464/b87b7a7f4fe742f9_0677e5ef46e8c7cd.jpg', val: 'ANOMALY' },
  { id: 'AVR-08', title: 'Main Cast Dossier', img: '/uploads/1722765275811326464/5fa4112678bb4927_1c69c3a3c20c02dd.jpg', val: 'CLASSIFIED' },
  { id: 'AVR-09', title: 'The Black Collection', img: '/uploads/1722765275811326464/b0c1ceaa354f469d_211283e1503c46a6.jpg', val: 'TIER 0' },
  { id: 'AVR-10', title: 'Avarice: Original Cover', img: '/uploads/1722765275811326464/5ff83ba79ff54388_eb1ecafdc0b1f2b4.jpg', val: 'ARCHIVAL' },
  { id: 'AVR-11', title: 'Night Operation Setting', img: '/uploads/1722765275811326464/f69ba579de094bd0_455fd2816827d0cd.jpg', val: 'RESTRICTED' },
  { id: 'AVR-12', title: 'Serpent\'s Isle File', img: '/uploads/1722765275811326464/cc8bf5e347894a8f_ac8327cb707bb017.jpg', val: 'CLASSIFIED' },
  { id: 'AVR-13', title: 'City of Lies Archive', img: '/uploads/1722765275811326464/98a7a8d052d94814_ecc44cfded2623a8.jpg', val: 'ARCHIVAL' },
  { id: 'AVR-14', title: 'Compound: Twilight', img: '/uploads/1722765275811326464/79b307ec32f14376_bf83e9b1bb4bdfee.jpg', val: 'SECURED' },
  { id: 'AVR-15', title: 'Individual Asset Portraits', img: '/uploads/1722765275811326464/ed5cbf478ea54d64_dfde1883bd47fa34.jpg', val: 'RESTRICTED' },
];

export function AvariceArtifacts() {
  const [selectedImg, setSelectedImg] = useState<typeof ARTIFACTS[0] | null>(null);

  return (
    <div className="flex flex-col h-full bg-transparent">
      
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#c6b89e]/10 relative z-10 shrink-0">
        <div className="absolute right-0 bottom-0 w-16 h-[1px] bg-[#ff4a00] shadow-[0_0_10px_#ff4a00]" />
        <h2 className="font-serif text-[#c6b89e] text-[16px] tracking-[6px] uppercase flex items-center gap-3">
           <Fingerprint className="w-4 h-4 text-[#ff4a00]" />
           <ScrambleText text='"VAULT INDEX"' duration={600} />
        </h2>
        <Database className="w-4 h-4 text-white/10 mix-blend-screen" />
      </div>
      
      <p className="text-[11px] font-mono tracking-[2px] leading-[1.8] text-white/40 mb-8 max-w-[280px] uppercase shrink-0">
        <ScrambleText text="Restricted asset structures. Deep-tier authorization required." duration={1000} delay={400} />
      </p>
      
      <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1 pb-10">
        {ARTIFACTS.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: i * 0.05 + 0.5 }}
            onClick={() => setSelectedImg(item)}
            className="flex items-center gap-6 p-4 border border-[#c6b89e]/5 hover:border-[#c6b89e]/40 hover:bg-[#c6b89e]/5 transition-all duration-500 cursor-pointer group relative overflow-hidden"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c6b89e]/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" 
            />
            
            <div className="w-14 h-14 bg-black overflow-hidden flex-shrink-0 relative border border-white/5 group-hover:border-[#c6b89e]/30 transition-colors rounded-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <img 
                src={item.img} 
                alt="Asset" 
                className="w-full h-full object-cover opacity-30 group-hover:opacity-80 group-hover:scale-125 transition-transform duration-[2s] ease-out grayscale mix-blend-screen" 
              />
              <div className="absolute inset-0 bg-[#c6b89e] mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            <div className="flex flex-col justify-center flex-1 relative z-10 w-full min-w-0 pr-4">
              <span className="font-mono text-[9px] tracking-[4px] text-[#c6b89e]/60 mb-1 uppercase group-hover:text-[#c6b89e] transition-colors">
                {item.id}
              </span>
              <span className="font-sans text-[12px] truncate font-normal tracking-wide text-white/50 group-hover:text-white transition-colors">{item.title}</span>
            </div>

            <div className="flex flex-col items-end justify-center relative z-10 opacity-30 group-hover:opacity-100 pr-2 transition-opacity duration-500 shrink-0">
               <Eye className="w-3 h-3 text-[#c6b89e] mb-1 group-hover:text-[#ff4a00] transition-colors" />
               <span className="font-mono text-[8px] tracking-[2px] text-[#c6b89e]">{item.val}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImg && typeof document !== 'undefined' && createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out pointer-events-auto"
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, filter: "blur(10px)" }}
              animate={{ scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ scale: 0.9, y: 20, filter: "blur(10px)" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-[90vw] max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImg(null)}
                className="absolute -top-12 right-0 md:-right-12 text-[#c6b89e]/50 hover:text-[#c6b89e] transition-colors bg-black/50 p-2 border border-[#c6b89e]/20"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="relative border border-[#c6b89e]/20 shadow-[0_0_50px_rgba(0,0,0,1)] bg-black group max-h-[85vh] flex justify-center">
                <img 
                  src={selectedImg.img} 
                  alt={selectedImg.title}
                  className="max-w-full max-h-[85vh] object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                {/* Image HUD details */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="font-mono text-[10px] tracking-[4px] text-[#ff4a00] mb-2 uppercase animate-pulse flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#ff4a00] rounded-sm" />
                    FILE: {selectedImg.id}
                  </div>
                  <div className="font-sans text-[16px] md:text-xl tracking-wider text-white">
                    {selectedImg.title}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>,
          document.body
        )}
      </AnimatePresence>
    </div>
  );
}
