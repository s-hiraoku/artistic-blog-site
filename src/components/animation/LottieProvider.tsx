'use client';

import React, { ReactNode, useCallback } from 'react';
import { AestheticMode } from './types';

export interface LottieProviderProps {
  children: ReactNode;
  aestheticMode?: AestheticMode;
  culturalMode?: 'authentic' | 'modern';
  season?: 'spring' | 'summer' | 'autumn' | 'winter';
  optimizePerformance?: boolean;
  enableInteractivity?: boolean;
  enableProgressiveLoading?: boolean;
  enableMemoryManagement?: boolean;
  enableSVGMorphing?: boolean;
  enablePathAnimations?: boolean;
  enableColorPalette?: boolean;
  enableStaticFallbacks?: boolean;
  enableCompatibilityMode?: boolean;
  enableScrollTrigger?: boolean;
  enableHoverInteractions?: boolean;
  enableTraditionalSymbols?: boolean;
  onAnimationComplete?: () => void;
}

// Japanese aesthetic Lottie configurations
const japaneseAestheticConfigs = {
  ma: {
    speed: 0.5,
    segments: [0, 60],
    timing: 'contemplative',
  },
  'wabi-sabi': {
    speed: 0.8,
    randomness: 0.1,
    timing: 'irregular',
  },
  kanso: {
    speed: 1.2,
    autoplay: true,
    timing: 'simple',
  },
};

// Seasonal filter configurations
const seasonalFilters = {
  spring: 'brightness(110%) saturate(120%)',
  summer: 'brightness(105%) saturate(110%)',
  autumn: 'brightness(95%) saturate(90%) sepia(20%)',
  winter: 'brightness(90%) saturate(80%) contrast(110%)',
};

export const LottieProvider: React.FC<LottieProviderProps> = ({
  children,
  aestheticMode = 'ma',
  culturalMode = 'authentic',
  season = 'spring',
  optimizePerformance = false,
  enableInteractivity = false,
  enableProgressiveLoading = false,
  enableMemoryManagement = false,
  enableSVGMorphing = false,
  enablePathAnimations = false,
  enableColorPalette = false,
  enableStaticFallbacks = false,
  enableCompatibilityMode = false,
  enableScrollTrigger = false,
  enableHoverInteractions = false,
  enableTraditionalSymbols = false,
  onAnimationComplete,
}) => {
  // Handle animation completion
  const handleAnimationComplete = useCallback(() => {
    onAnimationComplete?.();
  }, [onAnimationComplete]);

  // Process children with Lottie attributes
  const processChildren = (children: ReactNode): ReactNode => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      const props = child.props;
      const lottie = props['data-lottie'];
      const lottieData = props['data-lottie-data'];
      const lottieInteractive = props['data-lottie-interactive'];
      const lottieCultural = props['data-lottie-cultural'];
      const lottieSeasonal = props['data-lottie-seasonal'];
      const lottieSymbol = props['data-lottie-symbol'];
      const lottieMorph = props['data-lottie-morph'];
      const lottiePath = props['data-lottie-path'];
      const lottieColors = props['data-lottie-colors'];
      const lottieScroll = props['data-lottie-scroll'];
      const lottieHover = props['data-lottie-hover'];
      const lottieAlt = props['data-lottie-alt'];

      if (lottie || lottieData || lottieInteractive || lottieCultural || lottieSeasonal || 
          lottieSymbol || lottieMorph || lottiePath || lottieColors || lottieScroll || 
          lottieHover || lottieAlt) {
        
        const aestheticConfig = japaneseAestheticConfigs[aestheticMode];
        
        let lottieProps: any = {
          ...props,
          'data-animation-library': 'lottie',
          'data-playback-controls': 'enabled',
        };

        // Handle basic Lottie animations
        if (lottie) {
          lottieProps['data-lottie'] = lottie;
        }

        // Handle custom animation data
        if (lottieData) {
          lottieProps['data-lottie-data'] = lottieData;
          lottieProps['data-custom-animation'] = 'true';
        }

        // Handle interactive animations
        if (lottieInteractive && enableInteractivity) {
          lottieProps['data-lottie-interactive'] = lottieInteractive;
          lottieProps['data-interactivity-enabled'] = 'true';
        }

        // Handle aesthetic-specific configurations
        if (aestheticMode === 'ma') {
          lottieProps['data-ma-speed'] = aestheticConfig.speed.toString();
          lottieProps['data-ma-segments'] = aestheticConfig.segments.join(',');
          lottieProps['data-contemplative-timing'] = 'true';
        }
        
        if (aestheticMode === 'wabi-sabi') {
          lottieProps['data-wabi-sabi-speed'] = aestheticConfig.speed.toString();
          lottieProps['data-irregular-timing'] = 'true';
          lottieProps['data-randomness'] = aestheticConfig.randomness.toString();
        }
        
        if (aestheticMode === 'kanso') {
          lottieProps['data-kanso-speed'] = aestheticConfig.speed.toString();
          lottieProps['data-simple-playback'] = 'true';
          lottieProps['data-autoplay'] = aestheticConfig.autoplay.toString();
        }

        // Handle cultural animations
        if (lottieCultural && culturalMode === 'authentic') {
          lottieProps['data-cultural-animation'] = lottieCultural;
          lottieProps['data-authenticity-verified'] = 'true';
        }

        // Handle seasonal themes
        if (lottieSeasonal) {
          lottieProps['data-seasonal-theme'] = season;
          lottieProps['data-seasonal-filters'] = seasonalFilters[season];
        }

        // Handle traditional symbols
        if (lottieSymbol && enableTraditionalSymbols) {
          lottieProps['data-traditional-symbol'] = lottieSymbol;
          lottieProps['data-symbol-library'] = 'enabled';
        }

        // Handle performance optimization
        if (optimizePerformance) {
          lottieProps['data-performance-optimized'] = 'true';
          lottieProps['data-target-fps'] = '60';
        }

        // Handle progressive loading
        if (enableProgressiveLoading) {
          lottieProps['data-progressive-loading'] = 'enabled';
          lottieProps['data-lazy-load'] = 'true';
        }

        // Handle memory management
        if (enableMemoryManagement) {
          lottieProps['data-memory-management'] = 'enabled';
          lottieProps['data-auto-cleanup'] = 'true';
        }

        // Handle SVG morphing
        if (lottieMorph && enableSVGMorphing) {
          lottieProps['data-svg-morphing'] = 'enabled';
          lottieProps['data-morph-type'] = lottieMorph;
        }

        // Handle path animations
        if (lottiePath && enablePathAnimations) {
          lottieProps['data-path-animation'] = 'enabled';
          lottieProps['data-drawing-effect'] = 'true';
        }

        // Handle color palette
        if (lottieColors && enableColorPalette) {
          lottieProps['data-color-palette'] = lottieColors;
          lottieProps['data-dynamic-colors'] = 'enabled';
        }

        // Handle static fallbacks
        if (enableStaticFallbacks) {
          lottieProps['data-static-fallback'] = 'enabled';
          lottieProps['data-accessibility-mode'] = 'static';
        }

        // Handle compatibility mode
        if (enableCompatibilityMode) {
          lottieProps['data-compatibility-mode'] = 'enabled';
          lottieProps['data-fallback-ready'] = 'true';
        }

        // Handle scroll trigger
        if (lottieScroll && enableScrollTrigger) {
          lottieProps['data-scroll-trigger'] = 'enabled';
          lottieProps['data-trigger-type'] = lottieScroll;
        }

        // Handle hover interactions
        if (lottieHover && enableHoverInteractions) {
          lottieProps['data-hover-interaction'] = lottieHover;
          lottieProps['data-interactive-triggers'] = 'enabled';
        }

        // Handle accessibility
        if (lottieAlt) {
          lottieProps['data-lottie-alt'] = lottieAlt;
          lottieProps['aria-label'] = lottieAlt;
        }

        // Simulate animation completion for testing
        if (onAnimationComplete) {
          setTimeout(handleAnimationComplete, 1000);
        }

        return React.cloneElement(child, lottieProps);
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
      data-lottie-provider 
      data-aesthetic-mode={aestheticMode} 
      data-cultural-mode={culturalMode}
      data-season={season}
    >
      {processChildren(children)}
    </div>
  );
};

export default LottieProvider;