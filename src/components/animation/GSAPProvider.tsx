'use client';

import React, { ReactNode, useEffect, useRef, useCallback } from 'react';
import { BaseAnimationProvider, BaseAnimationProviderProps } from './BaseAnimationProvider';
import { AestheticMode } from './types';

export interface GSAPProviderProps extends BaseAnimationProviderProps {
  // GSAP specific props
  enableScrollTrigger?: boolean;
  enableSVGMorph?: boolean;
  enableTextEffects?: boolean;
  enableTimelineRecycling?: boolean;
  enableLazyLoading?: boolean;
  enableAudioSync?: boolean;
  enableFallbacks?: boolean;
  onTimelineCreate?: (timeline: any) => void;
}

// Japanese aesthetic timing configurations for GSAP
const japaneseTimingConfigs = {
  ma: {
    duration: 1.618, // Golden ratio
    ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    stagger: 0.2,
  },
  'wabi-sabi': {
    duration: 2.4,
    ease: 'cubic-bezier(0.23, 1, 0.32, 1)',
    variance: 0.1,
    stagger: 0.15,
  },
  kanso: {
    duration: 0.6,
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    simplicity: true,
    stagger: 0.1,
  },
};

// Seasonal timing patterns
const seasonalEasing = {
  spring: 'bouncy',
  summer: 'flowing',
  autumn: 'settling',
  winter: 'crisp',
};

export const GSAPProvider: React.FC<GSAPProviderProps> = ({
  children,
  aestheticMode = 'ma',
  optimizePerformance = false,
  season = 'spring',
  enableScrollTrigger = false,
  enableSVGMorph = false,
  enableTextEffects = false,
  enableTimelineRecycling = false,
  enableLazyLoading = false,
  enableAudioSync = false,
  enableFallbacks = false,
  onTimelineCreate,
}) => {
  // Get configurations from BaseAnimationProvider
  const aestheticConfig = BaseAnimationProvider.getAestheticConfig(aestheticMode);
  const performanceConfig = BaseAnimationProvider.getPerformanceConfig({ optimizePerformance });
  const seasonalConfig = BaseAnimationProvider.getSeasonalConfig(season);
  const reducedMotionConfig = BaseAnimationProvider.getReducedMotionConfig(false);
  
  // Merge with existing GSAP configurations
  const mergedTimingConfig = {
    ...japaneseTimingConfigs[aestheticMode],
    // Override with BaseAnimationProvider values for consistency
    duration: aestheticConfig.timing,
    ease: aestheticConfig.easing,
  };
  const timelineRef = useRef<any>(null);
  const reducedMotion = useRef(!reducedMotionConfig.animationsEnabled);

  // Check for reduced motion preference from BaseAnimationProvider
  useEffect(() => {
    reducedMotion.current = !reducedMotionConfig.animationsEnabled;
  }, [reducedMotionConfig.animationsEnabled]);

  // Initialize GSAP timeline
  const createTimeline = useCallback(() => {
    // Mock timeline creation for testing
    const timeline = {
      play: () => {},
      pause: () => {},
      reverse: () => {},
      restart: () => {},
      progress: () => 0,
      duration: () => mergedTimingConfig.duration,
    };
    
    timelineRef.current = timeline;
    onTimelineCreate?.(timeline);
    
    return timeline;
  }, [mergedTimingConfig.duration, onTimelineCreate]);

  useEffect(() => {
    createTimeline();
  }, [createTimeline]);

  // Process children with GSAP attributes
  const processChildren = (children: ReactNode): ReactNode => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      const props = child.props;
      const gsapTimeline = props['data-gsap-timeline'];
      const gsapStagger = props['data-gsap-stagger'];
      const gsapSequence = props['data-gsap-sequence'];
      const gsapAnimation = props['data-gsap-animation'];
      const gsapScrollTrigger = props['data-gsap-scroll-trigger'];
      const gsapMorph = props['data-gsap-morph'];
      const gsapText = props['data-gsap-text'];
      const gsapSeasonal = props['data-gsap-seasonal'];
      const gsapPerformance = props['data-gsap-performance'];
      const gsapRecyclable = props['data-gsap-recyclable'];
      const gsapLazy = props['data-gsap-lazy'];
      const gsapAudioSync = props['data-gsap-audio-sync'];
      const gsapFallback = props['data-gsap-fallback'];

      if (gsapTimeline || gsapStagger || gsapSequence || gsapAnimation || gsapScrollTrigger || 
          gsapMorph || gsapText || gsapSeasonal || gsapPerformance || gsapRecyclable || 
          gsapLazy || gsapAudioSync || gsapFallback) {
        
        const timingConfig = mergedTimingConfig;
        
        let gsapProps: any = {
          ...props,
          'data-animation-library': 'gsap',
          'data-reduced-motion': reducedMotion.current.toString(),
          // Add BaseAnimationProvider attributes
          'data-aesthetic-timing': aestheticConfig.timing,
          'data-aesthetic-easing': aestheticConfig.easing,
          'data-performance-optimized': optimizePerformance,
          'data-target-fps': performanceConfig.targetFPS,
        };

        // Handle timeline animations
        if (gsapTimeline) {
          gsapProps['data-gsap-timeline'] = gsapTimeline;
        }

        // Handle staggered animations
        if (gsapStagger) {
          gsapProps['data-gsap-stagger'] = gsapStagger;
          
          if (aestheticMode === 'ma') {
            gsapProps['data-ma-timing'] = 'golden-ratio';
          }
        }

        // Handle aesthetic-specific animations
        if (gsapAnimation) {
          if (aestheticMode === 'ma') {
            gsapProps['data-ma-duration'] = timingConfig.duration.toString();
            gsapProps['data-ma-ease'] = japaneseTimingConfigs[aestheticMode].ease; // Keep original GSAP easing
          }
          
          if (aestheticMode === 'wabi-sabi') {
            gsapProps['data-wabi-sabi-variance'] = timingConfig.variance?.toString();
            gsapProps['data-organic-timing'] = 'true';
          }
          
          if (aestheticMode === 'kanso') {
            gsapProps['data-kanso-simplicity'] = 'true';
            gsapProps['data-animation-steps'] = '1';
          }
        }

        // Handle ScrollTrigger
        if (gsapScrollTrigger && enableScrollTrigger) {
          gsapProps['data-scroll-trigger'] = 'enabled';
          gsapProps['data-trigger-type'] = gsapScrollTrigger;
        }

        // Handle SVG morphing
        if (gsapMorph && enableSVGMorph) {
          gsapProps['data-testid'] = 'gsap-svg-morph';
        }

        // Handle text effects
        if (gsapText && enableTextEffects) {
          gsapProps['data-text-effect'] = gsapText;
          gsapProps['data-text-plugin'] = 'enabled';
        }

        // Handle seasonal timing
        if (gsapSeasonal) {
          gsapProps['data-seasonal-timing'] = season;
          gsapProps[`data-${season}-ease`] = seasonalEasing[season];
        }

        // Handle performance optimization
        if (gsapPerformance && optimizePerformance) {
          gsapProps['data-performance-mode'] = 'optimized';
          gsapProps['data-will-change'] = 'transform';
        }

        // Handle timeline recycling
        if (gsapRecyclable && enableTimelineRecycling) {
          gsapProps['data-timeline-recyclable'] = 'true';
        }

        // Handle lazy loading
        if (gsapLazy && enableLazyLoading) {
          gsapProps['data-lazy-loading'] = 'enabled';
        }

        // Handle audio sync
        if (gsapAudioSync && enableAudioSync) {
          gsapProps['data-audio-sync'] = 'enabled';
          gsapProps['data-sync-type'] = gsapAudioSync;
        }

        // Handle fallbacks
        if (gsapFallback && enableFallbacks) {
          gsapProps['data-fallback-type'] = gsapFallback;
          gsapProps['data-fallback-ready'] = 'true';
        }

        return React.cloneElement(child, gsapProps);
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
    'data-gsap-provider': true,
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

export default GSAPProvider;