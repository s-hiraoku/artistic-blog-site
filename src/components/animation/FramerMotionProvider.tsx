'use client';

import React, { ReactNode } from 'react';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import { BaseAnimationProvider, BaseAnimationProviderProps } from './BaseAnimationProvider';
import { AestheticMode } from './types';

export interface FramerMotionProviderProps extends BaseAnimationProviderProps {
  // Additional Framer Motion specific props
}

// Use functional component approach that leverages BaseAnimationProvider
export const FramerMotionProvider: React.FC<FramerMotionProviderProps> = ({
  children,
  aestheticMode = 'ma',
  optimizePerformance = false,
  season = 'spring'
}) => {
  // Get configurations from BaseAnimationProvider
  const aestheticConfig = BaseAnimationProvider.getAestheticConfig(aestheticMode);
  const performanceConfig = BaseAnimationProvider.getPerformanceConfig({ optimizePerformance });
  const seasonalConfig = BaseAnimationProvider.getSeasonalConfig(season);
  const reducedMotionConfig = BaseAnimationProvider.getReducedMotionConfig(false);
  
  const prefersReducedMotion = !reducedMotionConfig.animationsEnabled;

  const processChildren = (children: ReactNode): ReactNode => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) {
        return child;
      }

      const props = child.props;
      const gestureType = props['data-gesture'];
      const animationType = props['data-animation'];
      const layoutId = props['data-layout-id'];
      const animatePresence = props['data-animate-presence'];
      const scrollAnimation = props['data-scroll-animation'];
      const parallax = props['data-parallax'];
      const transform = props['data-transform'];

      if (animatePresence) {
        return (
          <AnimatePresence mode="wait">
            {React.cloneElement(child, {
              ...props,
              'data-animate-presence': true,
            })}
          </AnimatePresence>
        );
      }

      if (gestureType || animationType || layoutId || scrollAnimation || parallax) {
        let motionProps: any = {
          ...props,
          'data-aesthetic-timing': aestheticMode,
          'data-reduced-motion': prefersReducedMotion.toString(),
        };

        if (gestureType === 'drag') {
          motionProps['data-gesture-type'] = 'drag';
        }

        if (gestureType === 'hover') {
          const hoverScale = aestheticMode === 'kanso' ? 1.01 : 1.02;
          const hoverConfig = { scale: hoverScale };
          motionProps['data-while-hover'] = JSON.stringify(hoverConfig);
        }

        if (gestureType === 'tap') {
          const tapConfig = { scale: 0.98 };
          motionProps['data-while-tap'] = JSON.stringify(tapConfig);
        }

        if (layoutId) {
          motionProps.layoutId = layoutId;
        }

        if (scrollAnimation) {
          // Use BaseAnimationProvider configurations
          const duration = aestheticConfig.timing;
          const ease = aestheticConfig.easing;
          
          motionProps['data-in-view'] = 'true';
          motionProps['data-scroll-animation'] = scrollAnimation;
          motionProps['data-initial'] = JSON.stringify({ opacity: 0, y: 20 });
          motionProps['data-animate'] = JSON.stringify({ opacity: 1, y: 0 });
          motionProps['data-transition'] = JSON.stringify({ duration, ease });
        }

        if (parallax) {
          motionProps['data-parallax'] = 'true';
          motionProps['data-scroll-progress'] = 'tracked';
        }

        if (transform === 'gpu' || optimizePerformance) {
          motionProps['data-hardware-acceleration'] = performanceConfig.hardwareAcceleration ? 'enabled' : 'disabled';
        }

        if (animationType) {
          if (aestheticMode === 'ma' && animationType.includes('fade')) {
            motionProps['data-transition'] = JSON.stringify({
              duration: aestheticConfig.timing,
              ease: aestheticConfig.easing,
            });
          }

          if (aestheticMode === 'wabi-sabi') {
            motionProps['data-imperfection-factor'] = aestheticConfig.imperfectionFactor?.toString() || '0.1';
          }

          if (aestheticMode === 'kanso') {
            motionProps['data-animate'] = JSON.stringify({ opacity: 1 });
          }
        }

        return React.cloneElement(child, {
          ...motionProps,
          'data-motion-component': 'div',
        });
      }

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
    'data-framer-motion-provider': true,
    'data-aesthetic-mode': aestheticMode,
    'data-aesthetic-timing': aestheticConfig.timing,
    'data-aesthetic-easing': aestheticConfig.easing,
    'data-performance-optimized': optimizePerformance,
    'data-target-fps': performanceConfig.targetFPS,
    'data-seasonal-energy': seasonalConfig.energy,
    'data-seasonal-temperament': seasonalConfig.temperament,
    'data-reduced-motion': prefersReducedMotion.toString()
  };

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? 'always' : 'never'}>
      <div {...commonProps}>
        {processChildren(children)}
      </div>
    </MotionConfig>
  );
};

export default FramerMotionProvider;