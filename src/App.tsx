import { useState, useEffect, ReactNode, ReactElement } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react';
import { ArrowRight, Activity, Thermometer, Radio, Fingerprint } from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { ScrambleText } from './components/ScrambleText';
import { AudioPlayer } from './components/AudioPlayer';
import { ShadowConcierge } from './components/ShadowConcierge';
import { BootSequence } from './components/BootSequence';
import { AmbientMatrix } from './components/AmbientMatrix';
import { CyberHUD } from './components/CyberHUD';
import { MagneticButton } from './components/MagneticButton';
import { KineticText } from './components/KineticText';
import { AcquisitionGrid } from './components/AcquisitionGrid';
import { GlitchText } from './components/GlitchText';
// Lightweight local fallback for customization store to avoid missing module error.
import React, { createContext, useContext } from 'react';

type CustomizationConfig = {
  cursorEnabled?: boolean;
  [key: string]: any;
};

const defaultConfig: { config: CustomizationConfig } = { config: { cursorEnabled: true } };

const CustomizationContext = createContext(defaultConfig);

export const CustomizationProviderComponent = ({ children }: { children: ReactNode }) => {
  return (
    <CustomizationContext.Provider value={defaultConfig}>
      {children}
    </CustomizationContext.Provider>
  );
};

const useCustomization = () => useContext(CustomizationContext);

const CustomizationProvider = CustomizationProviderComponent as (props: { children: ReactNode }) => ReactElement;

export default function App() {
  return (
    <CustomizationProvider>
      <AppShell />
    </CustomizationProvider>
  );
}

function AppShell() {
  const { config } = useCustomization();
  const [isBooting, setIsBooting] = useState(true);
  const [activeView, setActiveView] = useState<'main' | 'assets' | 'shopify'>('main');
  const [adminMode, setAdminMode] = useState(false);

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 25, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 25, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [6, -6]);
  const rotateY = useTransform(smoothX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-6, 6]);

  const maskImage = useMotionTemplate`radial-gradient(1000px circle at ${smoothX}px ${smoothY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 40%)`;

  const overlayOpacityClass = (() => {
    const opacityValue = Math.round(config.overlayOpacity * 100);
    const tailwindOpacitySteps = [0, 5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100];
    const closest = tailwindOpacitySteps.reduce((prev, curr) =>
      Math.abs(curr - opacityValue) < Math.abs(prev - opacityValue) ? curr : prev
    );
    return `opacity-${closest}`;
  })();

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'c') {
        setAdminMode((current) => !current);
      }
      if (adminMode && e.key === 'Escape') {
        setAdminMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [adminMode]);

  return (
    <>
      <CustomCursor />

      <AnimatePresence>
        {isBooting && <BootSequence onComplete={() => setIsBooting(false)} />}
      </AnimatePresence>

      {/* Component-scoped styles to avoid inline style usage */}
      <style>{`
        .film-grain-overlay {
          background-image: url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E");
        }
      `}</style>

      <div className="flex h-screen bg-[#000000] overflow-hidden relative selection:bg-[#c6b89e]/30 font-sans text-white">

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
          <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-screen film-grain-overlay" />

          {/* Base Cinematic Image - Grayscale -> Changed to Interstellar Video */}
          <motion.video
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: isBooting ? 1.3 : 1.05, opacity: isBooting ? 0 : 0.25 }}
            transition={{ duration: 8, ease: "easeOut" }}
            src={config.backgroundVideo}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-screen saturate-0"
          />

          {/* Lens Reveal Image - High Contrast Gold -> Changed to Video Lens */}
          <motion.video
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: isBooting ? 1.3 : 1.05, opacity: isBooting ? 0 : 0.6 }}
            transition={{ duration: 8, ease: "easeOut" }}
            style={{ WebkitMaskImage: maskImage, maskImage }}
            src={config.maskVideo}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover mix-blend-plus-lighter sepia-[0.8] saturate-[3] hue-rotate-[-10deg] contrast-[1.5]"
          />

          {/* Experimental UI Grid Lines */}
          <div className="absolute inset-0 border-[0.5px] border-[#c6b89e]/[0.02] grid grid-cols-4 grid-rows-4 pointer-events-none mix-blend-screen z-20">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-[#c6b89e]/[0.02]" />
            ))}
          </div>
          {/* overlayOpacity mapped to Tailwind opacity class to avoid inline styles */}
          <div
            className={
              `overlay-gradient absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-30 ` +
              ((): string => {
                const v = Math.max(0, Math.min(1, Number(config.overlayOpacity) || 0));
                // Tailwind supports opacity-0 ... opacity-100 by tens in most setups; map to nearest 10
                const pct = Math.round(v * 100 / 10) * 10;
                return `opacity-${pct}`;
              })()
            }
          />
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
        <header className="absolute top-0 left-0 right-0 p-8 md:p-12 z-50 flex justify-between items-start pointer-events-none mix-blend-difference">
          <div className="pointer-events-auto flex gap-6 items-center">
            <div className="w-14 h-14 border border-[#c6b89e]/30 flex items-center justify-center relative overflow-hidden group cursor-pointer hover:bg-white/5 transition-colors">
              <div className="w-2 h-2 bg-[#c6b89e] shadow-[0_0_12px_#c6b89e] animate-[pulse_3s_ease-in-out_infinite]" />
              <div className="absolute inset-0 border border-[#c6b89e]/20 scale-150 group-hover:scale-100 transition-transform duration-500" />
            </div>
            <div>
              <h1 className="font-serif text-[#c6b89e] text-2xl tracking-[18px] uppercase m-0 leading-none">
                <ScrambleText text="KINGSHADP" triggerOnHover delay={100} duration={1200} />
              </h1>
              <div className="text-[8px] uppercase tracking-[6px] opacity-70 font-mono mt-3 flex items-center gap-4 text-[#c6b89e]">
                <ScrambleText text="SECURE NEURAL UPLINK" delay={2000} duration={1000} />
              </div>
            </div>
          </div>

          <nav className="hidden md:flex gap-16 text-[9px] uppercase tracking-[6px] font-mono opacity-60 pointer-events-auto mt-2">
            {[
              { id: 'DOSSIER', action: () => setActiveView('main') },
              { id: 'ASSETS', action: () => setActiveView('assets') },
              { id: 'THEME EXPORT', action: () => setActiveView('shopify') }
            ].map((item, index) => (
              <button
                key={item.id}
                onClick={item.action}
                aria-label={`Navigate to ${item.id}`}
                className="hover:text-[#c6b89e] transition-colors hover:opacity-100 pb-2 relative group flex flex-col items-end cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
              >
                <span className="text-[7px] opacity-30 absolute -top-4 -right-2">0{index + 1}</span>
                <ScrambleText text={item.id} delay={2500} duration={1000} triggerOnHover />
                <span className="absolute bottom-0 right-0 w-0 h-[1px] bg-[#c6b89e] transition-all duration-500 group-hover:w-full" />
              </button>
            ))}
          </nav>
        </header>

        {/* Main Immersive Space */}
        <AnimatePresence mode="wait">
          {activeView === 'main' ? (
            <motion.main
              key="main"
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="flex-1 relative z-10 w-full h-full flex flex-col justify-center px-12 md:px-24 pointer-events-none" style={{ perspective: "1500px" }}
            >

              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="flex flex-col xl:flex-row items-center justify-between w-full gap-20 pointer-events-auto max-w-[1800px] mt-24 mx-auto"
              >

                {/* The primary focal point - ultra premium typography */}
                <div className="flex-1 relative max-w-5xl preserve-3d translate-z-60">
                  <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: isBooting ? 0 : 1, x: isBooting ? -60 : 0 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  >
                    <div className="inline-flex items-center gap-6 mb-12 overflow-hidden relative group cursor-pointer border border-[#c6b89e]/20 px-6 py-3 hover:border-[#c6b89e]/60 transition-colors bg-black/40 backdrop-blur-md">
                      <div className="absolute inset-0 bg-[#c6b89e]/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
                      <Fingerprint className="w-5 h-5 text-[#c6b89e] relative z-10" />
                      <span className="text-[11px] font-mono uppercase tracking-[6px] text-[#c6b89e] relative z-10 pt-0.5 font-bold">
                        <ScrambleText text="CRITICAL RECOMMENDATION" delay={2000} duration={1000} />
                      </span>
                    </div>

                    <h2 className="font-serif text-6xl md:text-8xl xl:text-[140px] font-normal leading-[0.85] tracking-tighter text-white mb-10 drop-shadow-2xl mix-blend-screen overflow-hidden flex flex-col group cursor-pointer relative">

                      {/* OFF-WHITE identity tag */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 3, type: 'spring' }}
                        className="absolute top-[-10px] md:top-[-30px] right-[10%] md:right-[20%] rotate-[12deg] bg-[#ff4a00] text-black font-sans font-bold text-[10px] md:text-[14px] px-3 py-1 uppercase tracking-[4px] z-50 pointer-events-none shadow-[0_10px_20px_rgba(255,74,0,0.3)] mix-blend-normal"
                      >
                        <GlitchText text='"IDENTITY"' />
                      </motion.div>

                      {isBooting ? '' : (
                        <>
                          <span className="block italic text-[#c6b89e] opacity-90"><ScrambleText text={config.heroTitle} delay={2400} duration={2000} triggerOnHover /></span>
                          <span className="block ml-0 md:ml-20"><KineticText text={config.heroSubtitle} delay={2.8} /></span>
                        </>
                      )}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-[1.5fr_auto] gap-16 border-t border-[#c6b89e]/30 pt-12 mt-16 max-w-4xl relative">
                      <div className="absolute top-0 left-0 w-24 h-[1px] bg-[#c6b89e] shadow-[0_0_15px_rgba(198,184,158,0.8)]" />

                      <p className="text-[15px] md:text-[17px] text-white/50 font-light leading-[2] font-sans text-justify mix-blend-screen">
                        <span className="text-[#c6b89e] text-xl font-serif italic mr-2 float-left leading-none tracking-tight">"A</span>
                        {config.heroDescription}
                      </p>

                      <div className="flex flex-col justify-start gap-5 shrink-0 min-w-[320px]">
                        <MagneticButton strength={60} className="w-full">
                          <button
                            onClick={() => setActiveView('assets')}
                            aria-label="Initiate Deploy"
                            className="flex items-center justify-between gap-12 px-10 py-6 bg-transparent border border-[#c6b89e] text-[#c6b89e] font-mono text-[10px] tracking-[6px] uppercase hover:bg-[#c6b89e] hover:text-black hover:shadow-[0_0_30px_rgba(198,184,158,0.3)] transition-all duration-500 relative overflow-hidden group w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
                          >
                            <span className="relative z-10 font-bold pt-0.5"><ScrambleText text={config.heroActionLabel} delay={3000} duration={800} /></span>
                            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-4 transition-transform duration-500" />
                          </button>
                        </MagneticButton>
                        <button
                          aria-label="Reject proposal"
                          className="text-[9px] font-mono tracking-[5px] uppercase text-white/30 hover:text-[#c6b89e] transition-colors self-end mt-4 hover:tracking-[8px] duration-500 origin-right cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c6b89e] focus:ring-offset-2 focus:ring-offset-black"
                        >
                          [ REJECT PROPOSAL ]
                        </button>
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
                    <AudioPlayer audioUrl={config.audioUrl} />
                  </motion.div>

                  {/* Environmental Telemetry */}
                  <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: isBooting ? 0 : 1, x: isBooting ? 60 : 0 }}
                    transition={{ duration: 1.5, delay: 1.2 }}
                    className="grid grid-cols-2 gap-10"
                  >
                    <div className="bg-black/60 backdrop-blur-3xl border border-[#c6b89e]/20 p-8 flex flex-col relative overflow-hidden group hover:border-[#c6b89e]/60 transition-colors duration-500 cursor-pointer shadow-2xl">
                      <div className="absolute inset-0 bg-[#c6b89e]/10 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-700" />
                      <Thermometer className="w-5 h-5 text-[#c6b89e] absolute top-8 right-8 mix-blend-screen opacity-50 group-hover:opacity-100 transition-opacity" />
                      <div className="text-5xl font-serif text-white mb-6 mt-4 relative z-10 drop-shadow-lg group-hover:text-[#c6b89e] transition-colors">82°</div>
                      <div className="text-[9px] uppercase tracking-[5px] text-[#c6b89e]/80 font-mono mb-2 relative z-10">Sensory Payload</div>
                      <div className="text-[13px] text-white/50 font-sans font-light relative z-10">Aegean Sea, GR</div>
                    </div>
                    <div className="bg-black/60 backdrop-blur-3xl border border-[#c6b89e]/20 p-8 flex flex-col relative overflow-hidden group hover:border-[#c6b89e]/60 transition-colors duration-500 cursor-pointer shadow-2xl">
                      <div className="absolute inset-0 bg-[#c6b89e]/10 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-700" />
                      <Radio className="w-5 h-5 text-[#c6b89e] absolute top-8 right-8 mix-blend-screen opacity-50 group-hover:opacity-100 transition-opacity" />
                      <div className="flex items-center gap-4 mb-6 mt-6 relative z-10">
                        <span className="w-3 h-3 bg-[#c6b89e] animate-pulse shadow-[0_0_10px_#c6b89e]" />
                        <div className="text-[11px] font-mono uppercase tracking-[6px] text-white drop-shadow-lg pt-0.5">LIVE</div>
                      </div>
                      <div className="text-[9px] uppercase tracking-[5px] text-[#c6b89e]/80 font-mono mb-2 relative z-10">Neural Filter</div>
                      <div className="text-[13px] text-white/50 font-sans font-light relative z-10">Acoustic Void</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.main>
          ) : activeView === 'assets' ? (
            <AcquisitionGrid key="assets" assets={config.assets} onClose={() => setActiveView('main')} />
          ) : null}
        </AnimatePresence>

        <ShadowConcierge />
      </div>
    </>
  );
}
