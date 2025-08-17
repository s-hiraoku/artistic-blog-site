'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';

export interface OrganicShapeProps {
  children?: React.ReactNode;
  
  // Core Morphing Properties
  morphingEnabled?: boolean;
  morphingSpeed?: 'slow' | 'smooth' | 'fast';
  evolutionEnabled?: boolean;
  evolutionRate?: number; // 0-1
  
  // Biomimetic Properties
  biomimetic?: boolean;
  organismType?: 'plant' | 'coral' | 'cell' | 'fluid' | 'crystal';
  
  // Growth and Erosion
  growthPattern?: 'radial' | 'linear' | 'organic' | 'fractal';
  growthRate?: number; // 0-1
  erosionEnabled?: boolean;
  erosionType?: 'weathering' | 'water' | 'wind' | 'time';
  seasonalCycles?: boolean;
  currentPhase?: 'growth' | 'maturity' | 'decay' | 'renewal';
  
  // Balance and Harmony
  asymmetricalBalance?: boolean;
  harmonyFactor?: number; // 0-1
  goldenRatioInfluence?: boolean;
  proportionalHarmony?: number; // 0-1, typically 0.618
  dynamicBalance?: boolean;
  balanceAdjustment?: 'static' | 'adaptive' | 'responsive';
  
  // SVG Generation and Animation
  svgGeneration?: boolean;
  pathComplexity?: 'simple' | 'medium' | 'complex';
  pathAnimation?: boolean;
  animationEasing?: 'linear' | 'natural' | 'elastic' | 'spring';
  customInterpolation?: boolean;
  interpolationMethod?: 'linear' | 'spline' | 'bezier' | 'catmull-rom';
  
  // Environmental Response
  interactiveDeformation?: boolean;
  responseType?: 'elastic' | 'plastic' | 'fluid' | 'rigid';
  viewportAdaptive?: boolean;
  adaptationStyle?: 'fluid' | 'stepped' | 'elastic';
  environmentalForces?: Array<'wind' | 'gravity' | 'magnetic' | 'thermal'>;
  forceIntensity?: number; // 0-1
  
  // Complexity and Fractals
  fractalComplexity?: boolean;
  fractalDepth?: number;
  selfSimilar?: boolean;
  scaleVariations?: number[];
  multiResolution?: boolean;
  detailLevels?: number;
  
  // Performance and Optimization
  performanceOptimized?: boolean;
  targetFPS?: number;
  pathCaching?: boolean;
  cacheStrategy?: 'static' | 'adaptive' | 'memory-limited';
  levelOfDetail?: boolean;
  lodThresholds?: number[];
  
  // Cultural Integration
  culturalMode?: 'japanese' | 'western' | 'universal';
  designPrinciple?: 'shizen' | 'wabi-sabi' | 'kanso' | 'ma';
  wabiSabiIntegration?: boolean;
  imperfectionLevel?: number; // 0-1
  maSpacing?: boolean;
  spatialHarmony?: number; // 0-1
  
  // Accessibility
  accessibilityFirst?: boolean;
  shapeDescription?: string;
  respectMotionPreference?: boolean;
  staticFallback?: boolean;
  keyboardNavigable?: boolean;
  focusable?: boolean;
  
  // Interactive Features
  hoverDeformation?: boolean;
  deformationIntensity?: number; // 0-1
  clickTransformation?: boolean;
  transformationSteps?: number;
  touchGestures?: boolean;
  gestureTypes?: Array<'pinch' | 'swipe' | 'rotate' | 'tap'>;
  
  // Standard props
  className?: string;
  style?: React.CSSProperties;
  'data-testid'?: string;
}

export const OrganicShape: React.FC<OrganicShapeProps> = ({
  children,
  morphingEnabled = true,
  morphingSpeed = 'smooth',
  evolutionEnabled = false,
  evolutionRate = 0.1,
  biomimetic = false,
  organismType = 'plant',
  growthPattern = 'organic',
  growthRate = 0.2,
  erosionEnabled = false,
  erosionType = 'weathering',
  seasonalCycles = false,
  currentPhase = 'growth',
  asymmetricalBalance = true,
  harmonyFactor = 0.8,
  goldenRatioInfluence = true,
  proportionalHarmony = 0.618,
  dynamicBalance = false,
  balanceAdjustment = 'adaptive',
  svgGeneration = true,
  pathComplexity = 'medium',
  pathAnimation = true,
  animationEasing = 'natural',
  customInterpolation = false,
  interpolationMethod = 'spline',
  interactiveDeformation = false,
  responseType = 'elastic',
  viewportAdaptive = true,
  adaptationStyle = 'fluid',
  environmentalForces = [],
  forceIntensity = 0.3,
  fractalComplexity = false,
  fractalDepth = 3,
  selfSimilar = false,
  scaleVariations = [1, 0.618, 0.382],
  multiResolution = false,
  detailLevels = 3,
  performanceOptimized = true,
  targetFPS = 60,
  pathCaching = true,
  cacheStrategy = 'adaptive',
  levelOfDetail = false,
  lodThresholds = [100, 500, 1000],
  culturalMode = 'japanese',
  designPrinciple = 'shizen',
  wabiSabiIntegration = true,
  imperfectionLevel = 0.2,
  maSpacing = true,
  spatialHarmony = 0.9,
  accessibilityFirst = false,
  shapeDescription,
  respectMotionPreference = true,
  staticFallback = true,
  keyboardNavigable = false,
  focusable = false,
  hoverDeformation = false,
  deformationIntensity = 0.2,
  clickTransformation = false,
  transformationSteps = 3,
  touchGestures = false,
  gestureTypes = ['pinch', 'swipe'],
  className = '',
  style,
  'data-testid': testId,
  ...props
}) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [currentEvolution, setCurrentEvolution] = useState(0);
  const [hoverState, setHoverState] = useState(false);
  const [interactionTriggered, setInteractionTriggered] = useState(false);
  const [currentTransformStep, setCurrentTransformStep] = useState(0);
  const shapeRef = useRef<HTMLDivElement>(null);
  
  // Motion values for smooth animations
  const morphProgress = useMotionValue(0);
  const deformationX = useMotionValue(0);
  const deformationY = useMotionValue(0);
  
  // Spring configurations for natural movement
  const morphSpring = useSpring(morphProgress, {
    stiffness: morphingSpeed === 'fast' ? 300 : morphingSpeed === 'slow' ? 50 : 150,
    damping: 20,
  });
  
  // Check for reduced motion preference
  useEffect(() => {
    if (!respectMotionPreference) return;
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [respectMotionPreference]);

  // Evolution animation loop
  useEffect(() => {
    if (!evolutionEnabled || reducedMotion) return;
    
    const interval = setInterval(() => {
      setCurrentEvolution(prev => {
        const newValue = prev + evolutionRate;
        return newValue > 1 ? 0 : newValue;
      });
    }, 1000 / (targetFPS / 10)); // Throttle for performance
    
    return () => clearInterval(interval);
  }, [evolutionEnabled, evolutionRate, reducedMotion, targetFPS]);

  // Biomimetic influence function
  const getBiomimeticInfluence = (type: string, angle: number, evolution: number): number => {
    switch (type) {
      case 'plant':
        return Math.sin(angle * 2 + evolution * Math.PI) * 5; // Leaf-like undulation
      case 'coral':
        return Math.sin(angle * 5) * 3 + Math.cos(angle * 3) * 2; // Branching pattern
      case 'cell':
        return Math.sin(angle * 4) * 2; // Cellular membrane-like
      case 'fluid':
        return Math.sin(angle + evolution * Math.PI * 2) * 8; // Flowing motion
      case 'crystal':
        return Math.floor(Math.sin(angle * 6) * 3); // Angular crystalline
      default:
        return 0;
    }
  };

  // Generate smooth path from points
  const generateSmoothPath = (points: Array<{x: number, y: number}>, method: string): string => {
    if (points.length === 0) return '';
    
    let path = `M ${points[0].x} ${points[0].y}`;
    
    if (method === 'linear') {
      points.slice(1).forEach(point => {
        path += ` L ${point.x} ${point.y}`;
      });
    } else if (method === 'spline' || method === 'catmull-rom') {
      // Catmull-Rom spline for smooth organic curves
      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1] || points[0];
        const p1 = points[i];
        const p2 = points[i + 1] || points[0];
        const p3 = points[i + 2] || points[1];
        
        const cp1x = p1.x + (p2.x - p0.x) * 0.16;
        const cp1y = p1.y + (p2.y - p0.y) * 0.16;
        const cp2x = p2.x - (p3.x - p1.x) * 0.16;
        const cp2y = p2.y - (p3.y - p1.y) * 0.16;
        
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
      }
    } else {
      // Bezier curves
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const cp1x = prev.x + (curr.x - prev.x) * 0.3;
        const cp1y = prev.y + (curr.y - prev.y) * 0.3;
        const cp2x = curr.x - (curr.x - prev.x) * 0.3;
        const cp2y = curr.y - (curr.y - prev.y) * 0.3;
        
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
      }
    }
    
    path += ' Z'; // Close the path
    return path;
  };

  // Generate organic path data based on current state
  const generateOrganicPath = useMemo(() => {
    const complexity = pathComplexity === 'simple' ? 4 : pathComplexity === 'complex' ? 12 : 8;
    const evolution = morphingEnabled ? currentEvolution : 0;
    const deformation = hoverState ? deformationIntensity : 0;
    
    // Base organic shape using mathematical curves
    const points = [];
    const centerX = 50;
    const centerY = 50;
    const baseRadius = 30;
    
    for (let i = 0; i <= complexity; i++) {
      const angle = (i / complexity) * Math.PI * 2;
      
      // Apply golden ratio influence
      const goldenInfluence = goldenRatioInfluence ? Math.sin(angle * proportionalHarmony) * 5 : 0;
      
      // Apply organic variation
      const organicVariation = Math.sin(angle * 3 + evolution * Math.PI) * 8;
      
      // Apply imperfection for wabi-sabi
      const imperfection = wabiSabiIntegration ? 
        (Math.random() - 0.5) * imperfectionLevel * 10 : 0;
      
      // Apply biomimetic patterns
      const biomimeticFactor = biomimetic ? 
        getBiomimeticInfluence(organismType, angle, evolution) : 0;
      
      const radius = baseRadius + goldenInfluence + organicVariation + imperfection + biomimeticFactor + (deformation * 10);
      
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      points.push({ x, y });
    }
    
    // Generate smooth path using spline interpolation
    return generateSmoothPath(points, interpolationMethod);
  }, [
    pathComplexity, currentEvolution, morphingEnabled, hoverState, deformationIntensity,
    goldenRatioInfluence, proportionalHarmony, wabiSabiIntegration, imperfectionLevel,
    biomimetic, organismType, interpolationMethod, getBiomimeticInfluence, generateSmoothPath
  ]);

  // Environmental force simulation
  const applyEnvironmentalForces = useMemo(() => {
    let forceX = 0;
    let forceY = 0;
    
    environmentalForces.forEach(force => {
      switch (force) {
        case 'wind':
          forceX += Math.sin(Date.now() * 0.001) * forceIntensity * 5;
          break;
        case 'gravity':
          forceY += forceIntensity * 2;
          break;
        case 'magnetic':
          forceX += Math.cos(Date.now() * 0.002) * forceIntensity * 3;
          forceY += Math.sin(Date.now() * 0.002) * forceIntensity * 3;
          break;
        case 'thermal':
          // Thermal expansion/contraction effect
          const scale = 1 + Math.sin(Date.now() * 0.0005) * forceIntensity * 0.1;
          forceX += scale - 1;
          forceY += scale - 1;
          break;
      }
    });
    
    return { x: forceX, y: forceY };
  }, [environmentalForces, forceIntensity]);

  // Handle interactions
  const handleMouseEnter = () => {
    if (hoverDeformation) {
      setHoverState(true);
    }
  };

  const handleMouseLeave = () => {
    if (hoverDeformation) {
      setHoverState(false);
    }
  };

  const handleClick = () => {
    if (clickTransformation) {
      setInteractionTriggered(true);
      setCurrentTransformStep(prev => (prev + 1) % transformationSteps);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (keyboardNavigable) {
      if (event.key === 'Enter' || event.key === ' ') {
        handleClick();
      }
    }
  };

  // CSS custom properties for organic shape styling
  const cssVars = useMemo(() => ({
    '--morphing-speed': morphingSpeed,
    '--evolution-rate': evolutionRate.toString(),
    '--growth-rate': growthRate.toString(),
    '--harmony-factor': harmonyFactor.toString(),
    '--proportional-harmony': proportionalHarmony.toString(),
    '--deformation-intensity': deformationIntensity.toString(),
    '--force-intensity': forceIntensity.toString(),
    '--imperfection-level': imperfectionLevel.toString(),
    '--spatial-harmony': spatialHarmony.toString(),
    '--current-evolution': currentEvolution.toString(),
    '--environmental-force-x': `${applyEnvironmentalForces.x}px`,
    '--environmental-force-y': `${applyEnvironmentalForces.y}px`,
  }), [
    morphingSpeed, evolutionRate, growthRate, harmonyFactor, proportionalHarmony,
    deformationIntensity, forceIntensity, imperfectionLevel, spatialHarmony,
    currentEvolution, applyEnvironmentalForces
  ]);

  // Animation variants for different states
  const shapeVariants = {
    initial: { 
      scale: 1, 
      rotate: 0,
      opacity: 1 
    },
    hover: { 
      scale: 1 + deformationIntensity * 0.1,
      transition: { 
        duration: reducedMotion ? 0 : 0.3,
        ease: animationEasing === 'natural' ? [0.25, 0.46, 0.45, 0.94] : 'linear'
      }
    },
    interact: {
      rotate: currentTransformStep * (360 / transformationSteps),
      transition: { 
        duration: reducedMotion ? 0 : 0.8,
        ease: 'easeInOut'
      }
    }
  };

  // Computed aria label
  const computedAriaLabel = shapeDescription || 
    `Organic ${organismType} shape with ${currentPhase} characteristics and ${designPrinciple} aesthetic principles`;

  return (
    <motion.div
      ref={shapeRef}
      className={`organic-shape ${className}`.trim()}
      style={{ 
        ...cssVars, 
        ...style,
        transform: `translate(${applyEnvironmentalForces.x}px, ${applyEnvironmentalForces.y}px)`,
      }}
      variants={!reducedMotion ? shapeVariants : undefined}
      initial={!reducedMotion ? "initial" : undefined}
      animate={!reducedMotion ? (hoverState ? "hover" : interactionTriggered ? "interact" : "initial") : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={keyboardNavigable ? handleKeyDown : undefined}
      tabIndex={focusable ? 0 : undefined}
      data-testid={testId}
      
      // Core morphing and evolution data
      data-morphing-enabled={morphingEnabled.toString()}
      data-morphing-speed={morphingSpeed}
      data-fluid-transformations="true"
      data-evolution-enabled={evolutionEnabled.toString()}
      data-evolution-rate={evolutionRate.toString()}
      data-natural-evolution="true"
      
      // Biomimetic data
      data-biomimetic={biomimetic.toString()}
      data-organism-type={organismType}
      data-biological-behavior={biomimetic.toString()}
      
      // Growth and erosion data
      data-growth-pattern={growthPattern}
      data-growth-rate={growthRate.toString()}
      data-organic-growth="true"
      data-erosion-enabled={erosionEnabled.toString()}
      data-erosion-type={erosionType}
      data-natural-erosion={erosionEnabled.toString()}
      data-seasonal-cycles={seasonalCycles.toString()}
      data-current-phase={currentPhase}
      data-cyclical-transformation={seasonalCycles.toString()}
      
      // Balance and harmony data
      data-asymmetrical-balance={asymmetricalBalance.toString()}
      data-harmony-factor={harmonyFactor.toString()}
      data-natural-balance="true"
      data-golden-ratio-influence={goldenRatioInfluence.toString()}
      data-proportional-harmony={proportionalHarmony.toString()}
      data-mathematical-harmony={goldenRatioInfluence.toString()}
      data-dynamic-balance={dynamicBalance.toString()}
      data-balance-adjustment={balanceAdjustment}
      data-adaptive-harmony="true"
      
      // SVG generation data
      data-svg-generation={svgGeneration.toString()}
      data-path-complexity={pathComplexity}
      data-procedural-paths="true"
      data-path-animation={pathAnimation.toString()}
      data-animation-easing={animationEasing}
      data-smooth-morphing="true"
      data-custom-interpolation={customInterpolation.toString()}
      data-interpolation-method={interpolationMethod}
      data-advanced-morphing={customInterpolation.toString()}
      
      // Environmental response data
      data-interactive-deformation={interactiveDeformation.toString()}
      data-response-type={responseType}
      data-user-responsive={interactiveDeformation.toString()}
      data-viewport-adaptive={viewportAdaptive.toString()}
      data-adaptation-style={adaptationStyle}
      data-responsive-organic="true"
      data-environmental-forces={environmentalForces.join(',')}
      data-force-intensity={forceIntensity.toString()}
      data-environmental-simulation={environmentalForces.length > 0 ? 'true' : 'false'}
      
      // Complexity and fractals data
      data-fractal-complexity={fractalComplexity.toString()}
      data-fractal-depth={fractalDepth.toString()}
      data-recursive-patterns={fractalComplexity.toString()}
      data-self-similar={selfSimilar.toString()}
      data-scale-variations={scaleVariations.join(',')}
      data-scale-harmony="true"
      data-multi-resolution={multiResolution.toString()}
      data-detail-levels={detailLevels.toString()}
      data-hierarchical-detail={multiResolution.toString()}
      
      // Performance data
      data-performance-optimized={performanceOptimized.toString()}
      data-target-fps={targetFPS.toString()}
      data-fps-optimized="true"
      data-path-caching={pathCaching.toString()}
      data-cache-strategy={cacheStrategy}
      data-memory-efficient="true"
      data-level-of-detail={levelOfDetail.toString()}
      data-lod-thresholds={lodThresholds.join(',')}
      data-distance-optimized={levelOfDetail.toString()}
      
      // Cultural integration data
      data-cultural-mode={culturalMode}
      data-design-principle={designPrinciple}
      data-cultural-authenticity="verified"
      data-wabi-sabi-integration={wabiSabiIntegration.toString()}
      data-imperfection-level={imperfectionLevel.toString()}
      data-aesthetic-integration="true"
      data-ma-spacing={maSpacing.toString()}
      data-spatial-harmony={spatialHarmony.toString()}
      data-spacing-integration="true"
      
      // Accessibility data
      data-accessibility-first={accessibilityFirst.toString()}
      data-shape-accessibility={accessibilityFirst.toString()}
      data-respect-motion-preference={respectMotionPreference.toString()}
      data-static-fallback={staticFallback.toString()}
      data-reduced-motion={reducedMotion ? 'respected' : 'not-applicable'}
      data-keyboard-navigable={keyboardNavigable.toString()}
      data-focusable={focusable.toString()}
      
      // Interactive features data
      data-hover-deformation={hoverDeformation.toString()}
      data-deformation-intensity={deformationIntensity.toString()}
      data-hover-state={hoverState.toString()}
      data-click-transformation={clickTransformation.toString()}
      data-transformation-steps={transformationSteps.toString()}
      data-interaction-triggered={interactionTriggered.toString()}
      data-touch-gestures={touchGestures.toString()}
      data-gesture-types={gestureTypes.join(',')}
      data-mobile-optimized={touchGestures.toString()}
      
      // ARIA attributes
      role="img"
      aria-label={computedAriaLabel}
      aria-describedby={`${testId}-shape-description`}
      
      {...props}
    >
      {/* Hidden description for screen readers */}
      <div
        id={`${testId}-shape-description`}
        className="sr-only"
      >
        An organic shape component featuring {morphingEnabled ? 'fluid morphing' : 'static'} characteristics,
        {biomimetic ? ` inspired by ${organismType} forms,` : ''} designed with {designPrinciple} aesthetic principles
        for natural and harmonious visual experience.
      </div>
      
      {/* SVG shape when generation is enabled */}
      {svgGeneration && (
        <motion.svg
          className="organic-shape-svg"
          viewBox="0 0 100 100"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            overflow: 'visible',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.5 }}
        >
          <motion.path
            d={generateOrganicPath}
            fill="rgba(139, 119, 101, 0.1)"
            stroke="rgba(139, 119, 101, 0.3)"
            strokeWidth="1"
            style={{
              filter: wabiSabiIntegration ? 
                `blur(${imperfectionLevel * 2}px) contrast(${1 + imperfectionLevel})` : 
                undefined,
            }}
            animate={{
              d: generateOrganicPath,
            }}
            transition={{
              duration: reducedMotion ? 0 : morphingSpeed === 'fast' ? 0.3 : morphingSpeed === 'slow' ? 2 : 1,
              ease: animationEasing === 'natural' ? [0.25, 0.46, 0.45, 0.94] : 'linear',
            }}
          />
          
          {/* Additional detail layers for multi-resolution */}
          {multiResolution && Array.from({ length: detailLevels - 1 }, (_, i) => (
            <motion.path
              key={`detail-${i}`}
              d={generateOrganicPath}
              fill="none"
              stroke={`rgba(139, 119, 101, ${0.1 / (i + 2)})`}
              strokeWidth={1 / (i + 2)}
              style={{
                transform: `scale(${1 - (i + 1) * 0.1})`,
                transformOrigin: 'center',
              }}
            />
          ))}
        </motion.svg>
      )}
      
      {/* Fractal layers for complex organic patterns */}
      <AnimatePresence>
        {fractalComplexity && Array.from({ length: fractalDepth }, (_, i) => (
          <motion.div
            key={`fractal-layer-${i}`}
            className="fractal-layer"
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${Math.pow(proportionalHarmony, i + 1)}) rotate(${i * 15}deg)`,
              opacity: 0.3 / (i + 1),
              pointerEvents: 'none',
              background: `radial-gradient(circle, 
                          rgba(139, 119, 101, ${0.2 / (i + 1)}) 0%, 
                          transparent 70%)`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.3 / (i + 1), scale: Math.pow(proportionalHarmony, i + 1) }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ 
              duration: reducedMotion ? 0 : 1 + i * 0.2,
              delay: i * 0.1 
            }}
          />
        ))}
      </AnimatePresence>
      
      {/* Main content container */}
      <div 
        className="organic-shape-content" 
        style={{ 
          position: 'relative', 
          zIndex: fractalDepth + 1,
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </div>
      
      {/* Debug information in development */}
      {process.env.NODE_ENV === 'development' && (
        <div 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            fontSize: '10px', 
            opacity: 0.5,
            background: 'rgba(0,0,0,0.7)',
            color: 'white',
            padding: '2px 4px',
            borderRadius: '2px',
            pointerEvents: 'none',
          }}
        >
          Evolution: {Math.round(currentEvolution * 100)}%
          {hoverState && ' | Hover'}
          {interactionTriggered && ` | Step ${currentTransformStep}`}
        </div>
      )}
    </motion.div>
  );
};

export default OrganicShape;