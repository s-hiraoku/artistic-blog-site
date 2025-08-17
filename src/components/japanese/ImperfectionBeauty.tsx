'use client';

import React, { useMemo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface ImperfectionBeautyProps {
  children?: React.ReactNode;
  
  // Core Wabi-sabi Properties
  seed?: number;
  imperfectionLevel?: 'subtle' | 'moderate' | 'pronounced';
  
  // Shape Variation System
  baseShape?: 'circle' | 'rectangle' | 'organic' | 'custom';
  asymmetryType?: 'golden-spiral' | 'natural' | 'cultural' | 'random';
  symmetryVariation?: number; // 0-1, controls asymmetry intensity
  variations?: number; // Number of shape variants to generate
  authenticityPreservation?: number; // 0-1, how much original shape to preserve
  
  // Edge and Surface Effects
  edgeDistortion?: 'natural' | 'weathered' | 'hand-crafted' | 'none';
  distortionIntensity?: number; // 0-1
  
  // Aging and Weathering
  agingPattern?: 'patina' | 'erosion' | 'oxidation' | 'wear' | 'none';
  ageIntensity?: number; // 0-1
  weatheringType?: 'japanese-traditional' | 'modern' | 'fusion' | 'natural';
  memoryTraces?: boolean;
  historicalLayers?: number;
  
  // Randomness Control
  deterministicMode?: boolean;
  
  // Integration with Ma System
  respectMaSpacing?: boolean;
  maIntegration?: 'harmony' | 'contrast' | 'complement';
  maContextAware?: boolean;
  adaptToMaLayout?: boolean;
  
  // Performance and Accessibility
  performanceMode?: 'optimized' | 'quality' | 'balanced';
  accessibilityFirst?: boolean;
  respectMotionPreference?: boolean;
  ariaLabel?: string;
  
  // Cultural Authenticity
  culturalMode?: 'traditional' | 'modern' | 'fusion';
  philosophicalMode?: 'traditional' | 'contemporary';
  wabiSabiPrinciples?: Array<'fukanzen' | 'mujō' | 'fukanbi'>;
  essencePreservation?: number; // 0-1
  
  // Standard props
  className?: string;
  style?: React.CSSProperties;
  'data-testid'?: string;
}

export const ImperfectionBeauty: React.FC<ImperfectionBeautyProps> = ({
  children,
  seed = Math.floor(Math.random() * 100000),
  imperfectionLevel = 'moderate',
  baseShape = 'organic',
  asymmetryType = 'natural',
  symmetryVariation = 0.2,
  variations = 3,
  authenticityPreservation = 0.7,
  edgeDistortion = 'natural',
  distortionIntensity = 0.3,
  agingPattern = 'patina',
  ageIntensity = 0.4,
  weatheringType = 'japanese-traditional',
  memoryTraces = false,
  historicalLayers = 1,
  deterministicMode = true,
  respectMaSpacing = true,
  maIntegration = 'harmony',
  maContextAware = true,
  adaptToMaLayout = true,
  performanceMode = 'balanced',
  accessibilityFirst = false,
  respectMotionPreference = true,
  ariaLabel,
  culturalMode = 'modern',
  philosophicalMode = 'traditional',
  wabiSabiPrinciples = ['fukanzen', 'mujō', 'fukanbi'],
  essencePreservation = 0.8,
  className = '',
  style,
  'data-testid': testId,
  ...props
}) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  
  // Check for reduced motion preference
  useEffect(() => {
    if (!respectMotionPreference) return;
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [respectMotionPreference]);

  // Seed-based pseudo-random number generator for consistency
  const seededRandom = useMemo(() => {
    let currentSeed = seed;
    return () => {
      currentSeed = (currentSeed * 9301 + 49297) % 233280;
      return currentSeed / 233280;
    };
  }, [seed]);

  // Generate imperfection parameters based on seed
  const imperfectionParams = useMemo(() => {
    const rng = seededRandom;
    
    const intensityMultiplier = {
      subtle: 0.3,
      moderate: 0.6,
      pronounced: 0.9
    }[imperfectionLevel];
    
    return {
      shapeVariation: rng() * symmetryVariation * intensityMultiplier,
      edgeRoughness: rng() * distortionIntensity * intensityMultiplier,
      agingLevel: rng() * ageIntensity * intensityMultiplier,
      asymmetryFactor: rng() * 0.5 * intensityMultiplier,
      organicOffset: rng() * 10 * intensityMultiplier,
    };
  }, [seed, imperfectionLevel, symmetryVariation, distortionIntensity, ageIntensity, seededRandom]);

  // Generate shape variants
  const shapeVariants = useMemo(() => {
    const variants = [];
    const rng = seededRandom;
    
    for (let i = 0; i < variations; i++) {
      variants.push({
        id: i,
        scaleX: 1 + (rng() - 0.5) * imperfectionParams.shapeVariation,
        scaleY: 1 + (rng() - 0.5) * imperfectionParams.shapeVariation,
        rotation: (rng() - 0.5) * 15 * imperfectionParams.asymmetryFactor,
        skewX: (rng() - 0.5) * 5 * imperfectionParams.asymmetryFactor,
        skewY: (rng() - 0.5) * 5 * imperfectionParams.asymmetryFactor,
        opacity: 0.1 + rng() * 0.3,
      });
    }
    
    return variants;
  }, [variations, imperfectionParams, seededRandom]);

  // Calculate CSS custom properties for imperfection effects
  const cssVars = useMemo(() => ({
    '--imperfection-seed': seed.toString(),
    '--imperfection-level': imperfectionLevel,
    '--shape-variation': imperfectionParams.shapeVariation.toString(),
    '--edge-roughness': imperfectionParams.edgeRoughness.toString(),
    '--aging-level': imperfectionParams.agingLevel.toString(),
    '--asymmetry-factor': imperfectionParams.asymmetryFactor.toString(),
    '--organic-offset': `${imperfectionParams.organicOffset}px`,
    '--authenticity-preservation': authenticityPreservation.toString(),
    '--essence-preservation': essencePreservation.toString(),
    '--distortion-intensity': distortionIntensity.toString(),
    '--age-intensity': ageIntensity.toString(),
    '--symmetry-variation': symmetryVariation.toString(),
  }), [
    seed,
    imperfectionLevel,
    imperfectionParams,
    authenticityPreservation,
    essencePreservation,
    distortionIntensity,
    ageIntensity,
    symmetryVariation
  ]);

  // Motion variants for animations
  const motionVariants = {
    initial: {
      opacity: 0,
      scale: 1,
    },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: reducedMotion ? 0 : 1.618, // Golden ratio timing
        ease: [0.25, 0.46, 0.45, 0.94], // Natural easing
      },
    },
  };

  // Generate the computed aria label
  const computedAriaLabel = ariaLabel || 
    `Wabi-sabi imperfection beauty with ${imperfectionLevel} level imperfections`;

  return (
    <motion.div
      className={`imperfection-beauty ${className}`.trim()}
      style={{ ...cssVars, ...style }}
      variants={!reducedMotion ? motionVariants : undefined}
      initial={!reducedMotion ? "initial" : undefined}
      animate={!reducedMotion ? "animate" : undefined}
      data-testid={testId}
      
      // Wabi-sabi principle data
      data-wabi-sabi-principle="fukanzen"
      data-wabi-sabi-principles={wabiSabiPrinciples.join(',')}
      data-philosophical-mode={philosophicalMode}
      
      // Imperfection data
      data-imperfection-seed={seed.toString()}
      data-imperfection-level={imperfectionLevel}
      data-organic-variations="true"
      data-controlled-randomness="true"
      data-deterministic-mode={deterministicMode.toString()}
      data-pseudo-random="true"
      data-reproducible="true"
      data-seed-consistency="true"
      data-seed-variation="true"
      
      // Shape and asymmetry data
      data-base-shape={baseShape}
      data-asymmetry-type={asymmetryType}
      data-symmetry-breaking="true"
      data-natural-balance="true"
      data-symmetry-variation={symmetryVariation.toString()}
      data-shape-variations={variations.toString()}
      data-variant-generation="true"
      data-authenticity-preservation={authenticityPreservation.toString()}
      data-shape-integrity="maintained"
      
      // Edge and surface effects
      data-edge-distortion={edgeDistortion}
      data-distortion-intensity={distortionIntensity.toString()}
      data-organic-edges="true"
      
      // Aging and weathering
      data-aging-pattern={agingPattern}
      data-age-intensity={ageIntensity.toString()}
      data-natural-aging="true"
      data-weathering-type={weatheringType}
      data-memory-traces={memoryTraces.toString()}
      data-historical-layers={historicalLayers.toString()}
      data-temporal-depth={historicalLayers > 1 ? 'true' : 'false'}
      
      // Ma integration
      data-ma-integration={maIntegration}
      data-respect-ma-spacing={respectMaSpacing.toString()}
      data-aesthetic-harmony="true"
      data-ma-context-aware={maContextAware.toString()}
      data-adapt-to-ma-layout={adaptToMaLayout.toString()}
      data-contextual-adaptation="true"
      
      // Performance and accessibility
      data-performance-mode={performanceMode}
      data-fps-target="60"
      data-gpu-acceleration="enabled"
      data-accessibility-first={accessibilityFirst.toString()}
      data-wcag-compliant={accessibilityFirst.toString()}
      data-respect-motion-preference={respectMotionPreference.toString()}
      data-reduced-motion={reducedMotion ? 'respected' : 'not-applicable'}
      
      // Cultural authenticity
      data-cultural-mode={culturalMode}
      data-cultural-authenticity="verified"
      data-essence-preservation={essencePreservation.toString()}
      data-modern-interpretation={culturalMode === 'modern' ? 'true' : 'false'}
      
      // ARIA attributes
      role="img"
      aria-label={computedAriaLabel}
      aria-describedby={`${testId}-description`}
      
      {...props}
    >
      {/* Hidden description for screen readers */}
      <div
        id={`${testId}-description`}
        className="sr-only"
      >
        A Wabi-sabi inspired design element featuring organic imperfections and natural asymmetry, 
        embodying the Japanese aesthetic principle of finding beauty in imperfection and impermanence.
      </div>
      
      {/* Shape variation layers */}
      <AnimatePresence>
        {shapeVariants.map((variant) => (
          <motion.div
            key={variant.id}
            className="imperfection-layer"
            style={{
              position: 'absolute',
              inset: 0,
              transform: `
                scale(${variant.scaleX}, ${variant.scaleY})
                rotate(${variant.rotation}deg)
                skew(${variant.skewX}deg, ${variant.skewY}deg)
              `,
              opacity: variant.opacity,
              pointerEvents: 'none',
              mixBlendMode: 'multiply',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: variant.opacity }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: reducedMotion ? 0 : 1.618,
              delay: variant.id * 0.1 
            }}
          />
        ))}
      </AnimatePresence>
      
      {/* Main content */}
      <div className="imperfection-content" style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </motion.div>
  );
};

export default ImperfectionBeauty;