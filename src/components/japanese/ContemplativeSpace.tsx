'use client';

import React, { ReactNode, useEffect, useRef, useState, useCallback } from 'react';

export interface ContemplativeSpaceProps {
  children: ReactNode;
  depth?: 'shallow' | 'medium' | 'layered' | 'profound';
  temporalMode?: 'normal' | 'slow' | 'timeless' | 'natural';
  focusGuidance?: 'none' | 'gentle' | 'intentional' | 'profound';
  attentionFlow?: 'linear' | 'gentle' | 'spiral' | 'mandala';
  peripheralAwareness?: boolean;
  geometry?: 'rectangular' | 'golden' | 'mandala' | 'spiral';
  environmentAware?: boolean;
  lightingAdaptive?: boolean;
  timeAware?: boolean;
  seasonalMood?: 'spring' | 'summer' | 'autumn' | 'winter';
  dwellContemplatation?: boolean;
  dwellThreshold?: number;
  gentleTransitions?: boolean;
  mindfulInteractions?: boolean;
  tradition?: 'modern' | 'zen-garden' | 'tea-ceremony' | 'shinrin-yoku';
  accessibleContemplation?: boolean;
  multiModalContemplation?: boolean;
  breathingIntegration?: boolean;
  animationCoordination?: boolean;
  className?: string;
  'data-testid'?: string;
  'data-animation-library'?: string;
}

export const ContemplativeSpace: React.FC<ContemplativeSpaceProps> = ({
  children,
  depth = 'medium',
  temporalMode = 'natural',
  focusGuidance = 'gentle',
  attentionFlow = 'gentle',
  peripheralAwareness = false,
  geometry = 'golden',
  environmentAware = false,
  lightingAdaptive = false,
  timeAware = false,
  seasonalMood,
  dwellContemplatation = false,
  dwellThreshold = 2000,
  gentleTransitions = true,
  mindfulInteractions = false,
  tradition = 'modern',
  accessibleContemplation = true,
  multiModalContemplation = false,
  breathingIntegration = false,
  animationCoordination = false,
  className = '',
  'data-testid': testId,
  'data-animation-library': animationLibrary,
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dwellState, setDwellState] = useState<'idle' | 'dwelling' | 'contemplating'>('idle');
  const [contemplationState, setContemplationState] = useState('initial');
  const [interactionMindfulness, setInteractionMindfulness] = useState('ready');
  const [timePeriod, setTimePeriod] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
  const dwellTimeoutRef = useRef<NodeJS.Timeout>();

  // Golden ratio squared for deep contemplation
  const CONTEMPLATIVE_RATIO = 2.618;

  // Calculate contemplation layers based on depth
  const getContemplationLayers = useCallback(() => {
    switch (depth) {
      case 'shallow': return 1;
      case 'medium': return 2;
      case 'layered': return 3;
      case 'profound': return 5;
      default: return 2;
    }
  }, [depth]);

  // Get contemplation intensity
  const getContemplationIntensity = useCallback(() => {
    switch (depth) {
      case 'profound': return 'high';
      case 'layered': return 'medium-high';
      case 'medium': return 'medium';
      case 'shallow': return 'low';
      default: return 'medium';
    }
  }, [depth]);

  // Get contemplative character based on seasonal mood
  const getContemplativeCharacter = useCallback(() => {
    switch (seasonalMood) {
      case 'spring': return 'renewal';
      case 'summer': return 'expansive';
      case 'autumn': return 'introspective';
      case 'winter': return 'contemplative';
      default: return 'balanced';
    }
  }, [seasonalMood]);

  // Determine time of day
  useEffect(() => {
    if (!timeAware) return;

    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setTimePeriod('morning');
    } else if (hour >= 12 && hour < 17) {
      setTimePeriod('afternoon');
    } else if (hour >= 17 && hour < 21) {
      setTimePeriod('evening');
    } else {
      setTimePeriod('night');
    }
  }, [timeAware]);

  // Count focus points in children
  const [focusPointCount, setFocusPointCount] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateFocusPointCount = () => {
      const count = containerRef.current?.querySelectorAll('[data-focus-point]').length || 0;
      setFocusPointCount(count);
    };

    // Initial count
    updateFocusPointCount();

    // Use MutationObserver to detect changes in children
    const observer = new MutationObserver(updateFocusPointCount);
    observer.observe(containerRef.current, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-focus-point']
    });

    return () => observer.disconnect();
  }, [children]);

  // Dwell contemplation handling
  useEffect(() => {
    if (!dwellContemplatation || !containerRef.current) return;

    const container = containerRef.current;

    const handleMouseEnter = (e: MouseEvent) => {
      // Check if the target is within a contemplative content area
      const target = e.target as HTMLElement;
      if (target.dataset.testid === 'contemplative-content' || container.contains(target)) {
        setDwellState('dwelling');
        dwellTimeoutRef.current = setTimeout(() => {
          setDwellState('contemplating');
        }, dwellThreshold);
      }
    };

    const handleMouseLeave = () => {
      setDwellState('idle');
      if (dwellTimeoutRef.current) {
        clearTimeout(dwellTimeoutRef.current);
      }
    };

    // Listen to mouseenter events on the entire container and its children
    container.addEventListener('mouseenter', handleMouseEnter, true);
    container.addEventListener('mouseleave', handleMouseLeave, true);

    // Also listen for mouseenter on specific contemplative content
    const contentElements = container.querySelectorAll('[data-testid="contemplative-content"]');
    contentElements.forEach(element => {
      element.addEventListener('mouseenter', handleMouseEnter);
    });

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter, true);
      container.removeEventListener('mouseleave', handleMouseLeave, true);
      contentElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter);
      });
      
      if (dwellTimeoutRef.current) {
        clearTimeout(dwellTimeoutRef.current);
      }
    };
  }, [dwellContemplatation, dwellThreshold, children]);

  // Mindful interactions handling
  useEffect(() => {
    if (!mindfulInteractions || !containerRef.current) return;

    const container = containerRef.current;

    const handleInteraction = (e: Event) => {
      if (e.target && (e.target as HTMLElement).tagName === 'BUTTON') {
        setInteractionMindfulness('engaged');
        setTimeout(() => setInteractionMindfulness('ready'), 1000);
      }
    };

    container.addEventListener('click', handleInteraction);
    
    return () => {
      container.removeEventListener('click', handleInteraction);
    };
  }, [mindfulInteractions]);

  // Get contemplation modes for accessibility
  const getContemplationModes = useCallback(() => {
    if (!multiModalContemplation) return 'visual';
    return 'visual,auditory,kinesthetic';
  }, [multiModalContemplation]);

  // Get zen principles status
  const getZenPrinciples = useCallback(() => {
    return tradition === 'zen-garden' ? 'applied' : 'not-applied';
  }, [tradition]);

  // Get ceremonial flow status
  const getCeremonialFlow = useCallback(() => {
    return tradition === 'tea-ceremony' ? 'enabled' : 'disabled';
  }, [tradition]);

  // Get nature immersion type
  const getNatureImmersion = useCallback(() => {
    return tradition === 'shinrin-yoku' ? 'digital' : 'none';
  }, [tradition]);

  return (
    <div
      ref={containerRef}
      className={`contemplative-space ${className}`.trim()}
      data-testid={testId}
      data-contemplative-mode="true"
      data-ma-depth="deep"
      data-meditative-ratio={CONTEMPLATIVE_RATIO.toString()}
      data-depth={depth}
      data-contemplation-layers={getContemplationLayers().toString()}
      data-contemplation-intensity={getContemplationIntensity()}
      data-temporal-mode={temporalMode}
      data-time-dilation={temporalMode === 'slow' ? 'enabled' : 'disabled'}
      data-time-perception={temporalMode === 'timeless' ? 'suspended' : 'normal'}
      data-natural-rhythm={temporalMode === 'natural' ? 'enabled' : 'disabled'}
      data-focus-guidance={focusGuidance}
      data-focus-points={focusPointCount.toString()}
      data-attention-flow={attentionFlow}
      data-flow-direction="natural"
      data-peripheral-awareness={peripheralAwareness ? 'true' : 'false'}
      data-awareness-balance={peripheralAwareness ? 'maintained' : 'focused'}
      data-geometry={geometry}
      data-sacred-proportions={geometry === 'golden' ? 'enabled' : 'disabled'}
      data-circular-pattern={geometry === 'mandala' ? 'enabled' : 'disabled'}
      data-spiral-flow={geometry === 'spiral' ? 'fibonacci' : 'none'}
      data-environment-aware={environmentAware ? 'true' : 'false'}
      data-lighting-adaptive={lightingAdaptive ? 'true' : 'false'}
      data-time-aware={timeAware ? 'true' : 'false'}
      data-time-period={timeAware ? timePeriod : undefined}
      data-seasonal-mood={seasonalMood}
      data-contemplative-character={getContemplativeCharacter()}
      data-dwell-contemplation={dwellContemplatation ? 'true' : 'false'}
      data-dwell-state={dwellState}
      data-gentle-transitions={gentleTransitions ? 'true' : 'false'}
      data-transition-easing={gentleTransitions ? 'contemplative' : 'default'}
      data-mindful-interactions={mindfulInteractions ? 'true' : 'false'}
      data-interaction-mindfulness={interactionMindfulness}
      data-tradition={tradition}
      data-zen-principles={getZenPrinciples()}
      data-ceremonial-flow={getCeremonialFlow()}
      data-nature-immersion={getNatureImmersion()}
      data-accessible-contemplation={accessibleContemplation ? 'true' : 'false'}
      data-contemplation-accessibility={accessibleContemplation ? 'enhanced' : 'standard'}
      data-multi-modal-contemplation={multiModalContemplation ? 'true' : 'false'}
      data-contemplation-modes={getContemplationModes()}
      data-breathing-integration={breathingIntegration ? 'true' : 'false'}
      data-contemplative-breathing={breathingIntegration ? 'synchronized' : 'independent'}
      data-animation-coordination={animationCoordination ? 'true' : 'false'}
      data-animation-library={animationLibrary}
      data-contemplative-motion={animationCoordination ? 'subtle' : 'none'}
      data-contemplation-state={contemplationState}
      data-state-optimized="true"
      role="region"
      aria-label={`Contemplative space with ${depth} depth and ${temporalMode} temporal mode`}
      aria-describedby={`contemplative-space-description-${testId || 'default'}`}
      {...props}
    >
      <div 
        id={`contemplative-space-description-${testId || 'default'}`}
        className="sr-only"
      >
        A meditative space designed for contemplation and mindful interaction, 
        following {tradition} principles with {depth} contemplative depth.
      </div>
      {children}
    </div>
  );
};

export default ContemplativeSpace;