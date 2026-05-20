import { useState, useEffect, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*()_+{}|[]<>';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  triggerOnHover?: boolean;
  hoverText?: string;
}

export function ScrambleText({ text, className, delay = 0, duration = 1500, triggerOnHover = false, hoverText }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const triggerCount = useRef(0);

  const currentTargetText = isHovered && hoverText ? hoverText : text;

  const startAnimation = (currentDelay: number, targetText: string) => {
    let startTime: number;
    let animationFrame: number;
    let hasStarted = false;
    triggerCount.current += 1;
    const currentTrigger = triggerCount.current;
    setIsAnimating(true);

    const animate = (timestamp: number) => {
      if (triggerCount.current !== currentTrigger) return;

      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed < currentDelay) {
        animationFrame = requestAnimationFrame(animate);
        return;
      }

      if (!hasStarted) {
        hasStarted = true;
        startTime = timestamp;
      }

      const activeElapsed = timestamp - startTime;
      const progress = Math.min(activeElapsed / duration, 1);
      
      const revealIndex = Math.floor(progress * targetText.length);

      let scrambled = '';
      for (let i = 0; i < targetText.length; i++) {
        if (i < revealIndex) {
          scrambled += targetText[i];
        } else if (targetText[i] === ' ') {
          scrambled += ' ';
        } else {
          scrambled += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(scrambled);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayText(targetText);
        setIsAnimating(false);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  };

  useEffect(() => {
    const cancel = startAnimation(delay, text);
    return cancel;
  }, [text, delay, duration]); // Intentionally omitting hoverText to only run on mount and text prop change

  useEffect(() => {
    // Only run this effect on hover changes
    if (triggerCount.current > 0) { // skip first render if handled by above
        startAnimation(0, currentTargetText);
    }
  }, [isHovered, hoverText]);

  const handleMouseEnter = () => {
    if (hoverText) {
       setIsHovered(true);
    } else if (triggerOnHover && !isAnimating) {
       startAnimation(0, text);
    }
  };

  const handleMouseLeave = () => {
    if (hoverText) {
      setIsHovered(false);
    }
  };

  return (
    <span className={className} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {displayText}
    </span>
  );
}

