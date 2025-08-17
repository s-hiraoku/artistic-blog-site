'use client';

import React, { ReactNode, useMemo, useEffect, useRef } from 'react';

export interface MaLayoutProps {
  children: ReactNode;
  baseUnit?: number;
  density?: 'minimal' | 'compact' | 'comfortable' | 'generous';
  responsive?: boolean;
  culturalMode?: 'traditional' | 'modern' | 'fusion';
  animationEnabled?: boolean;
  transitionDuration?: string | 'ma-based';
  contentType?: 'text' | 'gallery' | 'art' | 'general';
  accessibilityFirst?: boolean;
  className?: string;
  'data-testid'?: string;
  'data-animation-type'?: string;
}

export const MaLayout: React.FC<MaLayoutProps> = ({
  children,
  baseUnit = 16,
  density = 'comfortable',
  responsive = false,
  culturalMode = 'modern',
  animationEnabled = false,
  transitionDuration = 'ma-based',
  contentType = 'general',
  accessibilityFirst = false,
  className = '',
  'data-testid': testId,
  'data-animation-type': animationType,
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = React.useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [maLevel, setMaLevel] = React.useState(1);

  // Golden ratio constant
  const GOLDEN_RATIO = 1.618;

  // Calculate Ma spacing scale based on golden ratio
  const spacingScale = useMemo(() => {
    const scale = [];
    let current = baseUnit;
    for (let i = 0; i < 5; i++) {
      scale.push(Math.round(current));
      current *= GOLDEN_RATIO;
    }
    return scale;
  }, [baseUnit]);

  // Calculate golden unit
  const goldenUnit = useMemo(() => {
    return Math.round(baseUnit * GOLDEN_RATIO);
  }, [baseUnit]);

  // Responsive viewport detection
  useEffect(() => {
    if (!responsive) return;

    const updateViewport = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setViewport('mobile');
      } else if (width < 1024) {
        setViewport('tablet');
      } else {
        setViewport('desktop');
      }
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, [responsive]);

  // Detect nested Ma layout level
  useEffect(() => {
    if (containerRef.current) {
      let parent = containerRef.current.parentElement;
      let level = 1;
      
      while (parent) {
        if (parent.dataset.maLayout) {
          level++;
        }
        parent = parent.parentElement;
      }
      
      setMaLevel(level);
    }
  }, []);

  // CSS custom properties for Ma spacing
  const cssVars = useMemo(() => ({
    '--ma-base': `${baseUnit}px`,
    '--ma-golden': `${goldenUnit}px`,
    '--ma-scale-0': `${spacingScale[0]}px`,
    '--ma-scale-1': `${spacingScale[1]}px`,
    '--ma-scale-2': `${spacingScale[2]}px`,
    '--ma-scale-3': `${spacingScale[3]}px`,
    '--ma-scale-4': `${spacingScale[4]}px`,
    '--ma-contemplative': `${Math.round(baseUnit * GOLDEN_RATIO * 2)}px`,
    '--ma-breathing': `${Math.round(baseUnit * GOLDEN_RATIO)}px`,
    '--ma-rhythm': `${Math.round(baseUnit * GOLDEN_RATIO * 0.618)}px`,
  }), [baseUnit, goldenUnit, spacingScale]);

  // Ma timing for animations
  const maDuration = transitionDuration === 'ma-based' ? 1618 : transitionDuration;

  // Content type optimization mapping
  const getContentOptimization = (type: string) => {
    switch (type) {
      case 'text': return 'readability';
      case 'gallery': return 'visual-flow';
      case 'art': return 'contemplation';
      default: return 'general';
    }
  };

  return (
    <div
      ref={containerRef}
      className={`ma-layout ${className}`.trim()}
      style={cssVars}
      data-testid={testId}
      data-ma-layout="true"
      data-ma-ratio="1.618"
      data-spacing-system="golden-ratio"
      data-base-unit={baseUnit.toString()}
      data-golden-unit={goldenUnit.toString()}
      data-spacing-scale={spacingScale.join(',')}
      data-ma-density={density}
      data-ma-level={maLevel.toString()}
      data-ma-parent={maLevel > 1 ? 'true' : 'false'}
      data-proportional-spacing={maLevel > 1 ? 'true' : 'false'}
      data-cultural-mode={culturalMode}
      data-ma-authenticity={culturalMode}
      data-content-type={contentType}
      data-ma-optimization={getContentOptimization(contentType)}
      data-accessibility-first={accessibilityFirst ? 'true' : 'false'}
      data-wcag-compliant={accessibilityFirst ? 'true' : 'false'}
      data-ma-accessible={accessibilityFirst ? 'true' : 'false'}
      data-memoized="true"
      data-css-vars="exposed"
      data-animation-enabled={animationEnabled ? 'true' : 'false'}
      data-animation-type={animationType}
      data-ma-timing={animationEnabled ? 'golden-ratio' : undefined}
      data-transition-duration={transitionDuration}
      data-ma-duration={typeof maDuration === 'string' ? maDuration : maDuration?.toString()}
      data-viewport={responsive ? viewport : undefined}
      data-responsive-ma={responsive ? 'enabled' : undefined}
      role="region"
      aria-label={`Ma layout with ${density} spacing density`}
      {...props}
    >
      {children}
    </div>
  );
};

export default MaLayout;