import { motion } from 'motion/react';
import { Database, Fingerprint, Lock } from 'lucide-react';
import { ScrambleText } from './ScrambleText';

export function AvariceArtifacts() {
  return (
    <div className="flex flex-col h-full bg-transparent">
      
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#c6b89e]/10 relative">
        <div className="absolute right-0 bottom-0 w-16 h-[1px] bg-[#ff4a00] shadow-[0_0_10px_#ff4a00]" />
        <h2 className="font-serif text-[#c6b89e] text-[16px] tracking-[6px] uppercase flex items-center gap-3">
           <Fingerprint className="w-4 h-4 text-[#ff4a00]" />
           <ScrambleText text='"VAULT INDEX"' duration={600} />
        </h2>
        <Database className="w-4 h-4 text-white/10 mix-blend-screen" />
      </div>
      
      <p className="text-[11px] font-mono tracking-[2px] leading-[1.8] text-white/40 mb-8 max-w-[280px] uppercase">
        <ScrambleText text="Restricted asset structures. Deep-tier authorization required." duration={1000} delay={400} />
      </p>
      
      <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1 pb-10">
        {[
          { id: 'BLK-01', title: 'Equities: Offshore', img: '1486406146926-c627a92ad1ab', val: '€ 414.2M' },
          { id: 'AER-09', title: 'Aviation Fleet', img: '1540962222-1f4cc06994fb', val: '€ 88.0M' },
          { id: 'EST-44', title: 'Aegean Compound', img: '1503387762-592deb58ef4e', val: '€ 112.5M' },
          { id: 'SEC-03', title: 'Data Partition', img: '1558494949-ef010cbdcc31', val: 'CLASSIFIED' }
        ].map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: i * 0.15 + 0.5 }}
            className="flex items-center gap-6 p-4 border border-[#c6b89e]/5 hover:border-[#c6b89e]/40 hover:bg-[#c6b89e]/5 transition-all duration-500 cursor-pointer group relative overflow-hidden"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c6b89e]/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" 
            />
            
            <div className="w-14 h-14 bg-black overflow-hidden flex-shrink-0 relative border border-white/5 group-hover:border-[#c6b89e]/30 transition-colors rounded-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <img 
                src={`https://images.unsplash.com/photo-${item.img}?q=80&w=300&auto=format&fit=crop`} 
                alt="Asset" 
                className="w-full h-full object-cover opacity-30 group-hover:opacity-80 group-hover:scale-125 transition-transform duration-[2s] ease-out grayscale mix-blend-screen" 
              />
              <div className="absolute inset-0 bg-[#c6b89e] mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            <div className="flex flex-col justify-center flex-1 relative z-10">
              <span className="font-mono text-[9px] tracking-[4px] text-[#c6b89e]/60 mb-1 uppercase group-hover:text-[#c6b89e] transition-colors">
                <ScrambleText text={item.id} triggerOnHover />
              </span>
              <span className="font-sans text-[14px] font-normal tracking-wide text-white/50 group-hover:text-white transition-colors">{item.title}</span>
            </div>

            <div className="flex flex-col items-end justify-center relative z-10 opacity-30 group-hover:opacity-100 pr-2 transition-opacity duration-500">
               <Lock className="w-3 h-3 text-[#c6b89e] mb-1" />
               <span className="font-mono text-[8px] tracking-[2px] text-[#c6b89e]">{item.val}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
