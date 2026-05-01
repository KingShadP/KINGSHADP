import { useState, useEffect, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*()_+{}|[]<>';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  triggerOnHover?: boolean;
}

export function ScrambleText({ text, className, delay = 0, duration = 1500, triggerOnHover = false }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(true);
  const triggerCount = useRef(0);

  const startAnimation = (currentDelay: number) => {
    let startTime: number;
    let animationFrame: number;
    let hasStarted = false;
    triggerCount.current += 1;
    const currentTrigger = triggerCount.current;
    setIsAnimating(true);

    const animate = (timestamp: number) => {
      if (triggerCount.current !== currentTrigger) return; // Cancel if new trigger happened

      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed < currentDelay) {
        animationFrame = requestAnimationFrame(animate);
        return;
      }

      if (!hasStarted) {
        hasStarted = true;
        startTime = timestamp; // Reset start time for duration correlation
      }

      const activeElapsed = timestamp - startTime;
      const progress = Math.min(activeElapsed / duration, 1);
      
      const revealIndex = Math.floor(progress * text.length);

      let scrambled = '';
      for (let i = 0; i < text.length; i++) {
        if (i < revealIndex) {
          scrambled += text[i];
        } else if (text[i] === ' ') {
          scrambled += ' ';
        } else {
          scrambled += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(scrambled);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
        setIsAnimating(false);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  };

  useEffect(() => {
    const cancel = startAnimation(delay);
    return cancel;
  }, [text, delay, duration]);

  const handleMouseEnter = () => {
    if (triggerOnHover && !isAnimating) {
      startAnimation(0);
    }
  };

  return (
    <span className={className} onMouseEnter={handleMouseEnter}>
      {displayText}
    </span>
  );
}
