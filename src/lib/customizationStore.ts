// ...existing code...
import React, { createContext, useState, useContext, ReactNode } from 'react';


export const useCustomization = (): CustomizationContextValue => {
  const ctx = useContext(CustomizationContext);
  if (!ctx) throw new Error('useCustomization must be used within CustomizationProvider');
  return ctx;
};
// ...existing code...
export type AssetHistory = {
  year: string;
  val: string;
};

export type Asset = {
  id: string;
  name: string;
  specs: string;
  price: string;
  img: string;
  fullSpecs: string[];
  history: AssetHistory[];
};

export interface CustomizationConfig {
  backgroundVideo: string;
  maskVideo: string;
  overlayOpacity: number;
  audioUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroActionLabel: string;
  assets: Asset[];
}

const STORAGE_KEY = 'kingshadp.adminCustomization';

export const DEFAULT_CUSTOMIZATION_CONFIG: CustomizationConfig = {
  backgroundVideo: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4',
  maskVideo: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4',
  overlayOpacity: 0.6,
  audioUrl: '',
  heroTitle: 'The Obsidian',
  heroSubtitle: 'Partition.',
  heroDescription:
    'A brutalist sanctuary carved from Aegean rock. Architecture stripped of pretense, designed solely for absolute sensory deprivation and psychological resonance. Algorithms confirm a 99.98% geometric match.',
  heroActionLabel: 'INITIATE DEPLOY',
  assets: [
    {
      id: 'OBJ-01',
      name: '"STEALTH VESSEL"',
      specs: 'RADAR-ABSORBENT / 86M / HYBRID / CLASS 4',
      price: '€ 142.000.000',
      img: '1569085812234-fc03d368e592',
      fullSpecs: ['86M L.O.A.', 'Hybrid Propulsion', 'Radar-Absorbent Coating', 'Submersible Tender Bay', 'Class 4 EMP Shielding'],
      history: [
        { year: '2022', val: '€ 130.5M' },
        { year: '2024', val: '€ 138.0M' },
        { year: 'CURRENT', val: '€ 142.0M' }
      ]
    },
    {
      id: 'OBJ-02',
      name: '"TACTICAL AERO"',
      specs: 'G700 / COUNTERMEASURES / REFITTED',
      price: '€ 88.500.000',
      img: '1540962222-1f4cc06994fb',
      fullSpecs: ['Mach 0.925', 'Active Missile Countermeasures', 'Encrypted Comm Suite', 'Extended Range Tanks', 'Aural Signature Reduction'],
      history: [
        { year: '2021', val: '€ 75.0M' },
        { year: '2023', val: '€ 82.2M' },
        { year: 'CURRENT', val: '€ 88.5M' }
      ]
    },
    {
      id: 'OBJ-03',
      name: '"ISOLATION COMPOUND"',
      specs: 'AEGEAN / EMP-HARDENED / LEVEL 9',
      price: '€ 112.500.000',
      img: '1503387762-592deb58ef4e',
      fullSpecs: ['Geothermal Power', 'Seismic Isolation', '12m Concrete Shell', 'Automated Defense Perimeter', 'Self-Sustaining Biosphere'],
      history: [
        { year: '2019', val: '€ 95.0M' },
        { year: '2022', val: '€ 105.0M' },
        { year: 'CURRENT', val: '€ 112.5M' }
      ]
    },
    {
      id: 'OBJ-04',
      name: '"QUANTUM NODE"',
      specs: 'OFF-GRID / SUBMERGED / CRYPT-0',
      price: '€ 24.000.000',
      img: '1558494949-ef010cbdcc31',
      fullSpecs: ['1000 Qubit Processor', 'Liquid Helium Cooling', 'Deep-sea Fiber Tap', 'Kinetic Battery Backup', 'Crypt-0 Encrypted'],
      history: [
        { year: '2024', val: '€ 18.0M' },
        { year: '2025', val: '€ 21.0M' },
        { year: 'CURRENT', val: '€ 24.0M' }
      ]
    }
  ]
};

function loadCustomizationConfig(): CustomizationConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_CUSTOMIZATION_CONFIG;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...DEFAULT_CUSTOMIZATION_CONFIG, ...JSON.parse(stored) } as CustomizationConfig;
    }
  } catch {
    // ignore parse errors
  }

  return DEFAULT_CUSTOMIZATION_CONFIG;
}

function saveCustomizationConfig(config: CustomizationConfig) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage failures
  }
}

type CustomizationContextValue = {
  config: CustomizationConfig;
  setConfig: (config: CustomizationConfig) => void;
  resetConfig: () => void;
};

const CustomizationContext = createContext<CustomizationContextValue | undefined>(undefined);

export function CustomizationProvider({ children }: { children: ReactNode }) {
  const [config, setConfigState] = useState<CustomizationConfig>(DEFAULT_CUSTOMIZATION_CONFIG);

  useEffect(() => {
    setConfigState(loadCustomizationConfig());
  }, []);

  useEffect(() => {
    saveCustomizationConfig(config);
  }, [config]);

  const setConfig = (value: CustomizationConfig) => {
    setConfigState(value);
  };

  const resetConfig = () => setConfigState(DEFAULT_CUSTOMIZATION_CONFIG);

 function useCustomization() {
  const context = useContext(CustomizationContext);
  if (!context) {
    throw new Error('useCustomization must be used within CustomizationProvider');
  }
  return context;
}}
