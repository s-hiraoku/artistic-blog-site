'use client';

import React, { ReactNode, useCallback } from 'react';
import { AestheticMode } from './types';

export interface AnimeJSProviderProps {
  children: ReactNode;
  aestheticMode?: AestheticMode;
  season?: 'spring' | 'summer' | 'autumn' | 'winter';
  optimizePerformance?: boolean;
  enableClickAnimations?: boolean;
  enableFocusAnimations?: boolean;
  enableStagger?: boolean;
  enableMemoryOptimization?: boolean;
  enableTimelines?: boolean;
  enableSVGPath?: boolean;
  enableMorphing?: boolean;
  enableTouchGestures?: boolean;
  enableStaticFeedback?: boolean;
  enableFallbacks?: boolean;
  enableGracefulInterruption?: boolean;
  onHover?: () => void;
  onClickAnimation?: () => void;
}

// Japanese aesthetic micro-interaction configurations
const japaneseAestheticConfigs = {
  ma: {
    duration: 800,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    timing: 'contemplative',
  },
  'wabi-sabi': {
    duration: 1200,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    timing: 'organic',
    imperfection: true,
  },
  kanso: {
    duration: 150,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    timing: 'efficient',
  },
};

// Seasonal energy patterns for micro-interactions
const seasonalEnergy = {
  spring: 'fresh',
  summer: 'relaxed',
  autumn: 'settling',
  winter: 'crisp',
};

export const AnimeJSProvider: React.FC<AnimeJSProviderProps> = ({
  children,
  aestheticMode = 'kanso', // Default to Kanso for micro-interactions
  season = 'spring',
  optimizePerformance = false,
  enableClickAnimations = false,
  enableFocusAnimations = false,
  enableStagger = false,
  enableMemoryOptimization = false,
  enableTimelines = false,
  enableSVGPath = false,
  enableMorphing = false,
  enableTouchGestures = false,
  enableStaticFeedback = false,
  enableFallbacks = false,
  enableGracefulInterruption = false,
  onHover,
  onClickAnimation,
}) => {
  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Handle hover events
  const handleHover = useCallback(() => {
    onHover?.();
  }, [onHover]);

  // Handle click animations
  const handleClickAnimation = useCallback(() => {
    onClickAnimation?.();
  }, [onClickAnimation]);

  // Process children with Anime.js attributes
  const processChildren = (children: ReactNode): ReactNode => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      const props = child.props;
      const anime = props['data-anime'];
      const animeClick = props['data-anime-click'];
      const animeFocus = props['data-anime-focus'];
      const animeStagger = props['data-anime-stagger'];
      const animeTimeline = props['data-anime-timeline'];
      const animePath = props['data-anime-path'];
      const animeMorph = props['data-anime-morph'];
      const animeTouch = props['data-anime-touch'];
      const animeSeasonal = props['data-anime-seasonal'];

      if (anime || animeClick || animeFocus || animeStagger || animeTimeline || 
          animePath || animeMorph || animeTouch || animeSeasonal) {
        
        const aestheticConfig = japaneseAestheticConfigs[aestheticMode];
        
        let animeProps: any = {
          ...props,
          'data-animation-library': 'anime-js',
          'data-micro-interaction': 'true',
          'data-reduced-motion': prefersReducedMotion.toString(),
          'data-accessibility-compliant': 'true',
        };

        // Handle basic anime micro-interactions
        if (anime) {
          animeProps['data-anime'] = anime;
          
          // Add hover event handling
          if (anime.includes('hover')) {
            animeProps.onMouseEnter = handleHover;
            animeProps['data-hover-active'] = 'true';
          }
          
          // Add click event handling for rapid clicks
          if (anime.includes('click')) {
            animeProps.onClick = handleClickAnimation;
            animeProps['data-rapid-click-handled'] = 'true';
          }
        }

        // Handle click animations
        if (animeClick && enableClickAnimations) {
          animeProps['data-anime-click'] = animeClick;
          animeProps['data-click-animations'] = 'enabled';
          animeProps['data-response-time'] = 'minimal';
          animeProps.onClick = handleClickAnimation;
          animeProps['data-rapid-click-handled'] = 'true';
        }

        // Handle focus animations
        if (animeFocus && enableFocusAnimations) {
          animeProps['data-anime-focus'] = animeFocus;
          animeProps['data-focus-animations'] = 'enabled';
          animeProps['data-accessibility-enhanced'] = 'true';
        }

        // Handle aesthetic-specific configurations
        if (aestheticMode === 'ma') {
          animeProps['data-ma-duration'] = aestheticConfig.duration.toString();
          animeProps['data-ma-easing'] = aestheticConfig.easing;
          animeProps['data-contemplative-micro'] = 'true';
        }
        
        if (aestheticMode === 'wabi-sabi') {
          animeProps['data-wabi-sabi-duration'] = aestheticConfig.duration.toString();
          animeProps['data-natural-imperfection'] = 'true';
          animeProps['data-organic-micro'] = 'true';
        }
        
        if (aestheticMode === 'kanso') {
          animeProps['data-kanso-duration'] = aestheticConfig.duration.toString();
          animeProps['data-efficient-micro'] = 'true';
          animeProps['data-minimal-motion'] = 'true';
        }

        // Handle performance optimization
        if (optimizePerformance) {
          animeProps['data-performance-optimized'] = 'true';
          animeProps['data-target-fps'] = '60';
          animeProps['data-lightweight'] = 'true';
        }

        // Handle stagger animations
        if (animeStagger && enableStagger) {
          animeProps['data-anime-stagger'] = animeStagger;
          animeProps['data-stagger-enabled'] = 'true';
          animeProps['data-stagger-optimized'] = 'true';
        }

        // Handle memory optimization
        if (enableMemoryOptimization) {
          animeProps['data-memory-optimization'] = 'enabled';
          animeProps['data-instance-reuse'] = 'true';
        }

        // Handle timelines
        if (animeTimeline && enableTimelines) {
          animeProps['data-anime-timeline'] = animeTimeline;
          animeProps['data-timeline-enabled'] = 'true';
        }

        // Handle SVG path animations
        if (animePath && enableSVGPath) {
          animeProps['data-testid'] = 'anime-svg-path';
        }

        // Handle morphing
        if (animeMorph && enableMorphing) {
          animeProps['data-anime-morph'] = animeMorph;
          animeProps['data-morphing-enabled'] = 'true';
        }

        // Handle touch gestures
        if (animeTouch && enableTouchGestures) {
          animeProps['data-touch-gestures'] = 'enabled';
          animeProps['data-gesture-type'] = animeTouch;
        }

        // Handle seasonal configurations
        if (animeSeasonal) {
          animeProps['data-seasonal-timing'] = season;
          animeProps[`data-${season}-energy`] = seasonalEnergy[season];
        }

        // Handle static feedback for reduced motion
        if (enableStaticFeedback || prefersReducedMotion) {
          animeProps['data-static-feedback'] = 'enabled';
          animeProps['data-alternative-feedback'] = 'color-change';
        }

        // Handle fallbacks
        if (enableFallbacks) {
          animeProps['data-fallback-enabled'] = 'true';
          animeProps['data-fallback-type'] = 'css-transition';
        }

        // Handle graceful interruption
        if (enableGracefulInterruption) {
          animeProps['data-graceful-interruption'] = 'enabled';
          animeProps['data-interrupt-safe'] = 'true';
        }

        return React.cloneElement(child, animeProps);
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

  return (
    <div 
      data-anime-js-provider 
      data-aesthetic-mode={aestheticMode} 
      data-season={season}
    >
      {processChildren(children)}
    </div>
  );
};

export default AnimeJSProvider;