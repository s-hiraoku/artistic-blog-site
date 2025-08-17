'use client';

import React, { ReactNode } from 'react';
import { BaseAnimationProvider, BaseAnimationProviderProps } from './BaseAnimationProvider';
import { AestheticMode } from './types';

export interface ReactSpringProviderProps extends BaseAnimationProviderProps {
  // React Spring specific props
  enableInteractivePhysics?: boolean;
  enableMomentumScroll?: boolean;
  enableElasticBoundaries?: boolean;
  enableValueRecycling?: boolean;
  enableHardwareAcceleration?: boolean;
  enableChaining?: boolean;
  enableParallax?: boolean;
  enableMorphing?: boolean;
  enableFallbacks?: boolean;
  enableInterruptionHandling?: boolean;
}

// Japanese aesthetic spring configurations
const japaneseSpringConfigs = {
  ma: {
    tension: 100,
    friction: 20,
    precision: 0.01,
    clamp: true,
    timing: 'deliberate',
  },
  'wabi-sabi': {
    tension: 150,
    friction: 25,
    precision: 0.001,
    velocity: 0.1,
    timing: 'organic',
  },
  kanso: {
    tension: 200,
    friction: 30,
    precision: 0.1,
    restVelocityThreshold: 0.01,
    timing: 'efficient',
  },
};

// Seasonal spring energy patterns
const seasonalSpringEnergy = {
  spring: 'bouncy',
  summer: 'flowing',
  autumn: 'settling',
  winter: 'crisp',
};

export const ReactSpringProvider: React.FC<ReactSpringProviderProps> = ({
  children,
  aestheticMode = 'ma',
  optimizePerformance = false,
  season = 'spring',
  enableInteractivePhysics = false,
  enableMomentumScroll = false,
  enableElasticBoundaries = false,
  enableValueRecycling = false,
  enableHardwareAcceleration = false,
  enableChaining = false,
  enableParallax = false,
  enableMorphing = false,
  enableFallbacks = false,
  enableInterruptionHandling = false,
}) => {
  // Get configurations from BaseAnimationProvider
  const aestheticConfig = BaseAnimationProvider.getAestheticConfig(aestheticMode);
  const performanceConfig = BaseAnimationProvider.getPerformanceConfig({ optimizePerformance });
  const seasonalConfig = BaseAnimationProvider.getSeasonalConfig(season);
  
  // Merge with existing spring configurations
  const mergedSpringConfig = {
    ...japaneseSpringConfigs[aestheticMode],
    // Override with BaseAnimationProvider values for consistency
    timing: aestheticConfig.timing,
    easing: aestheticConfig.easing,
  };
  // Process children with React Spring attributes
  const processChildren = (children: ReactNode): ReactNode => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      const props = child.props;
      const spring = props['data-spring'];
      const springTrail = props['data-spring-trail'];
      const springTransition = props['data-spring-transition'];
      const springDrag = props['data-spring-drag'];
      const springScroll = props['data-spring-scroll'];
      const springBoundaries = props['data-spring-boundaries'];
      const springChain = props['data-spring-chain'];
      const springParallax = props['data-spring-parallax'];
      const springMorph = props['data-spring-morph'];
      const springSeasonal = props['data-spring-seasonal'];

      if (spring || springTrail || springTransition || springDrag || springScroll || 
          springBoundaries || springChain || springParallax || springMorph || springSeasonal) {
        
        const springConfig = mergedSpringConfig;
        
        let springProps: any = {
          ...props,
          'data-animation-library': 'react-spring',
          'data-spring-component': 'div',
          'data-spring-config': JSON.stringify(springConfig),
          // Add BaseAnimationProvider attributes
          'data-aesthetic-timing': aestheticConfig.timing,
          'data-aesthetic-easing': aestheticConfig.easing,
          'data-performance-optimized': optimizePerformance,
          'data-target-fps': performanceConfig.targetFPS,
        };

        // Handle basic spring animations
        if (spring) {
          springProps['data-spring'] = spring;
        }

        // Handle trail animations
        if (springTrail) {
          springProps['data-spring-trail'] = springTrail;
          springProps['data-trail-count'] = springTrail;
        }

        // Handle transition animations
        if (springTransition) {
          springProps['data-spring-transition'] = springTransition;
          springProps['data-transition-type'] = springTransition;
        }

        // Handle aesthetic-specific configurations
        if (aestheticMode === 'ma') {
          springProps['data-ma-timing'] = japaneseSpringConfigs[aestheticMode].timing; // Keep original spring timing descriptor
        }
        
        if (aestheticMode === 'wabi-sabi') {
          springProps['data-organic-motion'] = 'true';
        }
        
        if (aestheticMode === 'kanso') {
          springProps['data-efficient-motion'] = 'true';
        }

        // Handle interactive physics
        if (springDrag && enableInteractivePhysics) {
          springProps['data-spring-drag'] = springDrag;
          springProps['data-physics-enabled'] = 'true';
        }

        // Handle momentum scroll
        if (springScroll && enableMomentumScroll) {
          springProps['data-momentum-scroll'] = 'enabled';
          springProps['data-scroll-physics'] = 'spring';
        }

        // Handle elastic boundaries
        if (springBoundaries && enableElasticBoundaries) {
          springProps['data-elastic-boundaries'] = 'enabled';
          springProps['data-boundary-type'] = 'spring';
        }

        // Handle performance optimization
        if (optimizePerformance) {
          springProps['data-performance-optimized'] = 'true';
          springProps['data-target-fps'] = '60';
        }

        // Handle value recycling
        if (enableValueRecycling) {
          springProps['data-value-recycling'] = 'enabled';
        }

        // Handle hardware acceleration
        if (enableHardwareAcceleration) {
          springProps['data-hardware-acceleration'] = 'enabled';
          springProps['data-gpu-optimized'] = 'true';
        }

        // Handle chaining
        if (springChain && enableChaining) {
          springProps['data-spring-chain'] = springChain;
          springProps['data-chain-enabled'] = 'true';
        }

        // Handle parallax
        if (springParallax && enableParallax) {
          springProps['data-parallax-spring'] = 'enabled';
          springProps['data-parallax-type'] = springParallax;
        }

        // Handle morphing
        if (springMorph && enableMorphing) {
          springProps['data-spring-morphing'] = 'enabled';
          springProps['data-morph-type'] = springMorph;
        }

        // Handle seasonal configurations
        if (springSeasonal) {
          springProps['data-seasonal-spring'] = season;
          springProps['data-spring-energy'] = seasonalSpringEnergy[season];
        }

        // Handle fallbacks
        if (enableFallbacks) {
          springProps['data-fallback-enabled'] = 'true';
          springProps['data-fallback-type'] = 'css-transition';
        }

        // Handle interruption handling
        if (enableInterruptionHandling) {
          springProps['data-interruption-handling'] = 'enabled';
          springProps['data-graceful-interruption'] = 'true';
        }

        return React.cloneElement(child, springProps);
      }

      // Process children recursively
      if (child.props.children) {
        return React.cloneElement(child, {
          children: processChildren(child.props.children),
        });
      }

      return child;
    });
  };

  // Get common provider props from BaseAnimationProvider  
  const commonProps = {
    'data-react-spring-provider': true,
    'data-aesthetic-mode': aestheticMode,
    'data-aesthetic-timing': aestheticConfig.timing,
    'data-aesthetic-easing': aestheticConfig.easing,
    'data-performance-optimized': optimizePerformance,
    'data-target-fps': performanceConfig.targetFPS,
    'data-seasonal-energy': seasonalConfig.energy,
    'data-seasonal-temperament': seasonalConfig.temperament,
    'data-season': season,
  };

  return (
    <div {...commonProps}>
      {processChildren(children)}
    </div>
  );
};

export default ReactSpringProvider;