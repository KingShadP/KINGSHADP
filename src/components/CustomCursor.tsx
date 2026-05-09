import { useState, useEffect, useRef } from 'react';
import { motion, useSpring } from 'motion/react';
import { cn } from '../lib/utils';

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  
  const coordsRef = useRef<HTMLDivElement>(null);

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
          coordsRef.current.textContent = `X: ${Math.round(latestX)} Y: ${Math.round(outerSpringY.get())}`;
        }
      });
      return () => unsubscribe();
    }
  }, [outerSpringX, outerSpringY, isTouch]);

  useEffect(() => {
    if (isTouch) return;

    const updateMousePosition = (e: MouseEvent) => {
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
      {/* Horizontal Tracking Line */}
      <motion.div
        className="fixed top-0 left-0 w-[100vw] h-[1px] pointer-events-none z-[9999]"
        style={{ y: outerSpringY }}
      >
        <div className={cn(
          "w-full h-full transition-colors duration-300",
          isHovering ? "bg-black/40" : "bg-black/10"
        )} />
      </motion.div>

      {/* Vertical Tracking Line */}
      <motion.div
        className="fixed top-0 left-0 w-[1px] h-[100dvh] pointer-events-none z-[9999]"
        style={{ x: outerSpringX }}
      >
        <div className={cn(
          "w-full h-full transition-colors duration-300",
          isHovering ? "bg-black/40" : "bg-black/10"
        )} />
      </motion.div>

      {/* Coordinate Data */}
      <motion.div
        className="fixed top-8 left-6 font-mono text-[9px] uppercase tracking-[3px] pointer-events-none"
        style={{ x: outerSpringX, y: outerSpringY }}
      >
        <div className="flex flex-col gap-1 text-black/40 mix-blend-multiply">
          <div ref={coordsRef}>X: 0 Y: 0</div>
          {isHovering && <div className="text-black/80 font-bold">TARGET LOCKED</div>}
        </div>
      </motion.div>
    </div>
  );
}
