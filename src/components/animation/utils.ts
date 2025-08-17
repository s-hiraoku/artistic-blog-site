import { 
  AnimationLibrary, 
  AnimationType, 
  AestheticMode,
  JapaneseAestheticConfig,
  LibraryCapabilities 
} from './types';

// Japanese aesthetic timing configurations
export const japaneseAestheticConfigs: JapaneseAestheticConfig = {
  ma: {
    timing: 'golden-ratio',
    easing: 'cubic-bezier(0.618, 0, 0.382, 1)', // Based on golden ratio
    spacing: 1.618,
  },
  'wabi-sabi': {
    timing: 'imperfect',
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // Natural, imperfect curve
    imperfectionFactor: 0.1,
  },
  kanso: {
    timing: 'minimal',
    easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)', // Simple, direct
    complexityLevel: 'minimal',
  },
};

// Animation library capabilities and characteristics
export const libraryCapabilities: LibraryCapabilities = {
  'framer-motion': {
    strengths: ['gesture'],
    bundleSize: 52, // KB
    performance: 'high',
    accessibility: true,
  },
  gsap: {
    strengths: ['timeline'],
    bundleSize: 45, // KB
    performance: 'high',
    accessibility: false,
  },
  'react-spring': {
    strengths: ['physics'],
    bundleSize: 28, // KB
    performance: 'high',
    accessibility: true,
  },
  lottie: {
    strengths: ['vector'],
    bundleSize: 35, // KB
    performance: 'medium',
    accessibility: false,
  },
  'anime-js': {
    strengths: ['micro'],
    bundleSize: 15, // KB
    performance: 'high',
    accessibility: false,
  },
};

// Map animation types to optimal libraries
export const getOptimalLibrary = (animationType: AnimationType): AnimationLibrary => {
  const libraryMap: Record<AnimationType, AnimationLibrary> = {
    gesture: 'framer-motion',
    timeline: 'gsap',
    physics: 'react-spring',
    vector: 'lottie',
    micro: 'anime-js',
  };

  return libraryMap[animationType];
};

// Generate aesthetic-specific animation config
export const getAestheticConfig = (aesthetic: AestheticMode) => {
  return japaneseAestheticConfigs[aesthetic];
};

// Calculate total bundle size for enabled libraries
export const calculateBundleSize = (enabledLibraries: AnimationLibrary[]): number => {
  return enabledLibraries.reduce((total, library) => {
    return total + libraryCapabilities[library].bundleSize;
  }, 0);
};

// Performance optimization utilities
export const shouldUseReducedMotion = (
  prefersReducedMotion: boolean,
  performanceMode: string
): boolean => {
  return prefersReducedMotion || performanceMode === 'low';
};

// Generate CSS custom properties for Japanese aesthetics
export const generateAestheticCSSProperties = (aesthetic: AestheticMode) => {
  const config = japaneseAestheticConfigs[aesthetic];
  
  return {
    '--animation-easing': config.easing,
    '--animation-timing': config.timing,
    ...(aesthetic === 'ma' && {
      '--spacing-ratio': config.spacing.toString(),
    }),
    ...(aesthetic === 'wabi-sabi' && {
      '--imperfection-factor': config.imperfectionFactor.toString(),
    }),
    ...(aesthetic === 'kanso' && {
      '--complexity-level': config.complexityLevel,
    }),
  };
};

// Frame rate calculation utilities
export const calculateFPS = (frameCount: number, deltaTime: number): number => {
  return Math.round((frameCount * 1000) / deltaTime);
};

export const isPerformant = (fps: number, targetFPS: number, tolerance = 0.1): boolean => {
  return fps >= targetFPS * (1 - tolerance);
};