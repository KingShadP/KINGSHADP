import { useState, useRef, useEffect } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface LazyVideoProps extends Omit<HTMLMotionProps<"video">, "src"> {
  src: string;
  poster?: string;
  autoPlay?: boolean;
}

export function LazyVideo({ src, poster, autoPlay = true, ...props }: LazyVideoProps) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    
    // Fallback for browsers that don't support IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setShouldLoad(true);
        observer.disconnect();
      }
    }, { threshold: 0, rootMargin: '200px' });

    observer.observe(videoRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoad && autoPlay && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      
      const attemptPlay = () => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {
            // Silently catch autoplay restrictions
          });
        }
      };

      if (videoRef.current.readyState >= 3) {
        attemptPlay();
      } else {
        videoRef.current.addEventListener('canplay', attemptPlay, { once: true });
      }
    }
  }, [shouldLoad, autoPlay, src]);

  return (
    <motion.video
      ref={videoRef}
      poster={poster}
      src={shouldLoad ? src : undefined}
      {...props}
      playsInline
      muted
      loop
      autoPlay={autoPlay}
      onCanPlay={() => {
        if (autoPlay && videoRef.current) {
          videoRef.current.play().catch(() => {});
        }
      }}
    />
  );
}
