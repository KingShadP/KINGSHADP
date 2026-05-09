import { motion } from 'motion/react';

export function AboutView() {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="w-full min-h-[100dvh] pt-32 px-6 md:px-24 bg-[var(--color-ks-base)] text-center text-[var(--color-ks-text)] flex flex-col items-center">
      <h1 className="font-serif text-5xl md:text-8xl mb-8">THE VISION</h1>
      <p className="font-sans text-xl md:text-3xl font-light text-black/80 max-w-4xl leading-relaxed italic mb-20 border-l-4 border-black/20 pl-8 py-2">
        "We engineer distinction for the architects of industry. True luxury isn't purchased; it's commanded. Excellence is the only acceptable standard."
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 max-w-7xl w-full text-left mb-32 relative">
        <div className="bg-white p-10 border border-black/5 hover:border-black/20 transition-colors duration-700 shadow-sm relative group hover:bg-[var(--color-ks-base)]">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-black to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
          <h2 className="font-sans text-[14px] font-bold tracking-[8px] uppercase text-[var(--color-ks-accent-dark)] mb-6 border-b border-black/10 pb-4">01 // The Doctrine</h2>
          <p className="text-black/60 font-sans leading-loose text-lg">We do not manufacture clothing. We manufacture authority. Garments that impose presence rather than request it.</p>
        </div>
        <div className="bg-white p-10 border border-black/5 hover:border-black/20 transition-colors duration-700 shadow-sm relative group hover:bg-[var(--color-ks-base)]">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-black to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
          <h2 className="font-sans text-[14px] font-bold tracking-[8px] uppercase text-[var(--color-ks-accent-dark)] mb-6 border-b border-black/10 pb-4">02 // The Execution</h2>
          <p className="text-black/60 font-sans leading-loose text-lg">Acquisition requires capital that renders standard luxury obsolete. Excellence is an investment, not an expense.</p>
        </div>
        <div className="bg-white p-10 border border-black/5 hover:border-black/20 transition-colors duration-700 shadow-sm relative group hover:bg-[var(--color-ks-base)]">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-black to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
          <h2 className="font-sans text-[14px] font-bold tracking-[8px] uppercase text-[var(--color-ks-accent-dark)] mb-6 border-b border-black/10 pb-4">03 // The Architecture</h2>
          <p className="text-black/60 font-sans leading-loose text-lg">Materials structured for absolute supremacy. Woven to withstand boardroom pressure and international travel seamlessly.</p>
        </div>
        <div className="bg-white p-10 border border-black/5 hover:border-black/20 transition-colors duration-700 shadow-sm relative group hover:bg-[var(--color-ks-base)]">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-black to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
          <h2 className="font-sans text-[14px] font-bold tracking-[8px] uppercase text-[var(--color-ks-accent-dark)] mb-6 border-b border-black/10 pb-4">04 // The Ascension</h2>
          <p className="text-black/60 font-sans leading-loose text-lg">You do not enter a room; you dictate its terms. Your presence is no longer an event—it is an executive directive.</p>
        </div>
      </div>
    </motion.div>
  );
}
