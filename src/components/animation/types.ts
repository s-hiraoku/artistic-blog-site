// Animation library types and enums

export type AnimationLibrary = 
  | 'framer-motion'
  | 'gsap'
  | 'react-spring'
  | 'lottie'
  | 'anime-js';

export type AnimationType = 
  | 'gesture'
  | 'timeline'
  | 'physics'
  | 'vector'
  | 'micro';

export type AestheticMode = 
  | 'ma'
  | 'wabi-sabi'
  | 'kanso';

export type PerformanceMode = 
  | 'high'
  | 'medium'
  | 'low';

export interface JapaneseAestheticConfig {
  ma: {
    timing: string;
    easing: string;
    spacing: number;
  };
  'wabi-sabi': {
    timing: string;
    easing: string;
    imperfectionFactor: number;
  };
  kanso: {
    timing: string;
    easing: string;
    complexityLevel: string;
  };
}

export interface LibraryCapabilities {
  [key: string]: {
    strengths: AnimationType[];
    bundleSize: number;
    performance: 'high' | 'medium' | 'low';
    accessibility: boolean;
  };
}

export interface AnimationConfig {
  library: AnimationLibrary;
  aesthetic: AestheticMode;
  performance: PerformanceMode;
  reducedMotion: boolean;
}