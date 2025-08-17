/**
 * Unified Japanese Aesthetic Configuration
 * 
 * This module consolidates all Japanese aesthetic principles (Ma, Wabi-sabi, Kanso)
 * into a centralized configuration system that maintains cultural authenticity
 * while providing consistency across all animation libraries.
 * 
 * Cultural Principles:
 * - Ma (間): Space, pause, interval - emphasizes the importance of negative space and timing
 * - Wabi-sabi (侘寂): Beauty of imperfection and impermanence - natural variations and aging
 * - Kanso (簡素): Simplicity and elimination of clutter - essential elements only
 */

import { AestheticMode } from './types';

export interface UnifiedAestheticConfig {
  // Core timing configuration
  timing: {
    duration: number;
    easing: string;
    stagger?: number;
  };
  
  // Spacing configuration (Ma principle)
  spacing: {
    factor: number;
    rhythm: number;
    pause: number;
  };
  
  // Imperfection configuration (Wabi-sabi principle)
  imperfection: {
    factor: number;
    variance: number;
    naturalness: number;
  };
  
  // Simplicity configuration (Kanso principle)
  simplicity: {
    complexity: 'minimal' | 'moderate' | 'rich';
    elements: 'essential' | 'curated' | 'abundant';
    transitions: 'direct' | 'nuanced' | 'elaborate';
  };
  
  // Cultural authenticity metadata
  cultural: {
    authenticity: 'high' | 'medium' | 'adapted';
    source: string;
    description: string;
  };
}

export interface SeasonalAestheticConfig {
  energy: number;
  temperament: string;
  easing: string;
  colors: {
    primary: string[];
    accent: string[];
    neutral: string[];
  };
  timing: {
    multiplier: number;
    emphasis: 'quick' | 'flowing' | 'deliberate' | 'gentle';
  };
}

/**
 * Core Japanese Aesthetic Configurations
 * Based on authentic cultural principles and timing patterns
 */
export const JAPANESE_AESTHETIC_CONFIGS: Record<AestheticMode, UnifiedAestheticConfig> = {
  ma: {
    timing: {
      duration: 1.618, // Golden ratio - fundamental to Ma spacing
      easing: 'cubic-bezier(0.618, 0, 0.382, 1)', // Golden ratio easing
      stagger: 0.618, // Staggered timing based on golden ratio
    },
    spacing: {
      factor: 1.618, // Golden ratio spacing
      rhythm: 2.618, // Extended golden ratio for larger pauses
      pause: 1.0, // Natural pause duration
    },
    imperfection: {
      factor: 0.05, // Minimal imperfection - Ma emphasizes precision
      variance: 0.03, // Low variance for consistent spacing
      naturalness: 0.7, // Moderate naturalness
    },
    simplicity: {
      complexity: 'moderate',
      elements: 'curated',
      transitions: 'nuanced',
    },
    cultural: {
      authenticity: 'high',
      source: 'Traditional Ma (間) spacing principles',
      description: 'Emphasizes meaningful pauses and negative space in animations',
    },
  },
  
  'wabi-sabi': {
    timing: {
      duration: 2.4, // Slower, contemplative timing
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)', // Organic, natural easing
      stagger: 0.3, // Natural variation in staggering
    },
    spacing: {
      factor: 1.4, // Irregular spacing factor
      rhythm: 1.8, // Natural rhythm variations
      pause: 1.5, // Extended pauses for contemplation
    },
    imperfection: {
      factor: 0.15, // Higher imperfection - core to wabi-sabi
      variance: 0.2, // High variance for natural irregularity
      naturalness: 0.95, // Maximum naturalness
    },
    simplicity: {
      complexity: 'rich',
      elements: 'abundant',
      transitions: 'elaborate',
    },
    cultural: {
      authenticity: 'high',
      source: 'Traditional Wabi-sabi (侘寂) aesthetic philosophy',
      description: 'Celebrates imperfection, impermanence, and natural aging',
    },
  },
  
  kanso: {
    timing: {
      duration: 0.6, // Quick, efficient timing
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)', // Clean, efficient easing
      stagger: 0.1, // Minimal staggering
    },
    spacing: {
      factor: 1.0, // Simple, uniform spacing
      rhythm: 1.2, // Regular, predictable rhythm
      pause: 0.5, // Minimal pauses
    },
    imperfection: {
      factor: 0.01, // Minimal imperfection - emphasizes precision
      variance: 0.02, // Very low variance for consistency
      naturalness: 0.3, // Lower naturalness for precision
    },
    simplicity: {
      complexity: 'minimal',
      elements: 'essential',
      transitions: 'direct',
    },
    cultural: {
      authenticity: 'high',
      source: 'Traditional Kanso (簡素) minimalism principles',
      description: 'Eliminates excess, focuses on essential elements only',
    },
  },
};

/**
 * Seasonal Aesthetic Configurations
 * Based on traditional Japanese seasonal awareness (四季感)
 */
export const SEASONAL_AESTHETIC_CONFIGS: Record<string, SeasonalAestheticConfig> = {
  spring: {
    energy: 0.8,
    temperament: 'awakening',
    easing: 'spring',
    colors: {
      primary: ['#FFB7C5', '#98FB98', '#F0E68C'], // Sakura pink, fresh green, soft yellow
      accent: ['#FF69B4', '#32CD32'], // Vibrant pink, lime green
      neutral: ['#F5F5DC', '#E6E6FA'], // Beige, lavender
    },
    timing: {
      multiplier: 1.2,
      emphasis: 'flowing',
    },
  },
  
  summer: {
    energy: 0.9,
    temperament: 'vibrant',
    easing: 'flowing',
    colors: {
      primary: ['#87CEEB', '#98FB98', '#FFD700'], // Sky blue, green, gold
      accent: ['#FF6347', '#32CD32'], // Tomato, lime green
      neutral: ['#F0F8FF', '#E0FFFF'], // Alice blue, light cyan
    },
    timing: {
      multiplier: 0.9,
      emphasis: 'quick',
    },
  },
  
  autumn: {
    energy: 0.6,
    temperament: 'contemplative',
    easing: 'settling',
    colors: {
      primary: ['#D2691E', '#CD853F', '#B22222'], // Chocolate, sandy brown, firebrick
      accent: ['#FF8C00', '#DC143C'], // Dark orange, crimson
      neutral: ['#F5DEB3', '#DDD4C0'], // Wheat, warm gray
    },
    timing: {
      multiplier: 1.4,
      emphasis: 'deliberate',
    },
  },
  
  winter: {
    energy: 0.4,
    temperament: 'serene',
    easing: 'crisp',
    colors: {
      primary: ['#F0F8FF', '#E6E6FA', '#B0C4DE'], // Alice blue, lavender, light steel blue
      accent: ['#4682B4', '#2F4F4F'], // Steel blue, dark slate gray
      neutral: ['#F8F8FF', '#E5E5E5'], // Ghost white, light gray
    },
    timing: {
      multiplier: 1.6,
      emphasis: 'gentle',
    },
  },
};

/**
 * Library-specific Aesthetic Adaptations
 * Maintains cultural authenticity while adapting to each animation library's strengths
 */
export const LIBRARY_AESTHETIC_ADAPTATIONS = {
  'framer-motion': {
    ma: {
      // Framer Motion excels at layout animations - emphasize spatial relationships
      layoutId: true,
      sharedLayout: true,
      gestureWeight: 0.618, // Golden ratio for gesture responsiveness
    },
    'wabi-sabi': {
      // Emphasize organic gestures and natural imperfection
      gestureVariance: 0.15,
      organicDrag: true,
      imperfectionInGestures: true,
    },
    kanso: {
      // Minimal, efficient animations
      reduceMotionComplexity: true,
      essentialAnimationsOnly: true,
      fastTransitions: true,
    },
  },
  
  'react-spring': {
    ma: {
      // Spring physics with golden ratio tension/friction
      tension: 100,
      friction: Math.round(100 / 1.618), // Golden ratio derived friction
      precision: 0.01,
    },
    'wabi-sabi': {
      // Natural, organic spring physics
      tension: 150,
      friction: 25,
      wobbliness: 0.15,
      naturalVariation: true,
    },
    kanso: {
      // Efficient, precise spring physics
      tension: 200,
      friction: 30,
      precision: 0.1,
      dampening: 'quick',
    },
  },
  
  gsap: {
    ma: {
      // Timeline-based animations with golden ratio staggering
      stagger: 0.618,
      timelineComplexity: 'moderate',
      goldenRatioKeyframes: true,
    },
    'wabi-sabi': {
      // Complex, natural timeline variations
      stagger: { amount: 0.3, from: 'random' },
      timelineComplexity: 'complex',
      organicKeyframes: true,
    },
    kanso: {
      // Simple, direct timeline animations
      stagger: 0.1,
      timelineComplexity: 'simple',
      linearProgression: true,
    },
  },
  
  lottie: {
    ma: {
      // Vector animations with meaningful pauses
      pauseFrames: true,
      goldenRatioTiming: true,
      spatialEasing: true,
    },
    'wabi-sabi': {
      // Organic vector variations
      frameVariation: 0.15,
      organicPaths: true,
      imperfectLoops: true,
    },
    kanso: {
      // Clean, minimal vector animations
      cleanPaths: true,
      minimalFrames: true,
      efficientPlayback: true,
    },
  },
  
  'anime-js': {
    ma: {
      // Micro-interactions with golden ratio timing
      microStagger: 0.618,
      subtleEmphasis: true,
      pauseBetweenActions: true,
    },
    'wabi-sabi': {
      // Natural micro-variations
      microVariation: 0.1,
      organicMicroMotion: true,
      subtleImperfection: true,
    },
    kanso: {
      // Minimal, precise micro-interactions
      microPrecision: true,
      essentialMicroMotion: true,
      cleanMicroTransitions: true,
    },
  },
};

/**
 * Cultural Authenticity Validation Rules
 */
export const CULTURAL_AUTHENTICITY_RULES = {
  ma: {
    minimumDuration: 1.0, // Ma requires meaningful pauses
    requiredPauses: true,
    goldenRatioTolerance: 0.2, // 20% tolerance around golden ratio
    spatialRelationships: true,
  },
  'wabi-sabi': {
    minimumImperfection: 0.05,
    requiredVariation: true,
    naturalTiming: true,
    organicProgression: true,
  },
  kanso: {
    maximumComplexity: 'minimal',
    requiredEssentialElements: true,
    directProgression: true,
    efficientTiming: true,
  },
};

/**
 * Utility Functions for Aesthetic Configuration
 */

/**
 * Get unified aesthetic configuration for a specific mode
 */
export function getUnifiedAestheticConfig(mode: AestheticMode): UnifiedAestheticConfig {
  const config = JAPANESE_AESTHETIC_CONFIGS[mode];
  if (!config) {
    throw new Error(`Invalid aesthetic mode: ${mode}`);
  }
  // Return deep copy to prevent mutations
  return {
    timing: { ...config.timing },
    spacing: { ...config.spacing },
    imperfection: { ...config.imperfection },
    simplicity: { ...config.simplicity },
    cultural: { ...config.cultural },
  };
}

/**
 * Get seasonal configuration for a specific season
 */
export function getSeasonalConfig(season: string): SeasonalAestheticConfig {
  const config = SEASONAL_AESTHETIC_CONFIGS[season];
  if (!config) {
    throw new Error(`Invalid season: ${season}`);
  }
  // Return deep copy to prevent mutations
  return {
    energy: config.energy,
    temperament: config.temperament,
    easing: config.easing,
    colors: {
      primary: [...config.colors.primary],
      accent: [...config.colors.accent],
      neutral: [...config.colors.neutral],
    },
    timing: { ...config.timing },
  };
}

/**
 * Get library-specific adaptations for an aesthetic mode and animation library
 */
export function getLibraryAdaptation(library: string, mode: AestheticMode): any {
  const libraryConfig = LIBRARY_AESTHETIC_ADAPTATIONS[library as keyof typeof LIBRARY_AESTHETIC_ADAPTATIONS];
  if (!libraryConfig) {
    throw new Error(`Unsupported animation library: ${library}`);
  }
  
  const modeConfig = libraryConfig[mode];
  if (!modeConfig) {
    throw new Error(`Library ${library} does not support aesthetic mode: ${mode}`);
  }
  
  return { ...modeConfig };
}

/**
 * Apply seasonal timing adjustments to base aesthetic configuration
 */
export function applySeasonalTiming(
  baseConfig: UnifiedAestheticConfig,
  season: string
): UnifiedAestheticConfig {
  const seasonalConfig = getSeasonalConfig(season);
  
  return {
    ...baseConfig,
    timing: {
      ...baseConfig.timing,
      duration: baseConfig.timing.duration * seasonalConfig.timing.multiplier,
    },
    cultural: {
      ...baseConfig.cultural,
      description: `${baseConfig.cultural.description} (${season} seasonal adaptation)`,
    },
  };
}

/**
 * Validate cultural authenticity of animation configuration
 */
export function validateCulturalAuthenticity(
  mode: AestheticMode,
  config: Partial<UnifiedAestheticConfig>
): boolean {
  const rules = CULTURAL_AUTHENTICITY_RULES[mode];
  const baseConfig = getUnifiedAestheticConfig(mode);
  
  // Ma-specific validation
  if (mode === 'ma') {
    if (config.timing?.duration && config.timing.duration < rules.minimumDuration) {
      throw new Error('Ma timing too fast - must allow for meaningful pauses');
    }
    
    const goldenRatio = 1.618;
    if (config.spacing?.factor) {
      const deviation = Math.abs(config.spacing.factor - goldenRatio) / goldenRatio;
      if (deviation > rules.goldenRatioTolerance) {
        throw new Error('Ma spacing deviates too far from golden ratio principles');
      }
    }
  }
  
  // Wabi-sabi specific validation
  if (mode === 'wabi-sabi') {
    if (config.imperfection?.factor && config.imperfection.factor < rules.minimumImperfection) {
      throw new Error('Wabi-sabi requires natural imperfection - increase imperfection factor');
    }
  }
  
  // Kanso specific validation
  if (mode === 'kanso') {
    if (config.simplicity?.complexity && config.simplicity.complexity !== 'minimal') {
      throw new Error('Kanso requires minimal complexity - eliminate non-essential elements');
    }
  }
  
  return true;
}

/**
 * Generate performance-optimized configuration
 */
export function generatePerformanceConfig(
  mode: AestheticMode,
  targetFPS: number = 60
): Record<string, any> {
  const baseConfig = getUnifiedAestheticConfig(mode);
  const frameTime = 1000 / targetFPS; // milliseconds per frame
  
  return {
    targetFPS,
    frameTime,
    hardwareAcceleration: true,
    willChange: true,
    transform3d: true,
    compositingOptimization: true,
    
    // Mode-specific optimizations
    ...(mode === 'ma' && {
      goldenRatioOptimization: true,
      spatialOptimization: true,
    }),
    
    ...(mode === 'wabi-sabi' && {
      organicVariationCaching: true,
      imperfectionPrecomputation: true,
    }),
    
    ...(mode === 'kanso' && {
      minimalAnimationSet: true,
      directPathOptimization: true,
    }),
  };
}

export default {
  JAPANESE_AESTHETIC_CONFIGS,
  SEASONAL_AESTHETIC_CONFIGS,
  LIBRARY_AESTHETIC_ADAPTATIONS,
  CULTURAL_AUTHENTICITY_RULES,
  getUnifiedAestheticConfig,
  getSeasonalConfig,
  getLibraryAdaptation,
  applySeasonalTiming,
  validateCulturalAuthenticity,
  generatePerformanceConfig,
};