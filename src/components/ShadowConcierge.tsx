import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Network, Fingerprint, ShieldAlert, Check } from 'lucide-react';
import { AvariceArtifacts } from './AvariceArtifacts';
import { AIAssistant } from './AIAssistant';
import { ScrambleText } from './ScrambleText';
import { MagneticButton } from './MagneticButton';

export function ShadowConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState<'artifacts' | 'chat'>('artifacts');

  return (
    <>
      <div className="fixed bottom-6 right-6 md:bottom-12 md:right-12 z-[100] pointer-events-auto flex flex-col items-end gap-6 w-auto max-w-[calc(100vw-3rem)]">
        <AnimatePresence>
          {isOpen && (
             <motion.aside 
               initial={{ opacity: 0, y: 100, scale: 0.95, filter: "brightness(2) blur(10px)" }}
               animate={{ opacity: 1, y: 0, scale: 1, filter: "brightness(1) blur(0px)" }}
               exit={{ opacity: 0, y: 100, scale: 0.95, filter: "brightness(2) blur(10px)" }}
               transition={{ type: "spring", stiffness: 200, damping: 25, mass: 0.8 }}
               className="bg-[#020202]/95 backdrop-blur-3xl border border-[#c6b89e]/30 flex flex-col relative overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(198,184,158,0.05)] w-[90vw] md:w-[460px] h-[70vh] md:h-[640px]"
             >
               {/* Internal Grid Lines */}
               <div className="absolute inset-0 border-[0.5px] border-[#c6b89e]/[0.03] grid grid-cols-4 grid-rows-4 pointer-events-none mix-blend-screen z-0">
                 {Array.from({length: 16}).map((_, i) => (
                    <div key={i} className="border-[0.5px] border-[#c6b89e]/[0.03]" />
                 ))}
               </div>

               {/* Scanline */}
               <motion.div 
                 animate={{ top: ['-10%', '110%'] }}
                 transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                 className="absolute left-0 right-0 h-[1px] bg-[#c6b89e]/30 blur-[1px] pointer-events-none z-50"
               />

               {/* Content Area */}
               <div className="flex-1 overflow-hidden relative z-10 p-8 pb-0">
                 <AnimatePresence mode="wait">
                   {activeView === 'artifacts' ? (
                     <motion.div 
                       key="artifacts"
                       initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                       animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                       exit={{ opacity: 0, x: 20, filter: "blur(5px)" }}
                       transition={{ duration: 0.4 }}
                       className="h-full"
                     >
                       <AvariceArtifacts />
                     </motion.div>
                   ) : (
                      <motion.div 
                       key="chat"
                       initial={{ opacity: 0, x: 20, filter: "blur(5px)" }}
                       animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                       exit={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                       transition={{ duration: 0.4 }}
                       className="h-[100%] max-h-full -mx-8 -my-6"
                     >
                       <AIAssistant onClose={() => setActiveView('artifacts')} />
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>

               {/* Persistent Bottom Action */}
               {activeView === 'artifacts' && (
                 <div className="p-8 pt-6 relative z-10 bg-transparent border-t border-[#c6b89e]/10">
                   <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                     <div className="flex justify-between items-end mb-6">
                       <div>
                          <div className="text-[10px] uppercase tracking-[4px] text-[#c6b89e] mb-2 font-mono flex items-center gap-2">
                             <ShieldAlert className="w-3 h-3" />
                             Status
                          </div>
                          <div className="text-[14px] font-sans text-white/50">Encrypted Uplink Active.</div>
                       </div>
                       
                       <div className="h-6 flex items-end gap-[3px] opacity-40">
                         {[20, 35, 15, 60, 25, 40, 10, 80, 50].map((h, i) => (
                           <motion.div 
                             key={i} 
                             className="w-[2px] bg-[#c6b89e]" 
                             animate={{ height: [`${h}%`, `${Math.random() * 100}%`, `${h}%`] }}
                             transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
                           />
                         ))}
                       </div>
                     </div>
                     <button 
                       onClick={() => setActiveView('chat')}
                       aria-label="Access concierge chatbot"
                       className="w-full bg-transparent border border-[#c6b89e] text-[#c6b89e] py-5 text-[11px] uppercase tracking-[6px] font-mono hover:bg-[#c6b89e] hover:text-black hover:shadow-[0_0_20px_rgba(198,184,158,0.4)] transition-all duration-300 relative overflow-hidden group/btn font-bold cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
                     >
                       <div className="relative z-10 flex items-center justify-center gap-3">
                          <Check className="w-3 h-3 group-hover/btn:scale-125 transition-transform" />
                          <ScrambleText text="ACCESS CONCIERGE" />
                       </div>
                     </button>
                   </div>
                 </div>
               )}
             </motion.aside>
          )}
        </AnimatePresence>

        <MagneticButton strength={40}>
          <motion.button 
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close Concierge Menu" : "Open Concierge Menu"}
            aria-expanded={isOpen}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            className="bg-black/80 backdrop-blur-3xl border border-[#c6b89e]/30 hover:border-[#c6b89e] text-white px-6 py-5 flex items-center gap-4 transition-all duration-500 hover:shadow-[0_0_30px_rgba(198,184,158,0.2)] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
          >
            <div className="relative">
              <Network className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:text-[#c6b89e] transition-colors relative z-10" />
              {isOpen && <motion.span layoutId="glow" className="absolute inset-0 bg-[#c6b89e]/50 blur-md rounded-full" />}
            </div>
            
            <div className="flex flex-col items-start leading-[1.2]">
              <span className="font-mono text-[9px] tracking-[5px] uppercase text-[#c6b89e]/60 group-hover:text-[#c6b89e] transition-colors">
                Module
              </span>
              <span className="font-mono text-[11px] tracking-[3px] uppercase opacity-90 group-hover:opacity-100 font-bold mt-0.5">
                {isOpen ? <ScrambleText text="TERMINATE LINK" delay={100} duration={800} /> : <ScrambleText text="SYSTEM UPLINK" delay={100} duration={800} />}
              </span>
            </div>
          </motion.button>
        </MagneticButton>
      </div>
    </>
  );
}
