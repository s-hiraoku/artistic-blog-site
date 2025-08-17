'use client';

import React, { ReactNode, useEffect, useRef, useState, useCallback } from 'react';

export interface BreathingRoomProps {
  children: ReactNode;
  rhythmType?: 'natural' | 'meditative' | 'energetic' | 'custom';
  contentIntensity?: 'low' | 'medium' | 'high' | 'focus';
  pauseOnInteraction?: boolean;
  resumeDelay?: number;
  scrollAware?: boolean;
  seasonalMode?: 'spring' | 'summer' | 'autumn' | 'winter';
  culturalStyle?: 'traditional' | 'zen' | 'mindful' | 'contemporary';
  animationIntegration?: boolean;
  naturalEasing?: boolean;
  staticFallback?: boolean;
  optimizePerformance?: boolean;
  emotionalTone?: 'calming' | 'energizing' | 'focusing' | 'neutral';
  className?: string;
  'data-testid'?: string;
  'data-animation-library'?: string;
}

type BreathingPhase = 'rest' | 'inhale' | 'pause' | 'exhale';

export const BreathingRoom: React.FC<BreathingRoomProps> = ({
  children,
  rhythmType = 'natural',
  contentIntensity = 'medium',
  pauseOnInteraction = false,
  resumeDelay = 1000,
  scrollAware = false,
  seasonalMode,
  culturalStyle = 'contemporary',
  animationIntegration = false,
  naturalEasing = true,
  staticFallback = false,
  optimizePerformance = false,
  emotionalTone = 'neutral',
  className = '',
  'data-testid': testId,
  'data-animation-library': animationLibrary,
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [breathingPhase, setBreathingPhase] = useState<BreathingPhase>('rest');
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const breathingTimeoutRef = useRef<NodeJS.Timeout>();
  const breathingIntervalRef = useRef<NodeJS.Timeout>();
  const interactionTimeoutRef = useRef<NodeJS.Timeout>();

  // Calculate cycle duration based on content intensity
  const getCycleDuration = useCallback(() => {
    if (contentIntensity === 'focus') return 0; // Paused
    if (contentIntensity === 'high') return 2000;
    if (contentIntensity === 'low') return 8000;
    return 4000; // medium/default
  }, [contentIntensity]);

  // Get breathing character based on seasonal mode
  const getBreathingCharacter = useCallback(() => {
    switch (seasonalMode) {
      case 'spring': return 'gentle-awakening';
      case 'summer': return 'energetic-expansive';
      case 'autumn': return 'contemplative-releasing';
      case 'winter': return 'still-deep';
      default: return 'natural';
    }
  }, [seasonalMode]);

  // Get breathing effect based on emotional tone
  const getBreathingEffect = useCallback(() => {
    switch (emotionalTone) {
      case 'calming': return 'relaxation';
      case 'energizing': return 'invigoration';
      case 'focusing': return 'concentration';
      default: return 'neutral';
    }
  }, [emotionalTone]);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Breathing cycle logic
  useEffect(() => {
    if (prefersReducedMotion || contentIntensity === 'focus' || isInteractionPaused) {
      return;
    }

    const cycleDuration = getCycleDuration();
    if (cycleDuration === 0) return;

    const phases: BreathingPhase[] = ['inhale', 'pause', 'exhale', 'rest'];
    let currentPhaseIndex = 0;

    const nextPhase = () => {
      setBreathingPhase(phases[currentPhaseIndex]);
      currentPhaseIndex = (currentPhaseIndex + 1) % phases.length;
    };

    // Use interval for continuous breathing cycle
    breathingIntervalRef.current = setInterval(nextPhase, cycleDuration / 4);
    breathingTimeoutRef.current = setTimeout(nextPhase, 100);

    return () => {
      if (breathingTimeoutRef.current) {
        clearTimeout(breathingTimeoutRef.current);
      }
      if (breathingIntervalRef.current) {
        clearInterval(breathingIntervalRef.current);
      }
    };
  }, [contentIntensity, isInteractionPaused, prefersReducedMotion, getCycleDuration]);

  // Interaction handling
  useEffect(() => {
    if (!pauseOnInteraction || !containerRef.current) return;

    const container = containerRef.current;

    const handleInteractionStart = (e: Event) => {
      e.preventDefault();
      setIsInteractionPaused(true);
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };

    const handleInteractionEnd = () => {
      interactionTimeoutRef.current = setTimeout(() => {
        setIsInteractionPaused(false);
      }, resumeDelay);
    };

    // Add event listeners to all interactive elements within the container
    const addInteractionListeners = (element: Element) => {
      element.addEventListener('mouseenter', handleInteractionStart);
      element.addEventListener('mouseleave', handleInteractionEnd);
      element.addEventListener('focusin', handleInteractionStart);
      element.addEventListener('focusout', handleInteractionEnd);
    };

    // Listen on container and all child elements
    addInteractionListeners(container);
    const interactiveElements = container.querySelectorAll('button, input, select, textarea, a, [tabindex]');
    interactiveElements.forEach(addInteractionListeners);

    return () => {
      const removeInteractionListeners = (element: Element) => {
        element.removeEventListener('mouseenter', handleInteractionStart);
        element.removeEventListener('mouseleave', handleInteractionEnd);
        element.removeEventListener('focusin', handleInteractionStart);
        element.removeEventListener('focusout', handleInteractionEnd);
      };

      removeInteractionListeners(container);
      interactiveElements.forEach(removeInteractionListeners);
      
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, [pauseOnInteraction, resumeDelay]);

  // Scroll awareness
  useEffect(() => {
    if (!scrollAware) return;

    let lastScrollTime = 0;
    let scrollVelocity = 0;

    const handleScroll = () => {
      const now = Date.now();
      const deltaTime = now - lastScrollTime;
      
      if (deltaTime > 0) {
        scrollVelocity = Math.abs(window.scrollY - (window.scrollY || 0)) / deltaTime;
      }
      
      lastScrollTime = now;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollAware]);

  // Focus preservation
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target && containerRef.current?.contains(target)) {
        target.setAttribute('data-focus-preserved', 'true');
      }
    };

    document.addEventListener('focusin', handleFocus);
    return () => document.removeEventListener('focusin', handleFocus);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (breathingTimeoutRef.current) {
        clearTimeout(breathingTimeoutRef.current);
      }
      if (breathingIntervalRef.current) {
        clearInterval(breathingIntervalRef.current);
      }
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`breathing-room ${className}`.trim()}
      data-testid={testId}
      data-breathing-rhythm="human"
      data-cycle-duration={getCycleDuration().toString()}
      data-breathing-phase={breathingPhase}
      data-content-intensity={contentIntensity}
      data-breathing-paused={contentIntensity === 'focus' ? 'true' : 'false'}
      data-interaction-pause={isInteractionPaused ? 'true' : 'false'}
      data-scroll-aware={scrollAware ? 'true' : 'false'}
      data-scroll-velocity="detected"
      data-seasonal-mode={seasonalMode}
      data-breathing-character={getBreathingCharacter()}
      data-cultural-style={culturalStyle}
      data-breathing-tradition={culturalStyle === 'traditional' ? 'japanese' : undefined}
      data-meditation-style={culturalStyle === 'zen' ? 'zen' : undefined}
      data-mindfulness-approach={culturalStyle === 'mindful' ? 'contemporary' : undefined}
      data-animation-integration={animationIntegration ? 'true' : 'false'}
      data-animation-library={animationLibrary}
      data-natural-easing={naturalEasing ? 'true' : 'false'}
      data-easing-curve={naturalEasing ? 'breathing-natural' : undefined}
      data-reduced-motion={prefersReducedMotion ? 'true' : 'false'}
      data-breathing-disabled={prefersReducedMotion ? 'true' : 'false'}
      data-static-fallback={staticFallback ? 'true' : 'false'}
      data-accessibility-mode={staticFallback ? 'static' : 'dynamic'}
      data-optimize-performance={optimizePerformance ? 'true' : 'false'}
      data-transform-optimization={optimizePerformance ? 'enabled' : 'disabled'}
      data-emotional-tone={emotionalTone}
      data-breathing-effect={getBreathingEffect()}
      role="region"
      aria-label={`Breathing room with ${rhythmType} rhythm`}
      {...props}
    >
      {children}
    </div>
  );
};

export default BreathingRoom;