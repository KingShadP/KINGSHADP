import { useState, lazy, Suspense } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { BootSequence } from './components/BootSequence';
import { CustomCursor } from './components/CustomCursor';

// Lazy load views
const HomeView = lazy(() => import('./components/home/HomeView').then(module => ({ default: module.HomeView })));
const AboutView = lazy(() => import('./components/pages/AboutView').then(module => ({ default: module.AboutView })));
const CollectionView = lazy(() => import('./components/pages/CollectionView').then(module => ({ default: module.CollectionView })));
const LookbookView = lazy(() => import('./components/pages/LookbookView').then(module => ({ default: module.LookbookView })));
const MusicView = lazy(() => import('./components/pages/MusicView').then(module => ({ default: module.MusicView })));
const AcquisitionView = lazy(() => import('./components/pages/AcquisitionView').then(module => ({ default: module.AcquisitionView })));

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [isBooting, setIsBooting] = useState(true);

  return (
    <>
      <CustomCursor />
      <AnimatePresence>
        {isBooting && <BootSequence onComplete={() => setIsBooting(false)} />}
      </AnimatePresence>

      <div className="w-full h-[100dvh] bg-[var(--color-ks-base)] overflow-hidden relative font-sans text-[var(--color-ks-text)]">
        
        {/* Background Ambience */}
        <div className="absolute inset-0 pointer-events-none z-0">
           <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-black opacity-[0.02] blur-[150px] rounded-full" />
           <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-black opacity-[0.02] blur-[150px] rounded-full" />
        </div>

        <Navigation activeView={activeView} setActiveView={setActiveView} />

        <main className="w-full h-full relative z-10 pt-20 md:pt-0">
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center font-serif text-[#C9A24A] tracking-[10px]">LOADING...</div>}>
            <AnimatePresence mode="wait">
              {!isBooting && activeView === 'home' && <HomeView key="home" setActiveView={setActiveView} />}
              {!isBooting && activeView === 'about' && <AboutView key="about" />}
              {!isBooting && activeView === 'collection' && <CollectionView key="collection" setActiveView={setActiveView} />}
              {!isBooting && activeView === 'lookbook' && <LookbookView key="lookbook" />}
              {!isBooting && activeView === 'music' && <MusicView key="music" />}
              {!isBooting && activeView === 'acquisition' && <AcquisitionView key="acquisition" />}
            </AnimatePresence>
          </Suspense>
        </main>

      </div>
    </>
  );
}
