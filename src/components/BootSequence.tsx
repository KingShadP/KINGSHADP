import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    
    const timeouts: NodeJS.Timeout[] = [];
    
    const incrementProgress = () => {
      const remaining = 100 - currentProgress;
      const increment = Math.max(1, Math.random() * (remaining / 3));
      
      currentProgress += increment;
      if (currentProgress > 98) {
        currentProgress = 100;
        setProgress(100);
        
        const tFade = setTimeout(() => {
          setIsFadingOut(true);
        }, 500);
        
        const tComplete = setTimeout(() => {
          onComplete();
        }, 2000); 
        
        timeouts.push(tFade, tComplete);
        return;
      }
      
      setProgress(currentProgress);
      const nextDelay = currentProgress < 30 ? 50 : 
                        currentProgress < 70 ? 150 + Math.random() * 200 :
                        300 + Math.random() * 500;
      
      const timeout = setTimeout(incrementProgress, nextDelay);
      timeouts.push(timeout);
    };

    const initialDelay = setTimeout(incrementProgress, 500);
    timeouts.push(initialDelay);

    return () => {
      timeouts.forEach(t => clearTimeout(t));
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
          className="fixed inset-0 z-[99999] bg-[var(--color-ks-base)] flex flex-col justify-center items-center pointer-events-none"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="mb-12 flex flex-col items-center"
          >
            <h1 className="font-serif text-[var(--color-ks-text)] text-3xl md:text-5xl tracking-[15px] md:tracking-[25px] uppercase ml-[15px] md:ml-[25px] text-center mb-6 relative">
              <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-sm text-[var(--color-ks-accent-dark)] tracking-[10px] whitespace-nowrap">EXECUTIVE PROTOCOL</span>
              KINGSHADP
            </h1>
            <motion.div 
              className="font-sans text-[9px] tracking-[6px] text-[var(--color-ks-accent-dark)] uppercase"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              {progress < 30 ? "ESTABLISHING SECURE CONNECTION..." : progress < 70 ? "VERIFYING EXECUTIVE CREDENTIALS..." : progress < 90 ? "GRANTING BOARDROOM ACCESS..." : "WELCOME."}
            </motion.div>
          </motion.div>

          {/* Minimalist Progress Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="w-[180px] md:w-[240px] h-[1px] bg-black/10 overflow-hidden relative"
          >
            <motion.div 
              className="h-full bg-black shadow-lg"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.2 }}
            />
          </motion.div>

          {/* Cinematic subtle glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_0%,transparent_60%)] pointer-events-none" />
          
        </motion.div>
      )}
    </AnimatePresence>
  );
}
