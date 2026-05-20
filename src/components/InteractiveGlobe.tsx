import { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';

// Generate some sample geopolitical / flight connection data
const N = 40;
const arcsData = [...Array(N).keys()].map(() => ({
  startLat: (Math.random() - 0.5) * 180,
  startLng: (Math.random() - 0.5) * 360,
  endLat: (Math.random() - 0.5) * 180,
  endLng: (Math.random() - 0.5) * 360,
  color: [['#ff4a00', '#c6b89e'][Math.round(Math.random())], ['#ff4a00', '#c6b89e'][Math.round(Math.random())]]
}));

export function InteractiveGlobe() {
  const globeEl = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (globalThis.window) {
      const handleResize = () => {
        if (containerRef.current) {
          const { clientWidth, clientHeight } = containerRef.current;
          setDimensions({ width: clientWidth, height: clientHeight });
        }
      };

      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  useEffect(() => {
    if (globeEl.current) {
      // Auto-rotate and configure controls
      const controls = (globeEl.current as any).controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
      controls.enableZoom = false; // Disable zoom to prevent scrolling issues
    }
  }, [globeEl.current, dimensions]); // Re-attach controls on resize

  if (dimensions.width === 0 || dimensions.height === 0) {
    return <div ref={containerRef} className="w-full h-full min-h-[400px] flex items-center justify-center text-[#c6b89e] opacity-40 uppercase font-mono text-xs tracking-widest">[ INITIALIZING GLOBE ]</div>;
  }

  // To prevent the globe from capturing all scroll events on mobile, 
  // we add a wrapper that requires explicit interaction to activate pointer events
  return (
    <div 
      ref={containerRef} 
      className="w-full h-full min-h-[400px] flex items-center justify-center mix-blend-screen transition-opacity duration-1000 relative"
      onMouseEnter={() => setIsHovered(true)}
      onClick={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 z-20 flex items-center justify-center md:hidden pointer-events-none transition-opacity duration-500" style={{ opacity: isHovered ? 0 : 1 }}>
        <div className="bg-black/80 backdrop-blur-sm border border-[#c6b89e]/30 px-4 py-2 font-mono text-[9px] uppercase tracking-widest text-[#c6b89e]">
          [ TAP TO INTERACT ]
        </div>
      </div>
      <div className="w-full h-full cursor-move" style={{ pointerEvents: isHovered ? 'auto' : 'none' }}>
        <Globe
          ref={globeEl}
          width={dimensions.width}
          height={dimensions.height}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-water.png"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundColor="rgba(0,0,0,0)"
          showAtmosphere={true}
          atmosphereColor="#ff4a00"
          atmosphereAltitude={0.2}
          arcsData={arcsData}
          arcColor="color"
          arcDashLength={0.4}
          arcDashGap={0.2}
          arcDashAnimateTime={2000}
          arcsTransitionDuration={0}
        />
      </div>
    </div>
  );
}
