import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function CyberHUD() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [dataStream, setDataStream] = useState({ lat: '00.000', lon: '00.000', crypt: '0x000' });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouse);

    const interval = setInterval(() => {
      setDataStream({
        lat: (Math.random() * 90).toFixed(4),
        lon: (Math.random() * 180).toFixed(4),
        crypt: '0x' + Math.floor(Math.random() * 16777215).toString(16).toUpperCase().padStart(6, '0')
      });
    }, 150);

    return () => {
      window.removeEventListener('mousemove', handleMouse);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* Corner crosshairs */}
      <div className="fixed top-8 left-8 w-16 h-16 border-t border-l border-[#c6b89e] opacity-30 pointer-events-none z-0" />
      <div className="fixed top-8 right-8 w-16 h-16 border-t border-r border-[#c6b89e] opacity-30 pointer-events-none z-0" />
      <div className="fixed bottom-8 left-8 w-16 h-16 border-b border-l border-[#c6b89e] opacity-30 pointer-events-none z-0" />
      <div className="fixed bottom-8 right-8 w-16 h-16 border-b border-r border-[#c6b89e] opacity-30 pointer-events-none z-0" />

      {/* Target Tracker */}
      <motion.div 
        className="fixed w-[1px] h-full bg-[#c6b89e]/10 pointer-events-none z-0 top-0 mix-blend-screen"
        animate={{ x: mouse.x }}
        transition={{ type: "spring", stiffness: 100, damping: 30, mass: 0.5 }}
      />
      <motion.div 
        className="fixed h-[1px] w-full bg-[#c6b89e]/10 pointer-events-none z-0 left-0 mix-blend-screen"
        animate={{ y: mouse.y }}
        transition={{ type: "spring", stiffness: 100, damping: 30, mass: 0.5 }}
      />

      <div className="fixed left-8 top-1/2 -translate-y-1/2 [writing-mode:vertical-lr] rotate-180 z-50 pointer-events-none hidden md:flex items-center gap-6 mix-blend-screen">
         <div className="text-[9px] font-mono text-[#c6b89e]/50 uppercase tracking-[6px] shadow-[0_0_10px_rgba(198,184,158,0.2)]">
           POS_X: {String(mouse.x).padStart(4, '0')} // POS_Y: {String(mouse.y).padStart(4, '0')}
         </div>
         <div className="w-[1px] h-32 bg-gradient-to-b from-[#c6b89e]/0 via-[#c6b89e]/50 to-[#c6b89e]/0 relative">
           <motion.div 
             className="absolute top-0 left-[-1px] w-[3px] h-4 bg-[#c6b89e] shadow-[0_0_10px_#c6b89e]"
             animate={{ y: [0, 128, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
           />
         </div>
      </div>

      <div className="fixed right-8 top-1/2 -translate-y-1/2 [writing-mode:vertical-lr] rotate-180 z-50 pointer-events-none hidden xl:flex items-center gap-6 text-[#c6b89e]/50 mix-blend-screen">
         <div className="text-[9px] font-mono uppercase tracking-[5px] drop-shadow-md">
           {dataStream.crypt}
         </div>
         <div className="flex gap-1.5 opacity-50">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="w-[1.5px] h-2 bg-[#c6b89e]" style={{ opacity: Math.random() }} />
            ))}
         </div>
         <div className="text-[9px] font-mono uppercase tracking-[5px] drop-shadow-md text-[#c6b89e]">
           NK_AUTH: VERIFIED
         </div>
      </div>
    </>
  );
}
