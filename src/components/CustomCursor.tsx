import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { cn } from '../lib/utils';

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  
  const coordsRef = useRef<HTMLDivElement>(null);

  // Fast springs for tracking to remove drag
  const springX = useSpring(0, { stiffness: 1500, damping: 30, mass: 0.05 });
  const springY = useSpring(0, { stiffness: 1500, damping: 30, mass: 0.05 });
  
  const outerSpringX = useSpring(0, { stiffness: 1000, damping: 30, mass: 0.1 });
  const outerSpringY = useSpring(0, { stiffness: 1000, damping: 30, mass: 0.1 });

  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    if (!isTouch) {
      const unsubscribe = outerSpringX.on('change', (latestX) => {
        if (coordsRef.current) {
          coordsRef.current.textContent = `[${Math.round(latestX)} x ${Math.round(outerSpringY.get())}]`;
        }
      });
      return () => unsubscribe();
    }
  }, [outerSpringX, outerSpringY, isTouch]);

  useEffect(() => {
    if (isTouch) return;

    const updateMousePosition = (e: MouseEvent) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
      outerSpringX.set(e.clientX);
      outerSpringY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'input' ||
        target.closest('button') ||
        target.closest('a') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none z-[9999999]">
      {/* Inner Core */}
      <motion.div
        className="fixed top-0 left-0 w-[4px] h-[4px] bg-[#ff4a00] rounded-sm pointer-events-none mix-blend-screen shadow-[0_0_15px_#ff4a00]"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale: isClicking ? 0 : isHovering ? 0 : 1,
        }}
      />
      
      {/* Reality Distortion Lens */}
      <motion.div
        className={cn(
          "fixed top-0 left-0 pointer-events-none mix-blend-difference rounded-full flex items-center justify-center border transition-all duration-300 z-[9999]",
          isHovering ? "border-[#ff4a00]/80 bg-[#ff4a00]/20 shadow-[0_0_20px_rgba(255,74,0,0.4)]" : "border-[#c6b89e]/30 bg-transparent ring-1 ring-white/5"
        )}
        style={{ 
          x: outerSpringX, 
          y: outerSpringY, 
          translateX: '-50%', 
          translateY: '-50%',
        }}
        animate={{
          width: isClicking ? 30 : isHovering ? 60 : 50,
          height: isClicking ? 30 : isHovering ? 60 : 50,
        }}
        transition={{ type: "spring", stiffness: 1500, damping: 30, mass: 0.1 }}
      >
         <div className={cn("w-[2px] h-[6px] absolute top-[-3px]", isHovering ? "bg-[#ff4a00]" : "bg-[#c6b89e]/80")} />
         <div className={cn("w-[2px] h-[6px] absolute bottom-[-3px]", isHovering ? "bg-[#ff4a00]" : "bg-[#c6b89e]/80")} />
         <div className={cn("w-[6px] h-[2px] absolute left-[-3px]", isHovering ? "bg-[#ff4a00]" : "bg-[#c6b89e]/80")} />
         <div className={cn("w-[6px] h-[2px] absolute right-[-3px]", isHovering ? "bg-[#ff4a00]" : "bg-[#c6b89e]/80")} />
         
         {/* Minimalist target rings */}
         <div className="absolute inset-0 border border-white/5 rounded-full scale-110" />
         <div className="absolute inset-0 border border-white/5 rounded-full scale-[1.2]" />

         {isHovering && (
           <motion.div 
             className="absolute inset-[10%] rounded-full border-[2px] border-dashed border-[#ff4a00]/60"
             animate={{ rotate: 360 }}
             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
           />
         )}
      </motion.div>

      {/* Coordinate Data */}
      <motion.div
        className="fixed top-6 left-6 text-[#ff4a00]/80 font-mono text-[9px] uppercase tracking-[3px] pointer-events-none drop-shadow-md"
        style={{ x: outerSpringX, y: outerSpringY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 0 : 1 }}
      >
        <div className="flex items-center gap-2">
          <span className="w-1 h-1 bg-[#ff4a00] animate-pulse rounded-full shadow-[0_0_8px_#ff4a00]" />
          <div ref={coordsRef}>[0 x 0]</div>
        </div>
      </motion.div>
    </div>
  );
}
