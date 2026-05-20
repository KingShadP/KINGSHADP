import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation({ activeView, setActiveView }: { activeView: string, setActiveView: (view: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { id: 'home', label: 'ENTERPRISE' },
    { id: 'about', label: 'VISION' },
    { id: 'collection', label: 'COLLECTIONS' },
    { id: 'acquisition', label: 'ACQUISITION' },
    { id: 'music', label: 'CAMPAIGNS' },
    { id: 'lookbook', label: 'FACILITIES' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8 mix-blend-difference pointer-events-none">
        <div className="flex justify-between items-center pointer-events-auto">
          {/* Logo */}
          <button 
            onClick={() => setActiveView('home')}
            className="text-white font-serif tracking-[10px] md:tracking-[18px] text-xl md:text-2xl uppercase focus:outline-none hover:text-[#C9A24A] transition-colors"
          >
            KINGSHADP
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-12 font-sans text-[10px] tracking-[4px] uppercase">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveView(link.id)}
                className={`hover:text-[#C9A24A] transition-colors relative group focus:outline-none ${activeView === link.id ? 'text-[#C9A24A]' : 'text-white'}`}
              >
                {link.label}
                <span className="absolute bottom-[-6px] left-0 right-0 h-[1px] bg-[#C9A24A] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </button>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white focus:outline-none p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-[var(--color-ks-base)]/95 backdrop-blur-xl flex flex-col items-center justify-center text-[var(--color-ks-text)]"
        >
          <button 
            className="absolute top-8 right-6 text-[var(--color-ks-text)] p-2"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-8 h-8" />
          </button>
          <nav className="flex flex-col gap-10 text-center font-serif text-2xl tracking-[8px] uppercase">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveView(link.id);
                  setIsOpen(false);
                }}
                className={`hover:opacity-50 transition-opacity ${activeView === link.id ? 'opacity-100 font-bold' : 'opacity-70'}`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </motion.div>
      )}
    </>
  );
}
