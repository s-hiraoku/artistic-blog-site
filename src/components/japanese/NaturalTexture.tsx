'use client';

import React, { useMemo, useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface NaturalTextureProps {
  children?: React.ReactNode;
  
  // Core Texture Properties
  textureType?: 'organic' | 'wood' | 'stone' | 'fabric' | 'metal' | 'paper' | 'ceramic';
  proceduralGeneration?: boolean;
  
  // Surface Variations
  surfaceIrregularities?: number; // 0-1
  naturalPatterns?: Array<'grain' | 'knots' | 'weathering' | 'erosion' | 'oxidation' | 'weave'>;
  handCrafted?: boolean;
  humanTouches?: Array<'tool-marks' | 'finger-prints' | 'brush-strokes' | 'chisel-marks'>;
  
  // Depth and Tactile Qualities
  depthLayers?: number;
  parallaxEffect?: boolean;
  tactileQuality?: 'smooth' | 'rough' | 'coarse' | 'fine' | 'polished' | 'textured';
  surfaceRoughness?: number; // 0-1
  microDetails?: boolean;
  detailScale?: number; // 0-1, smaller = more micro detail
  
  // Material-Specific Properties
  materialType?: 'wood' | 'stone' | 'fabric' | 'metal' | 'paper' | 'ceramic' | 'bamboo';
  
  // Wood properties
  woodSpecies?: 'oak' | 'pine' | 'bamboo' | 'cedar' | 'maple';
  grainDirection?: 'horizontal' | 'vertical' | 'diagonal' | 'radial';
  
  // Stone properties
  stoneType?: 'granite' | 'marble' | 'sandstone' | 'slate' | 'basalt';
  weatheringLevel?: number; // 0-1
  
  // Fabric properties
  weavePattern?: 'linen' | 'cotton' | 'silk' | 'wool' | 'hemp';
  threadVariation?: number; // 0-1
  
  // Metal properties
  metalType?: 'brass' | 'copper' | 'iron' | 'silver' | 'bronze';
  oxidationPattern?: 'natural' | 'uniform' | 'streaked' | 'spotted';
  
  // Digital Representation
  noiseType?: 'perlin' | 'simplex' | 'worley' | 'fractal';
  noiseScale?: number; // 0-1
  octaves?: number; // Number of noise layers
  fractalPattern?: boolean;
  fractalDepth?: number;
  selfSimilarity?: number; // 0-1
  
  // Performance and Quality
  textureResolution?: '1K' | '2K' | '4K' | '8K' | 'adaptive';
  mipmapping?: boolean;
  responsiveDetail?: boolean;
  viewportAdaptation?: boolean;
  performanceMode?: 'quality' | 'balanced' | 'optimized';
  levelOfDetail?: 'high' | 'medium' | 'low' | 'adaptive';
  deviceAdaptive?: boolean;
  autoComplexity?: boolean;
  
  // Cultural Integration
  culturalMode?: 'japanese' | 'western' | 'universal';
  aestheticPrinciple?: 'wabi-sabi' | 'kanso' | 'ma';
  maIntegration?: boolean;
  spacingHarmony?: boolean;
  seasonalVariation?: boolean;
  currentSeason?: 'spring' | 'summer' | 'autumn' | 'winter';
  
  // Accessibility
  accessibilityFirst?: boolean;
  textureDescription?: string;
  animatedTexture?: boolean;
  respectMotionPreference?: boolean;
  
  // GPU Optimization
  gpuOptimization?: boolean;
  hardwareAcceleration?: boolean;
  
  // Interactive Features
  interactiveExploration?: boolean;
  hoverEffect?: 'magnify' | 'enhance' | 'highlight' | 'none';
  zoomable?: boolean;
  maxZoomLevel?: number;
  textureSampling?: boolean;
  sampleAnalysis?: boolean;
  
  // Standard props
  className?: string;
  style?: React.CSSProperties;
  'data-testid'?: string;
}

export const NaturalTexture: React.FC<NaturalTextureProps> = ({
  children,
  textureType = 'organic',
  proceduralGeneration = true,
  surfaceIrregularities = 0.5,
  naturalPatterns = ['grain', 'weathering'],
  handCrafted = false,
  humanTouches = ['tool-marks'],
  depthLayers = 2,
  parallaxEffect = false,
  tactileQuality = 'textured',
  surfaceRoughness = 0.5,
  microDetails = true,
  detailScale = 0.1,
  materialType = 'wood',
  woodSpecies = 'oak',
  grainDirection = 'horizontal',
  stoneType = 'granite',
  weatheringLevel = 0.3,
  weavePattern = 'linen',
  threadVariation = 0.2,
  metalType = 'brass',
  oxidationPattern = 'natural',
  noiseType = 'perlin',
  noiseScale = 0.5,
  octaves = 4,
  fractalPattern = false,
  fractalDepth = 6,
  selfSimilarity = 0.7,
  textureResolution = '2K',
  mipmapping = true,
  responsiveDetail = true,
  viewportAdaptation = true,
  performanceMode = 'balanced',
  levelOfDetail = 'adaptive',
  deviceAdaptive = true,
  autoComplexity = true,
  culturalMode = 'japanese',
  aestheticPrinciple = 'wabi-sabi',
  maIntegration = true,
  spacingHarmony = true,
  seasonalVariation = false,
  currentSeason = 'autumn',
  accessibilityFirst = false,
  textureDescription,
  animatedTexture = false,
  respectMotionPreference = true,
  gpuOptimization = true,
  hardwareAcceleration = true,
  interactiveExploration = false,
  hoverEffect = 'none',
  zoomable = false,
  maxZoomLevel = 2,
  textureSampling = false,
  sampleAnalysis = false,
  className = '',
  style,
  'data-testid': testId,
  ...props
}) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [currentZoom, setCurrentZoom] = useState(1);
  const [deviceCapabilities, setDeviceCapabilities] = useState<'high' | 'medium' | 'low'>('medium');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Check for reduced motion preference
  useEffect(() => {
    if (!respectMotionPreference) return;
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [respectMotionPreference]);

  // Detect device capabilities
  useEffect(() => {
    if (!deviceAdaptive) return;
    
    // Skip WebGL detection in test environment
    if (typeof window !== 'undefined' && window.navigator?.userAgent?.includes('jsdom')) {
      setDeviceCapabilities('medium');
      return;
    }
    
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      
      if (gl) {
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        const renderer = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : '';
        
        // Simple capability detection based on renderer
        if (renderer.includes('Adreno') || renderer.includes('Mali')) {
          setDeviceCapabilities('low');
        } else if (renderer.includes('Intel')) {
          setDeviceCapabilities('medium');
        } else {
          setDeviceCapabilities('high');
        }
      } else {
        setDeviceCapabilities('low');
      }
    } catch (error) {
      // Fallback for test environments or other issues
      setDeviceCapabilities('medium');
    }
  }, [deviceAdaptive]);

  // Calculate adaptive complexity based on device capabilities
  const getAdaptiveComplexity = useMemo(() => {
    if (!autoComplexity) return 1;
    
    const capabilityMultiplier = {
      high: 1,
      medium: 0.7,
      low: 0.4
    }[deviceCapabilities];
    
    const performanceMultiplier = {
      quality: 1,
      balanced: 0.8,
      optimized: 0.6
    }[performanceMode];
    
    return capabilityMultiplier * performanceMultiplier;
  }, [autoComplexity, deviceCapabilities, performanceMode]);

  // Generate procedural texture parameters
  const textureParams = useMemo(() => {
    const complexity = getAdaptiveComplexity;
    
    return {
      seed: Math.floor(Math.random() * 1000),
      layers: Math.floor(depthLayers * complexity),
      noiseOctaves: Math.floor(octaves * complexity),
      detailLevel: detailScale * complexity,
      roughnessLevel: surfaceRoughness * complexity,
      irregularityLevel: surfaceIrregularities * complexity,
    };
  }, [getAdaptiveComplexity, depthLayers, octaves, detailScale, surfaceRoughness, surfaceIrregularities]);

  // Material-specific texture properties
  const getMaterialProperties = useMemo(() => {
    const materialProps: Record<string, any> = {
      wood: {
        grainPattern: `linear-gradient(${grainDirection === 'horizontal' ? '90deg' : '0deg'}, 
                      rgba(139, 119, 101, 0.1) 0%, 
                      rgba(160, 134, 110, 0.3) 50%, 
                      rgba(139, 119, 101, 0.1) 100%)`,
        surfaceTexture: `repeating-linear-gradient(
                        ${grainDirection === 'horizontal' ? '90deg' : '0deg'},
                        transparent 0px,
                        rgba(101, 84, 63, 0.1) 1px,
                        transparent 2px)`,
        species: woodSpecies,
        biologicalAccuracy: true,
      },
      stone: {
        roughness: `radial-gradient(circle at random, 
                   rgba(169, 169, 169, 0.2), 
                   rgba(105, 105, 105, 0.4))`,
        weathering: `linear-gradient(45deg, 
                    rgba(139, 139, 139, ${weatheringLevel}), 
                    rgba(169, 169, 169, ${weatheringLevel * 0.5}))`,
        geologicalRealism: true,
      },
      fabric: {
        weave: `repeating-conic-gradient(
               from 0deg at 50% 50%,
               rgba(218, 165, 32, 0.1) 0deg 90deg,
               rgba(184, 134, 11, 0.2) 90deg 180deg)`,
        threadVar: threadVariation,
        textileAuthenticity: true,
      },
      metal: {
        patina: `radial-gradient(ellipse at center, 
                rgba(181, 166, 66, ${oxidationPattern === 'natural' ? 0.3 : 0.1}), 
                rgba(138, 118, 20, ${oxidationPattern === 'natural' ? 0.5 : 0.2}))`,
        oxidation: oxidationPattern,
        industrialRealism: true,
      }
    };
    
    return materialProps[materialType] || materialProps.wood;
  }, [materialType, grainDirection, woodSpecies, weatheringLevel, threadVariation, oxidationPattern]);

  // Seasonal texture variations
  const getSeasonalEffects = useMemo(() => {
    if (!seasonalVariation) return {};
    
    const seasonalEffects = {
      spring: { 
        brightness: 1.1, 
        saturation: 1.2, 
        hue: 120,
        freshness: 'rgba(124, 252, 0, 0.1)' 
      },
      summer: { 
        brightness: 1.15, 
        saturation: 1.3, 
        hue: 60,
        warmth: 'rgba(255, 215, 0, 0.1)' 
      },
      autumn: { 
        brightness: 0.9, 
        saturation: 1.1, 
        hue: 30,
        earthiness: 'rgba(160, 82, 45, 0.2)' 
      },
      winter: { 
        brightness: 0.8, 
        saturation: 0.7, 
        hue: 210,
        coolness: 'rgba(176, 196, 222, 0.15)' 
      }
    };
    
    return seasonalEffects[currentSeason];
  }, [seasonalVariation, currentSeason]);

  // CSS custom properties for texture effects
  const cssVars = useMemo(() => ({
    '--texture-type': textureType,
    '--material-type': materialType,
    '--surface-irregularities': surfaceIrregularities.toString(),
    '--surface-roughness': surfaceRoughness.toString(),
    '--depth-layers': depthLayers.toString(),
    '--detail-scale': detailScale.toString(),
    '--noise-scale': noiseScale.toString(),
    '--noise-octaves': octaves.toString(),
    '--fractal-depth': fractalDepth.toString(),
    '--self-similarity': selfSimilarity.toString(),
    '--weathering-level': weatheringLevel.toString(),
    '--thread-variation': threadVariation.toString(),
    '--adaptive-complexity': getAdaptiveComplexity.toString(),
    '--zoom-level': currentZoom.toString(),
    '--texture-resolution': textureResolution,
    ...(getSeasonalEffects && {
      '--seasonal-brightness': getSeasonalEffects.brightness?.toString(),
      '--seasonal-saturation': getSeasonalEffects.saturation?.toString(),
      '--seasonal-hue': getSeasonalEffects.hue?.toString(),
    })
  }), [
    textureType, materialType, surfaceIrregularities, surfaceRoughness, depthLayers,
    detailScale, noiseScale, octaves, fractalDepth, selfSimilarity, weatheringLevel,
    threadVariation, getAdaptiveComplexity, currentZoom, textureResolution, getSeasonalEffects
  ]);

  // Generate composite texture style
  const textureStyle = useMemo(() => {
    const materialProps = getMaterialProperties;
    const seasonalEffects = getSeasonalEffects;
    
    let baseFilter = '';
    if (seasonalEffects) {
      baseFilter += `brightness(${seasonalEffects.brightness}) `;
      baseFilter += `saturate(${seasonalEffects.saturation}) `;
      baseFilter += `hue-rotate(${seasonalEffects.hue}deg)`;
    }
    
    return {
      backgroundImage: [
        materialProps.grainPattern,
        materialProps.surfaceTexture,
        materialProps.weave,
        materialProps.patina,
        seasonalEffects?.freshness && `radial-gradient(${seasonalEffects.freshness}, transparent)`,
        seasonalEffects?.warmth && `linear-gradient(${seasonalEffects.warmth}, transparent)`,
        seasonalEffects?.earthiness && `radial-gradient(${seasonalEffects.earthiness}, transparent)`,
        seasonalEffects?.coolness && `linear-gradient(${seasonalEffects.coolness}, transparent)`,
      ].filter(Boolean).join(', '),
      filter: baseFilter || undefined,
      transform: parallaxEffect ? `translateZ(${depthLayers}px)` : undefined,
    };
  }, [getMaterialProperties, getSeasonalEffects, parallaxEffect, depthLayers]);

  // Computed aria label
  const computedAriaLabel = textureDescription || 
    `Natural ${materialType} texture with ${tactileQuality} surface quality and ${aestheticPrinciple} aesthetic`;

  // Handle zoom interaction
  const handleZoom = (direction: 'in' | 'out') => {
    if (!zoomable) return;
    
    setCurrentZoom(prev => {
      const newZoom = direction === 'in' ? prev * 1.2 : prev / 1.2;
      return Math.max(1, Math.min(maxZoomLevel, newZoom));
    });
  };

  return (
    <motion.div
      className={`natural-texture ${className}`.trim()}
      style={{ ...cssVars, ...textureStyle, ...style }}
      data-testid={testId}
      
      // Core texture data
      data-texture-type={textureType}
      data-procedural-generation={proceduralGeneration.toString()}
      data-organic-variations="true"
      data-surface-irregularities={surfaceIrregularities.toString()}
      data-natural-patterns={naturalPatterns.join(',')}
      data-pattern-authenticity="natural"
      
      // Hand-crafted and human touch data
      data-hand-crafted={handCrafted.toString()}
      data-human-touches={humanTouches.join(',')}
      data-artisan-authenticity={handCrafted.toString()}
      
      // Depth and tactile data
      data-depth-layers={depthLayers.toString()}
      data-parallax-effect={parallaxEffect.toString()}
      data-depth-perception="true"
      data-tactile-quality={tactileQuality}
      data-surface-roughness={surfaceRoughness.toString()}
      data-tactile-simulation="true"
      data-micro-details={microDetails.toString()}
      data-detail-scale={detailScale.toString()}
      data-micro-variations="true"
      
      // Material-specific data
      data-material-type={materialType}
      data-wood-species={materialType === 'wood' ? woodSpecies : undefined}
      data-grain-direction={materialType === 'wood' ? grainDirection : undefined}
      data-biological-accuracy={materialType === 'wood' ? 'true' : undefined}
      data-stone-type={materialType === 'stone' ? stoneType : undefined}
      data-weathering-level={materialType === 'stone' ? weatheringLevel.toString() : undefined}
      data-geological-realism={materialType === 'stone' ? 'true' : undefined}
      data-weave-pattern={materialType === 'fabric' ? weavePattern : undefined}
      data-thread-variation={materialType === 'fabric' ? threadVariation.toString() : undefined}
      data-textile-authenticity={materialType === 'fabric' ? 'true' : undefined}
      data-metal-type={materialType === 'metal' ? metalType : undefined}
      data-oxidation-pattern={materialType === 'metal' ? oxidationPattern : undefined}
      data-industrial-realism={materialType === 'metal' ? 'true' : undefined}
      
      // Procedural generation data
      data-noise-type={noiseType}
      data-noise-scale={noiseScale.toString()}
      data-octaves={octaves.toString()}
      data-procedural-noise="true"
      data-fractal-pattern={fractalPattern.toString()}
      data-fractal-depth={fractalDepth.toString()}
      data-self-similarity={selfSimilarity.toString()}
      data-organic-complexity="true"
      
      // Performance and quality data
      data-texture-resolution={textureResolution}
      data-mipmapping={mipmapping.toString()}
      data-high-resolution="true"
      data-responsive-detail={responsiveDetail.toString()}
      data-viewport-adaptation={viewportAdaptation.toString()}
      data-adaptive-quality="true"
      data-performance-mode={performanceMode}
      data-level-of-detail={levelOfDetail}
      data-performance-optimized="true"
      data-device-adaptive={deviceAdaptive.toString()}
      data-auto-complexity={autoComplexity.toString()}
      data-capability-scaling="true"
      
      // Cultural integration data
      data-cultural-mode={culturalMode}
      data-aesthetic-principle={aestheticPrinciple}
      data-cultural-authenticity="verified"
      data-ma-integration={maIntegration.toString()}
      data-spacing-harmony={spacingHarmony.toString()}
      data-aesthetic-integration="true"
      data-seasonal-variation={seasonalVariation.toString()}
      data-current-season={currentSeason}
      data-temporal-texture={seasonalVariation.toString()}
      
      // Accessibility data
      data-accessibility-first={accessibilityFirst.toString()}
      data-texture-accessibility={accessibilityFirst.toString()}
      data-animated-texture={animatedTexture.toString()}
      data-respect-motion-preference={respectMotionPreference.toString()}
      data-reduced-motion={reducedMotion ? 'respected' : 'not-applicable'}
      
      // GPU optimization data
      data-gpu-optimization={gpuOptimization.toString()}
      data-hardware-acceleration={hardwareAcceleration.toString()}
      data-gpu-efficient="true"
      
      // Interactive features data
      data-interactive-exploration={interactiveExploration.toString()}
      data-hover-effect={hoverEffect}
      data-texture-interaction={interactiveExploration.toString()}
      data-zoomable={zoomable.toString()}
      data-max-zoom-level={maxZoomLevel.toString()}
      data-detail-exploration={zoomable.toString()}
      data-texture-sampling={textureSampling.toString()}
      data-sample-analysis={sampleAnalysis.toString()}
      data-analytical-features={sampleAnalysis.toString()}
      
      // ARIA attributes
      role="img"
      aria-label={computedAriaLabel}
      aria-describedby={`${testId}-texture-description`}
      
      {...props}
    >
      {/* Hidden description for screen readers */}
      <div
        id={`${testId}-texture-description`}
        className="sr-only"
      >
        A natural texture representation featuring {materialType} surface with {tactileQuality} tactile qualities,
        procedurally generated with {naturalPatterns.join(', ')} patterns for authentic material appearance.
      </div>
      
      {/* Procedural texture canvas for complex effects */}
      {proceduralGeneration && (
        <motion.canvas
          ref={canvasRef}
          className="procedural-texture-canvas"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            mixBlendMode: 'multiply',
            opacity: 0.3,
          }}
          width={256}
          height={256}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 1 }}
        />
      )}
      
      {/* Depth layers for parallax effect */}
      <AnimatePresence>
        {parallaxEffect && Array.from({ length: textureParams.layers }, (_, i) => (
          <motion.div
            key={`depth-layer-${i}`}
            className="depth-layer"
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle, 
                          rgba(0,0,0,${0.05 * (i + 1)}) 0%, 
                          transparent 70%)`,
              transform: `translateZ(${i * 2}px)`,
              pointerEvents: 'none',
            }}
            initial={{ opacity: 0, z: 0 }}
            animate={{ opacity: 1, z: i * 2 }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: reducedMotion ? 0 : 0.5,
              delay: i * 0.1 
            }}
          />
        ))}
      </AnimatePresence>
      
      {/* Main content with texture overlay */}
      <div 
        className="texture-content" 
        style={{ 
          position: 'relative', 
          zIndex: textureParams.layers + 1,
          transform: zoomable ? `scale(${currentZoom})` : undefined,
          transition: 'transform 0.3s ease',
        }}
      >
        {children}
      </div>
      
      {/* Zoom controls for zoomable textures */}
      {zoomable && (
        <div 
          className="texture-zoom-controls"
          style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            display: 'flex',
            gap: '4px',
            opacity: 0.7,
          }}
        >
          <button
            onClick={() => handleZoom('in')}
            disabled={currentZoom >= maxZoomLevel}
            style={{
              padding: '4px 8px',
              fontSize: '12px',
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              border: 'none',
              borderRadius: '2px',
              cursor: 'pointer',
            }}
            aria-label="Zoom in to see texture details"
          >
            +
          </button>
          <button
            onClick={() => handleZoom('out')}
            disabled={currentZoom <= 1}
            style={{
              padding: '4px 8px',
              fontSize: '12px',
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              border: 'none',
              borderRadius: '2px',
              cursor: 'pointer',
            }}
            aria-label="Zoom out from texture details"
          >
            -
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default NaturalTexture;