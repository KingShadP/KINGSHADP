import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function GlitchText({ text, className }: { text: string; className?: string }) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const triggerGlitch = () => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200 + Math.random() * 300);
    };

    const intervalId = setInterval(() => {
      if (Math.random() > 0.7) {
        triggerGlitch();
      }
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className={cn("relative inline-block", className)}>
      <span className={cn("relative z-10", isGlitching ? "opacity-0" : "opacity-100")}>{text}</span>
      
      {isGlitching && (
        <>
          <motion.span 
            className="absolute top-0 left-[-2px] text-[#ff4a00] z-20 overflow-hidden mix-blend-screen"
            animate={{ x: [0, -4, 2, -1, 0], opacity: [1, 0.8, 1, 0.9, 1] }}
            transition={{ duration: 0.2, ease: "linear" }}
            style={{ clipPath: `inset(${Math.random() * 60}% 0 ${Math.random() * 40}% 0)` }}
          >
            {text}
          </motion.span>
          <motion.span 
            className="absolute top-0 left-[2px] text-[#c6b89e] z-0 overflow-hidden mix-blend-screen"
            animate={{ x: [0, 4, -2, 1, 0], opacity: [1, 0.7, 1, 0.8, 1] }}
            transition={{ duration: 0.2, ease: "linear" }}
            style={{ clipPath: `inset(${Math.random() * 40}% 0 ${Math.random() * 60}% 0)` }}
          >
            {text}
          </motion.span>
        </>
      )}
    </div>
  );
}
