import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react';
import { ArrowRight, Activity, Thermometer, Radio, Fingerprint, Play, Pause, Rewind, FastForward } from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { ScrambleText } from './components/ScrambleText';
import { AudioPlayer } from './components/AudioPlayer';
import { ShadowConcierge } from './components/ShadowConcierge';
import { BootSequence } from './components/BootSequence';
import { AmbientMatrix } from './components/AmbientMatrix';
import { CyberHUD } from './components/CyberHUD';
import { MagneticButton } from './components/MagneticButton';
import { KineticText } from './components/KineticText';
import { GlitchText } from './components/GlitchText';
import { LazyVideo } from './components/LazyVideo';
import { InteractiveGlobe } from './components/InteractiveGlobe';
import { globalAudio } from './lib/audio';

const AcquisitionGrid = lazy(() => import('./components/AcquisitionGrid').then(module => ({ default: module.AcquisitionGrid })));
const ShopifyExport = lazy(() => import('./components/ShopifyExport').then(module => ({ default: module.ShopifyExport })));

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [activeView, setActiveView] = useState<'main' | 'assets' | 'shopify'>('main');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Global Audio State
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!globalAudio) return;
    const updateState = () => setIsPlaying(!globalAudio.paused);
    globalAudio.addEventListener('play', updateState);
    globalAudio.addEventListener('pause', updateState);
    updateState();
    return () => {
      globalAudio.removeEventListener('play', updateState);
      globalAudio.removeEventListener('pause', updateState);
    };
  }, []);

  const togglePlay = () => {
    if (!globalAudio) return;
    if (globalAudio.paused) globalAudio.play().catch(() => {});
    else globalAudio.pause();
  };

  const handleSeek = (direction: 'forward' | 'backward') => {
    if (!globalAudio) return;
    const newTime = globalAudio.currentTime + (direction === 'forward' ? 10 : -10);
    globalAudio.currentTime = Math.max(0, Math.min(newTime, globalAudio.duration || 0));
  };

  // Performance: Only load heavy video assets after boot sequence and on fast connections
  const [useVideo, setUseVideo] = useState(true);
  
  useEffect(() => {
    // Basic adaptive check: skip video on slow networks
    if ('connection' in navigator) {
      const conn = (navigator as any).connection;
      if (conn.saveData || (conn.effectiveType && ['2g', '3g'].includes(conn.effectiveType))) {
        setUseVideo(false);
      }
    }
  }, []);

  const videoSrc = (!isBooting && useVideo) ? "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-resort-in-the-mountains-41834-large.mp4" : undefined;
  const basePoster = "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2000&auto=format&fit=crop";
  const luxuryPoster = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2000&auto=format&fit=crop";

  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
    }
  }, []);

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 25, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 25, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [6, -6]);
  const rotateY = useTransform(smoothX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-6, 6]);

  const maskImage = useMotionTemplate`radial-gradient(1000px circle at ${smoothX}px ${smoothY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 40%)`;

  useEffect(() => {
    if (isTouch) return;
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY, isTouch]);

  return (
    <>
      <CustomCursor />
      
      <AnimatePresence>
        {isBooting && <BootSequence onComplete={() => setIsBooting(false)} />}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row h-[100dvh] bg-[#000000] overflow-hidden relative selection:bg-[#c6b89e]/30 font-sans text-white">
        
        {/* Core Atmospheric Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#020202]">
          <AmbientMatrix />
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: isBooting ? 0 : 0.6 }}
            transition={{ duration: 4 }}
            className="absolute inset-0 mix-blend-color-dodge z-10"
            style={{
              backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(198,184,158,0.1) 0%, transparent 60%)',
            }}
          />

          {/* Film Grain Noise Overlay */}
          <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-screen" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

          {/* Base Cinematic Image - Grayscale -> Changed to Ultra-Luxury Mountain Resort */}
          {videoSrc && (
            <LazyVideo 
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: isBooting ? 1.3 : 1.05, opacity: isBooting ? 0 : 0.15 }}
              transition={{ duration: 8, ease: "easeOut" }}
              src={videoSrc}
              poster={basePoster}
              onLoadedData={() => setVideoLoaded(true)}
              className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-overlay opacity-30 transition-opacity duration-1000"
            />
          )}

          {/* Lens Reveal Image - High Contrast Gold -> Changed to Luxury Asset Video */}
          {videoSrc && (
            <LazyVideo
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: isBooting ? 1.3 : 1.05, opacity: isBooting ? 0 : 0.35 }}
              transition={{ duration: 8, ease: "easeOut" }}
              style={{ WebkitMaskImage: maskImage, maskImage }}
              src={videoSrc}
              poster={luxuryPoster}
              className="absolute inset-0 w-full h-full object-cover mix-blend-screen sepia-[0.3] brightness-[0.9] contrast-[1.2] transition-opacity duration-1000"
            />
          )}

          {/* Experimental UI Grid Lines */}
          <div className="absolute inset-0 border-[0.5px] border-[#c6b89e]/[0.02] grid grid-cols-4 grid-rows-4 pointer-events-none mix-blend-screen z-20">
             {Array.from({length: 16}).map((_, i) => (
                <div key={i} className="border-[0.5px] border-[#c6b89e]/[0.02]" />
             ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-30 opacity-80" />
        </div>

        {/* Interstellar Structural HUD Elements */}
        <div className="absolute left-0 top-0 bottom-0 w-8 border-r border-[#c6b89e]/10 flex flex-col items-center justify-between py-12 pointer-events-none z-40 hidden md:flex mix-blend-screen">
          <div className="w-[1px] h-32 bg-gradient-to-b from-[#c6b89e]/80 to-transparent" />
          <div className="rotate-[-90deg] font-mono text-[7px] tracking-[8px] text-[#c6b89e]/50 uppercase whitespace-nowrap">
             Oribital alignment active
          </div>
          <div className="w-[1px] h-32 bg-gradient-to-t from-[#c6b89e]/80 to-transparent" />
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-8 border-l border-[#c6b89e]/10 flex flex-col items-center justify-between py-12 pointer-events-none z-40 hidden md:flex mix-blend-screen">
          <div className="w-1 h-1 bg-[#ff4a00] animate-pulse" />
          <div className="rotate-90 font-mono text-[7px] tracking-[8px] text-[#ff4a00]/80 uppercase whitespace-nowrap">
             "SYSTEMS_NOMINAL"
          </div>
          <div className="w-[1px] h-32 border-l border-dashed border-[#c6b89e]/40" />
        </div>

        <CyberHUD />

        {/* Global Nav / Perimeter HUD */}
        <header className="absolute top-0 left-0 right-0 p-6 md:p-12 z-50 flex justify-between items-start pointer-events-none mix-blend-difference">
          <div className="pointer-events-auto flex gap-4 md:gap-6 items-center">
            <div className="w-10 h-10 md:w-14 h-14 border border-[#c6b89e]/30 flex items-center justify-center relative overflow-hidden group cursor-pointer hover:bg-white/5 transition-colors">
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#c6b89e] shadow-[0_0_12px_#c6b89e] animate-[pulse_3s_ease-in-out_infinite]" />
              <div className="absolute inset-0 border border-[#c6b89e]/20 scale-150 group-hover:scale-100 transition-transform duration-500" />
            </div>
            <div>
              <h1 className="font-serif text-[#c6b89e] text-lg md:text-2xl tracking-[10px] md:tracking-[18px] uppercase m-0 leading-none">
                <ScrambleText text="KINGSHADP" triggerOnHover delay={100} duration={1200} />
              </h1>
              <div className="text-[7px] md:text-[8px] uppercase tracking-[4px] md:tracking-[6px] opacity-70 font-mono mt-2 md:mt-3 flex items-center gap-4 text-[#c6b89e]">
                <ScrambleText text="SECURE NEURAL UPLINK" delay={2000} duration={1000} />
              </div>
            </div>
          </div>
          
          {/* Mobile Menu Toggle */}
          <div className="md:hidden pointer-events-auto mt-2 flex gap-4 items-center">
            {/* Minimal Mobile Audio Controls */}
            <div className="flex gap-2 items-center bg-black/40 backdrop-blur-md border border-[#c6b89e]/30 px-3 py-1.5 h-full">
              <button onClick={togglePlay} className="text-[#c6b89e] focus:outline-none hover:text-white transition-colors" aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              </button>
              <div className="flex gap-1">
                <button onClick={() => handleSeek('backward')} className="text-[#c6b89e]/60 hover:text-white" aria-label="Rewind">
                   <Rewind className="w-3 h-3" />
                </button>
                <button onClick={() => handleSeek('forward')} className="text-[#c6b89e]/60 hover:text-white" aria-label="Forward">
                   <FastForward className="w-3 h-3" />
                </button>
              </div>
            </div>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#c6b89e] p-2 h-full border border-[#c6b89e]/30 uppercase font-mono text-[10px] tracking-[4px] bg-black/40 backdrop-blur-md flex items-center justify-center"
            >
              {isMobileMenuOpen ? '[ CLOSE ]' : '[ MENU ]'}
            </button>
          </div>
          
          <nav className="hidden md:flex gap-12 text-[9px] uppercase tracking-[6px] font-mono opacity-60 pointer-events-auto mt-2 items-center">
            {/* Global Playback Controls */}
            <div className="flex items-center gap-3 pr-8 border-r border-[#c6b89e]/20 mr-4 h-6">
              <button onClick={() => handleSeek('backward')} className="hover:text-[#c6b89e] transition-colors focus:outline-none" aria-label="Rewind">
                <Rewind className="w-3.5 h-3.5" />
              </button>
              <button onClick={togglePlay} className="hover:text-[#c6b89e] transition-colors focus:outline-none text-[#c6b89e]" aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
              <button onClick={() => handleSeek('forward')} className="hover:text-[#c6b89e] transition-colors focus:outline-none" aria-label="Forward">
                <FastForward className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {[
              { id: 'DOSSIER', hoverText: 'PROFILE', action: () => setActiveView('main') },
              { id: 'ASSETS', hoverText: 'GALLERY', action: () => setActiveView('assets') },
              { id: 'THEME EXPORT', hoverText: 'STORE', action: () => setActiveView('shopify') }
            ].map((item, index) => (
              <motion.button 
                key={item.id} 
                onClick={item.action} 
                aria-label={`Navigate to ${item.id}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="hover:text-[#c6b89e] transition-colors hover:opacity-100 pb-2 relative group flex flex-col items-end cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
              >
                <span className="text-[7px] opacity-30 absolute -top-4 -right-2">0{index + 1}</span>
                <ScrambleText text={item.id} hoverText={item.hoverText} delay={2500} duration={800} triggerOnHover />
                <span className="absolute bottom-0 right-0 w-0 h-[1px] bg-[#c6b89e] transition-all duration-500 group-hover:w-full" />
              </motion.button>
            ))}
          </nav>
        </header>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-24 left-0 right-0 bg-black/90 backdrop-blur-2xl z-[60] border-b border-[#c6b89e]/20 p-8 flex flex-col gap-6 md:hidden"
            >
              {[
                { id: 'DOSSIER', hoverText: 'PROFILE', action: () => { setActiveView('main'); setIsMobileMenuOpen(false); } },
                { id: 'ASSETS', hoverText: 'GALLERY', action: () => { setActiveView('assets'); setIsMobileMenuOpen(false); } },
                { id: 'THEME EXPORT', hoverText: 'STORE', action: () => { setActiveView('shopify'); setIsMobileMenuOpen(false); } }
              ].map((item, index) => (
                <button 
                  key={item.id}
                  onClick={item.action}
                  className="text-left font-mono text-[10px] tracking-[6px] text-white/60 hover:text-[#c6b89e] transition-colors py-4 border-b border-[#c6b89e]/10 flex justify-between items-center group relative"
                >
                  <ScrambleText text={item.id} hoverText={item.hoverText} triggerOnHover duration={500} />
                  <span className="text-[8px] opacity-30">0{index + 1}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Immersive Space */}
        <AnimatePresence mode="wait">
          {activeView === 'main' ? (
            <motion.main 
              key="main"
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="flex-1 relative z-10 w-full h-full flex flex-col justify-center px-6 md:px-24 overflow-y-auto md:overflow-visible py-32 md:py-0 select-none custom-scrollbar" style={isTouch ? undefined : { perspective: "1500px" }}
            >
              
              <motion.div 
                style={isTouch ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="flex flex-col xl:flex-row items-center justify-between w-full gap-20 max-w-[1800px] mt-24 mx-auto"
              >
                
                {/* The primary focal point - ultra premium typography */}
                <div className="flex-1 relative w-full max-w-5xl" style={isTouch ? undefined : { transform: "translateZ(60px)" }}>
                  <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: isBooting ? 0 : 1, x: isBooting ? -60 : 0 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  >
                    <div className="inline-flex items-center gap-4 md:gap-6 mb-8 md:mb-12 overflow-hidden relative group cursor-pointer border border-[#c6b89e]/20 px-4 md:px-6 py-2 md:py-3 hover:border-[#c6b89e]/60 transition-colors bg-black/40 backdrop-blur-md">
                       <div className="absolute inset-0 bg-[#c6b89e]/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
                       <Fingerprint className="w-4 h-4 md:w-5 md:h-5 text-[#c6b89e] relative z-10" />
                       <span className="text-[9px] md:text-[11px] font-mono uppercase tracking-[4px] md:tracking-[6px] text-[#c6b89e] relative z-10 pt-0.5 font-bold">
                         <ScrambleText text="CRITICAL RECOMMENDATION" delay={2000} duration={1000} />
                       </span>
                    </div>
                    
                    <motion.h2 
                      whileHover={{ scale: 1.01, originX: 0 }}
                      className="font-serif text-4xl sm:text-5xl md:text-8xl xl:text-[140px] font-normal leading-[0.85] tracking-tighter text-white mb-6 md:mb-10 drop-shadow-2xl mix-blend-screen overflow-hidden flex flex-col group cursor-pointer relative" 
                      style={isTouch ? undefined : { transform: "translateZ(40px)" }}
                    >
                      
                      {/* OFF-WHITE identity tag */}
                      <motion.div 
                         initial={{ opacity: 0, scale: 0.8 }}
                         animate={{ opacity: 1, scale: 1 }}
                         transition={{ delay: 3, type: 'spring' }}
                         className="absolute top-[-10px] md:top-[-30px] right-[5%] md:right-[20%] rotate-[12deg] bg-[#ff4a00] text-black font-sans font-bold text-[9px] md:text-[14px] px-2 md:px-3 py-1 uppercase tracking-[3px] md:tracking-[4px] z-50 pointer-events-none shadow-[0_10px_20px_rgba(255,74,0,0.3)] mix-blend-normal"
                      >
                         <GlitchText text='"IDENTITY"' />
                      </motion.div>
 
                      {isBooting ? '' : (
                        <>
                          <span className="block italic text-[#c6b89e] opacity-90"><ScrambleText text="The Obsidian" delay={2400} duration={2000} triggerOnHover /></span>
                          <span className="block ml-0 sm:ml-10 md:ml-20"><KineticText text="Partition." delay={2.8} /></span>
                        </>
                      )}
                    </motion.h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-[1.5fr_auto] gap-8 md:gap-16 border-t border-[#c6b89e]/30 pt-8 md:pt-12 mt-12 md:mt-16 max-w-4xl relative" style={isTouch ? undefined : { transform: "translateZ(20px)" }}>
                      <div className="absolute top-0 left-0 w-24 h-[1px] bg-[#c6b89e] shadow-[0_0_15px_rgba(198,184,158,0.8)]" />
                      
                      <p className="text-sm md:text-[17px] text-white/50 font-light leading-relaxed md:leading-[2] font-sans text-justify mix-blend-screen">
                        <span className="text-[#c6b89e] text-lg md:text-xl font-serif italic mr-2 float-left leading-none tracking-tight">"A</span> 
                        brutalist sanctuary carved from Aegean rock. Architecture stripped of pretense, designed solely for absolute sensory deprivation and psychological resonance. Algorithms confirm a 99.98% geometric match."
                      </p>
                      
                      <div className="flex flex-col justify-start gap-4 md:gap-5 shrink-0 min-w-0 md:min-w-[320px]">
                        <MagneticButton strength={60} className="w-full">
                          <motion.button 
                            onClick={() => setActiveView('assets')} 
                            aria-label="Initiate Deploy"
                            whileTap={{ scale: 0.97 }}
                            className="flex items-center justify-between gap-6 md:gap-12 px-6 md:px-10 py-4 md:py-6 bg-transparent border border-[#c6b89e] text-[#c6b89e] font-mono text-[9px] md:text-[10px] tracking-[4px] md:tracking-[6px] uppercase hover:bg-[#c6b89e] hover:text-black hover:shadow-[0_0_30px_rgba(198,184,158,0.3)] transition-all duration-500 relative overflow-hidden group w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
                          >
                            <span className="relative z-10 font-bold pt-0.5"><ScrambleText text="INITIATE DEPLOY" hoverText="CONTACT" delay={3000} duration={800} triggerOnHover /></span>
                            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 relative z-10 group-hover:translate-x-4 transition-transform duration-500" />
                          </motion.button>
                        </MagneticButton>
                        <motion.button 
                          aria-label="Reject proposal"
                          whileHover={{ letterSpacing: '8px' }}
                          whileTap={{ scale: 0.95 }}
                          className="text-[8px] md:text-[9px] font-mono tracking-[4px] md:tracking-[5px] uppercase text-white/30 hover:text-[#c6b89e] transition-all self-end mt-2 md:mt-4 duration-500 origin-right cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
                        >
                           [ REJECT PROPOSAL ]
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right Side HUD / Utilities */}
                <div className="hidden xl:flex w-[480px] shrink-0 flex-col gap-10 relative z-50">
                   {/* Minimalist Audio Interface Override */}
                   <motion.div 
                     initial={{ opacity: 0, x: 60 }}
                     animate={{ opacity: isBooting ? 0 : 1, x: isBooting ? 60 : 0 }}
                     transition={{ duration: 1.5, delay: 1 }}
                     className="h-[220px] bg-black/60 backdrop-blur-3xl border border-[#c6b89e]/20 relative overflow-hidden shadow-2xl"
                   >
                     <AudioPlayer />
                   </motion.div>

                   {/* Environmental Telemetry */}
                   <motion.div 
                     initial={{ opacity: 0, x: 60 }}
                     animate={{ opacity: isBooting ? 0 : 1, x: isBooting ? 60 : 0 }}
                     transition={{ duration: 1.5, delay: 1.2 }}
                     className="grid grid-cols-2 gap-10"
                   >
                     <motion.div 
                        whileHover={{ y: -5, borderColor: 'rgba(198,184,158,0.6)', scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-black/60 backdrop-blur-3xl border border-[#c6b89e]/20 p-8 flex flex-col relative overflow-hidden group transition-colors duration-500 cursor-pointer shadow-2xl"
                     >
                        <div className="absolute inset-0 bg-[#c6b89e]/10 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-700" />
                        <Thermometer className="w-5 h-5 text-[#c6b89e] absolute top-8 right-8 mix-blend-screen opacity-50 group-hover:opacity-100 transition-opacity" />
                        <div className="text-5xl font-serif text-white mb-6 mt-4 relative z-10 drop-shadow-lg group-hover:text-[#c6b89e] transition-colors">82°</div>
                        <div className="text-[9px] uppercase tracking-[5px] text-[#c6b89e]/80 font-mono mb-2 relative z-10">Sensory Payload</div>
                        <div className="text-[13px] text-white/50 font-sans font-light relative z-10">Aegean Sea, GR</div>
                     </motion.div>
                     <motion.div 
                        whileHover={{ y: -5, borderColor: 'rgba(198,184,158,0.6)', scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-black/60 backdrop-blur-3xl border border-[#c6b89e]/20 p-8 flex flex-col relative overflow-hidden group transition-colors duration-500 cursor-pointer shadow-2xl"
                     >
                        <div className="absolute inset-0 bg-[#c6b89e]/10 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-700" />
                        <Radio className="w-5 h-5 text-[#c6b89e] absolute top-8 right-8 mix-blend-screen opacity-50 group-hover:opacity-100 transition-opacity" />
                        <div className="flex items-center gap-4 mb-6 mt-6 relative z-10">
                           <span className="w-3 h-3 bg-[#c6b89e] animate-pulse shadow-[0_0_10px_#c6b89e]" />
                           <div className="text-[11px] font-mono uppercase tracking-[6px] text-white drop-shadow-lg pt-0.5">LIVE</div>
                        </div>
                        <div className="text-[9px] uppercase tracking-[5px] text-[#c6b89e]/80 font-mono mb-2 relative z-10">Neural Filter</div>
                        <div className="text-[13px] text-white/50 font-sans font-light relative z-10">Acoustic Void</div>
                     </motion.div>
                   </motion.div>

                   {/* Globe Module */}
                   <motion.div 
                     initial={{ opacity: 0, x: 60 }}
                     animate={{ opacity: isBooting ? 0 : 1, x: isBooting ? 60 : 0 }}
                     transition={{ duration: 1.5, delay: 1.4 }}
                     className="bg-black/60 backdrop-blur-3xl border border-[#c6b89e]/20 relative overflow-hidden shadow-2xl h-[400px] mb-32"
                   >
                     <div className="absolute top-6 left-6 z-10 flex items-center gap-4 pointer-events-none">
                       <span className="w-2 h-2 bg-[#ff4a00] animate-pulse shadow-[0_0_10px_#ff4a00]" />
                       <span className="text-[9px] uppercase tracking-[5px] text-[#c6b89e] font-mono">Global Routing</span>
                     </div>
                     <InteractiveGlobe />
                   </motion.div>
                </div>
              </motion.div>
            </motion.main>
          ) : activeView === 'assets' ? (
             <Suspense fallback={<div className="flex-1 flex items-center justify-center text-[#c6b89e]"><ScrambleText text="INITIALIZING..." /></div>}>
               <AcquisitionGrid key="assets" onClose={() => setActiveView('main')} />
             </Suspense>
          ) : activeView === 'shopify' ? (
             <Suspense fallback={<div className="flex-1 flex items-center justify-center text-[#c6b89e]"><ScrambleText text="INITIALIZING..." /></div>}>
               <ShopifyExport key="shopify" onClose={() => setActiveView('main')} />
             </Suspense>
          ) : null}
        </AnimatePresence>

        <ShadowConcierge />
      </div>
    </>
  );
}
