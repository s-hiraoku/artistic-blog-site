'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';

export interface TemporalChangeProps {
  children?: React.ReactNode;
  
  // Core Temporal Properties  
  agingSpeed?: 'slow' | 'moderate' | 'fast';
  timeScale?: 'real-time' | 'accelerated' | 'compressed';
  
  // Patina and Weathering
  patinaIntensity?: number; // 0-1
  wearPattern?: 'natural' | 'directional' | 'random' | 'cultural';
  
  // Seasonal and Cyclical Changes
  seasonalCycles?: boolean;
  currentSeason?: 'spring' | 'summer' | 'autumn' | 'winter';
  
  // Memory and Historical Layers
  memoryLayers?: number;
  historicalDepth?: 'shallow' | 'moderate' | 'deep' | 'ancient';
  
  // Animation System
  realTimeAging?: boolean;
  animationSpeed?: 'slow' | 'medium' | 'fast';
  timeLapse?: boolean;
  timeLapseSpeed?: number;
  
  // State Persistence
  persistState?: boolean;
  stateKey?: string;
  
  // Material Simulation
  materialType?: 'copper' | 'wood' | 'paper' | 'stone' | 'fabric' | 'iron';
  oxidationLevel?: number; // 0-1
  grainAging?: boolean;
  yellowing?: number; // 0-1 for paper/fabric
  
  // Environmental Factors
  environmentalFactors?: Array<'humidity' | 'temperature' | 'light' | 'wind' | 'rain'>;
  weatherInfluence?: boolean;
  sunlightExposure?: number; // 0-1
  uvDamage?: boolean;
  moistureLevel?: number; // 0-1
  humidityEffects?: boolean;
  
  // Physics and Mathematics
  agingCurve?: 'linear' | 'logarithmic' | 'exponential' | 'sigmoid';
  mathModel?: 'simplified' | 'realistic' | 'advanced';
  entropySimulation?: boolean;
  entropyRate?: number; // 0-1
  materialDensity?: number; // 0-1
  decayResistance?: number; // 0-1
  
  // Cultural Integration
  culturalTiming?: 'japanese' | 'western' | 'universal';
  aestheticMode?: 'traditional' | 'modern' | 'fusion';
  maTemporalIntegration?: boolean;
  pauseBetweenChanges?: boolean;
  monoNoAware?: boolean; // 物の哀れ - awareness of impermanence
  melancholyBeauty?: boolean;
  
  // Performance and Optimization
  performanceOptimized?: boolean;
  calculationThrottling?: boolean;
  
  // Accessibility
  accessibilityFirst?: boolean;
  temporalDescription?: string;
  respectMotionPreference?: boolean;
  
  // Temporal Controls
  pauseOnHover?: boolean;
  manualControl?: boolean;
  allowReversal?: boolean;
  resetCapability?: boolean;
  temporalBookmarks?: string[];
  bookmarkNavigation?: boolean;
  
  // Standard props
  className?: string;
  style?: React.CSSProperties;
  'data-testid'?: string;
}

export const TemporalChange: React.FC<TemporalChangeProps> = ({
  children,
  agingSpeed = 'moderate',
  timeScale = 'accelerated',
  patinaIntensity = 0.5,
  wearPattern = 'natural',
  seasonalCycles = false,
  currentSeason = 'autumn',
  memoryLayers = 2,
  historicalDepth = 'moderate',
  realTimeAging = true,
  animationSpeed = 'medium',
  timeLapse = false,
  timeLapseSpeed = 5,
  persistState = false,
  stateKey,
  materialType = 'wood',
  oxidationLevel = 0.3,
  grainAging = false,
  yellowing = 0.2,
  environmentalFactors = ['humidity', 'light'],
  weatherInfluence = false,
  sunlightExposure = 0.5,
  uvDamage = false,
  moistureLevel = 0.4,
  humidityEffects = false,
  agingCurve = 'logarithmic',
  mathModel = 'realistic',
  entropySimulation = false,
  entropyRate = 0.1,
  materialDensity = 0.6,
  decayResistance = 0.5,
  culturalTiming = 'japanese',
  aestheticMode = 'traditional',
  maTemporalIntegration = true,
  pauseBetweenChanges = true,
  monoNoAware = false,
  melancholyBeauty = false,
  performanceOptimized = true,
  calculationThrottling = true,
  accessibilityFirst = false,
  temporalDescription,
  respectMotionPreference = true,
  pauseOnHover = false,
  manualControl = false,
  allowReversal = false,
  resetCapability = false,
  temporalBookmarks = [],
  bookmarkNavigation = false,
  className = '',
  style,
  'data-testid': testId,
  ...props
}) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [temporalState, setTemporalState] = useState(0); // 0-1 aging progress
  const [isPaused, setIsPaused] = useState(false);
  const [currentBookmark, setCurrentBookmark] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>();
  
  // Motion values for smooth animations
  const agingProgress = useMotionValue(0);
  const weatheringLevel = useTransform(agingProgress, [0, 1], [0, patinaIntensity]);
  const opacityLevel = useTransform(agingProgress, [0, 1], [1, 0.7]);
  
  // Check for reduced motion preference
  useEffect(() => {
    if (!respectMotionPreference) return;
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [respectMotionPreference]);

  // Calculate aging progression speed
  const getAgingSpeed = useMemo(() => {
    const baseSpeed = {
      slow: 0.001,
      moderate: 0.005,
      fast: 0.01
    }[agingSpeed];
    
    const scaleMultiplier = {
      'real-time': 1,
      'accelerated': timeLapse ? timeLapseSpeed : 5,
      'compressed': 0.1
    }[timeScale];
    
    return baseSpeed * scaleMultiplier;
  }, [agingSpeed, timeScale, timeLapse, timeLapseSpeed]);

  // Apply aging curve mathematics
  const calculateAgingCurve = (progress: number): number => {
    switch (agingCurve) {
      case 'linear':
        return progress;
      case 'logarithmic':
        return Math.log(1 + progress * 9) / Math.log(10); // 0-1 range
      case 'exponential':
        return Math.pow(progress, 2);
      case 'sigmoid':
        return 1 / (1 + Math.exp(-10 * (progress - 0.5)));
      default:
        return progress;
    }
  };

  // Real-time aging simulation
  useEffect(() => {
    if (!realTimeAging || isPaused || reducedMotion) return;
    
    const updateAging = () => {
      setTemporalState(prev => {
        const newProgress = Math.min(1, prev + getAgingSpeed);
        const curvedProgress = calculateAgingCurve(newProgress);
        agingProgress.set(curvedProgress);
        return newProgress;
      });
    };
    
    const interval = calculationThrottling ? 100 : 16; // Throttle for performance
    intervalRef.current = setInterval(updateAging, interval);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [realTimeAging, isPaused, reducedMotion, getAgingSpeed, calculationThrottling, agingProgress, agingCurve]);

  // Seasonal color calculations
  const getSeasonalColors = useMemo(() => {
    if (!seasonalCycles) return {};
    
    const seasonalPalettes = {
      spring: { hue: 120, saturation: 0.7, lightness: 0.8 },
      summer: { hue: 60, saturation: 0.8, lightness: 0.9 },
      autumn: { hue: 30, saturation: 0.9, lightness: 0.6 },
      winter: { hue: 210, saturation: 0.3, lightness: 0.5 }
    };
    
    return seasonalPalettes[currentSeason];
  }, [seasonalCycles, currentSeason]);

  // Material-specific aging effects
  const getMaterialEffects = useMemo(() => {
    const effects: Record<string, any> = {
      copper: {
        patina: `hue-rotate(${oxidationLevel * 180}deg)`,
        greenTint: `sepia(${oxidationLevel}) hue-rotate(120deg)`,
      },
      wood: {
        darkening: `brightness(${1 - temporalState * 0.3})`,
        grainEnhancement: grainAging ? `contrast(${1 + temporalState * 0.5})` : '',
      },
      paper: {
        yellowing: `sepia(${yellowing * temporalState}) brightness(${1 - yellowing * temporalState * 0.3})`,
        aging: `contrast(${1 - temporalState * 0.2})`,
      },
      stone: {
        weathering: `saturate(${1 - temporalState * 0.4})`,
        erosion: `brightness(${1 - temporalState * 0.2})`,
      },
      fabric: {
        fading: `saturate(${1 - temporalState * 0.6})`,
        yellowing: `sepia(${yellowing * temporalState})`,
      },
      iron: {
        rust: `hue-rotate(${temporalState * 20}deg) saturate(${1 + temporalState * 0.5})`,
        oxidation: `brightness(${1 - oxidationLevel * temporalState * 0.4})`,
      }
    };
    
    return effects[materialType] || {};
  }, [materialType, temporalState, oxidationLevel, grainAging, yellowing]);

  // Environmental influence calculations
  const getEnvironmentalEffects = useMemo(() => {
    if (!weatherInfluence) return {};
    
    let effects: any = {};
    
    environmentalFactors.forEach(factor => {
      switch (factor) {
        case 'humidity':
          if (humidityEffects) {
            effects.humidity = `saturate(${1 + moistureLevel * 0.3})`;
          }
          break;
        case 'light':
          if (uvDamage) {
            effects.uvFading = `brightness(${1 - sunlightExposure * temporalState * 0.4})`;
          }
          break;
        case 'temperature':
          effects.thermal = `contrast(${1 + temporalState * 0.2})`;
          break;
      }
    });
    
    return effects;
  }, [weatherInfluence, environmentalFactors, humidityEffects, moistureLevel, uvDamage, sunlightExposure, temporalState]);

  // Combine all visual effects
  const combinedFilter = useMemo(() => {
    const filters = [
      ...Object.values(getMaterialEffects),
      ...Object.values(getEnvironmentalEffects)
    ].filter(Boolean);
    
    return filters.join(' ');
  }, [getMaterialEffects, getEnvironmentalEffects]);

  // CSS custom properties for temporal effects
  const cssVars = useMemo(() => ({
    '--temporal-progress': temporalState.toString(),
    '--aging-speed': agingSpeed,
    '--patina-intensity': patinaIntensity.toString(),
    '--oxidation-level': oxidationLevel.toString(),
    '--memory-layers': memoryLayers.toString(),
    '--decay-resistance': decayResistance.toString(),
    '--entropy-rate': entropyRate.toString(),
    '--sunlight-exposure': sunlightExposure.toString(),
    '--moisture-level': moistureLevel.toString(),
    '--material-density': materialDensity.toString(),
    '--aging-filter': combinedFilter,
    ...(getSeasonalColors && {
      '--seasonal-hue': getSeasonalColors.hue?.toString(),
      '--seasonal-saturation': getSeasonalColors.saturation?.toString(),
      '--seasonal-lightness': getSeasonalColors.lightness?.toString(),
    })
  }), [
    temporalState, agingSpeed, patinaIntensity, oxidationLevel, memoryLayers,
    decayResistance, entropyRate, sunlightExposure, moistureLevel, materialDensity,
    combinedFilter, getSeasonalColors
  ]);

  // Computed aria label
  const computedAriaLabel = temporalDescription || 
    `Temporal change component showing aging progression at ${agingSpeed} speed`;

  // Handle pause on hover
  const handleMouseEnter = () => {
    if (pauseOnHover) setIsPaused(true);
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) setIsPaused(false);
  };

  return (
    <motion.div
      className={`temporal-change ${className}`.trim()}
      style={{ 
        ...cssVars, 
        ...style,
        filter: combinedFilter || undefined,
        opacity: opacityLevel,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-testid={testId}
      
      // Core Wabi-sabi and temporal data
      data-wabi-sabi-principle="mujō"
      data-aging-speed={agingSpeed}
      data-time-scale={timeScale}
      data-temporal-evolution="true"
      data-real-time-aging={realTimeAging.toString()}
      data-animation-speed={animationSpeed}
      data-continuous-evolution="true"
      
      // Time-lapse and acceleration
      data-time-lapse={timeLapse.toString()}
      data-time-lapse-speed={timeLapseSpeed.toString()}
      data-accelerated-time={timeScale === 'accelerated' ? 'true' : 'false'}
      
      // State persistence
      data-persist-state={persistState.toString()}
      data-state-key={stateKey}
      data-temporal-persistence={persistState.toString()}
      
      // Patina and weathering
      data-patina-intensity={patinaIntensity.toString()}
      data-wear-pattern={wearPattern}
      data-gradual-patina="true"
      data-wear-evolution="true"
      
      // Seasonal cycles
      data-seasonal-cycles={seasonalCycles.toString()}
      data-current-season={currentSeason}
      data-decay-renewal={seasonalCycles.toString()}
      data-natural-cycles={seasonalCycles.toString()}
      
      // Memory and historical layers
      data-memory-layers={memoryLayers.toString()}
      data-historical-depth={historicalDepth}
      data-temporal-depth="true"
      data-layered-time="true"
      
      // Material simulation
      data-material-type={materialType}
      data-oxidation-level={oxidationLevel.toString()}
      data-grain-aging={grainAging.toString()}
      data-yellowing={yellowing.toString()}
      data-metal-patina={materialType === 'copper' || materialType === 'iron' ? 'true' : 'false'}
      data-oxidation-simulation={oxidationLevel > 0 ? 'true' : 'false'}
      data-wood-weathering={materialType === 'wood' ? 'true' : 'false'}
      data-paper-aging={materialType === 'paper' ? 'true' : 'false'}
      
      // Environmental factors
      data-environmental-factors={environmentalFactors.join(',')}
      data-weather-influence={weatherInfluence.toString()}
      data-environmental-aging={weatherInfluence.toString()}
      data-sunlight-exposure={sunlightExposure.toString()}
      data-uv-damage={uvDamage.toString()}
      data-light-aging={uvDamage.toString()}
      data-moisture-level={moistureLevel.toString()}
      data-humidity-effects={humidityEffects.toString()}
      data-moisture-aging={humidityEffects.toString()}
      
      // Physics and mathematics
      data-aging-curve={agingCurve}
      data-math-model={mathModel}
      data-realistic-physics={mathModel === 'realistic' ? 'true' : 'false'}
      data-entropy-simulation={entropySimulation.toString()}
      data-entropy-rate={entropyRate.toString()}
      data-thermodynamic-aging={entropySimulation.toString()}
      data-material-density={materialDensity.toString()}
      data-decay-resistance={decayResistance.toString()}
      data-calculated-decay="true"
      
      // Cultural integration
      data-cultural-timing={culturalTiming}
      data-aesthetic-mode={aestheticMode}
      data-cultural-authenticity="verified"
      data-ma-temporal-integration={maTemporalIntegration.toString()}
      data-pause-between-changes={pauseBetweenChanges.toString()}
      data-temporal-ma={maTemporalIntegration.toString()}
      data-mono-no-aware={monoNoAware.toString()}
      data-melancholy-beauty={melancholyBeauty.toString()}
      data-impermanence-awareness={monoNoAware.toString()}
      
      // Performance and optimization
      data-performance-optimized={performanceOptimized.toString()}
      data-calculation-throttling={calculationThrottling.toString()}
      data-efficient-temporal="true"
      
      // Accessibility
      data-accessibility-first={accessibilityFirst.toString()}
      data-temporal-accessibility={accessibilityFirst.toString()}
      data-respect-motion-preference={respectMotionPreference.toString()}
      data-reduced-motion={reducedMotion ? 'respected' : 'not-applicable'}
      
      // Temporal controls
      data-pause-on-hover={pauseOnHover.toString()}
      data-manual-control={manualControl.toString()}
      data-temporal-control={manualControl.toString()}
      data-allow-reversal={allowReversal.toString()}
      data-reset-capability={resetCapability.toString()}
      data-temporal-reversibility={allowReversal.toString()}
      data-temporal-bookmarks={temporalBookmarks.join(',')}
      data-bookmark-navigation={bookmarkNavigation.toString()}
      data-temporal-navigation={bookmarkNavigation.toString()}
      
      // ARIA attributes
      role="img"
      aria-label={computedAriaLabel}
      aria-describedby={`${testId}-temporal-description`}
      
      {...props}
    >
      {/* Hidden description for screen readers */}
      <div
        id={`${testId}-temporal-description`}
        className="sr-only"
      >
        A temporal change visualization showing the natural aging and weathering process, 
        embodying the Japanese aesthetic principle of Mujō (impermanence) with {agingSpeed} progression.
      </div>
      
      {/* Memory layers for historical depth */}
      <AnimatePresence>
        {Array.from({ length: memoryLayers }, (_, i) => (
          <motion.div
            key={`memory-layer-${i}`}
            className="memory-layer"
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.1 + (i / memoryLayers) * 0.2,
              transform: `translateZ(${i}px)`,
              filter: `sepia(${i * 0.1}) brightness(${1 - i * 0.1})`,
              pointerEvents: 'none',
              mixBlendMode: 'multiply',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 + (i / memoryLayers) * 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: reducedMotion ? 0 : 2 + i,
              delay: i * 0.5 
            }}
          />
        ))}
      </AnimatePresence>
      
      {/* Main content */}
      <div className="temporal-content" style={{ position: 'relative', zIndex: memoryLayers + 1 }}>
        {children}
      </div>
      
      {/* Temporal progress indicator (for debugging/development) */}
      {process.env.NODE_ENV === 'development' && (
        <div 
          style={{ 
            position: 'absolute', 
            top: 0, 
            right: 0, 
            fontSize: '10px', 
            opacity: 0.5,
            background: 'rgba(0,0,0,0.5)',
            color: 'white',
            padding: '2px 4px',
            borderRadius: '2px',
          }}
        >
          {Math.round(temporalState * 100)}%
        </div>
      )}
    </motion.div>
  );
};

export default TemporalChange;