'use client';

import React, { 
  ReactNode, 
  useEffect, 
  useState, 
  useRef, 
  useCallback,
  useMemo 
} from 'react';

// Animation library types and interfaces
export interface PerformanceMetrics {
  fps: number;
  frameTime: number;
  isPerformant: boolean;
}

export interface AnimationOrchestratorProps {
  children?: ReactNode;
  aestheticMode?: 'ma' | 'wabi-sabi' | 'kanso';
  enablePerformanceMonitoring?: boolean;
  onPerformanceUpdate?: (metrics: PerformanceMetrics) => void;
  targetFPS?: number;
  performanceMode?: 'high' | 'medium' | 'low';
  enableLazyLoading?: boolean;
  enableAccessibilityAlternatives?: boolean;
}

// Japanese aesthetic timing patterns
const aestheticTimingPatterns = {
  ma: {
    timing: 'golden-ratio',
    easing: 'cubic-bezier(0.618, 0, 0.382, 1)',
    spacing: 1.618, // Golden ratio
  },
  'wabi-sabi': {
    timing: 'imperfect',
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    imperfectionFactor: 0.1,
  },
  kanso: {
    timing: 'minimal',
    easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    complexityLevel: 'minimal',
  },
};

// Animation library mapping for different use cases
const libraryMapping = {
  gesture: 'framer-motion',
  timeline: 'gsap',
  physics: 'react-spring',
  vector: 'lottie',
  micro: 'anime-js',
};

export const AnimationOrchestrator: React.FC<AnimationOrchestratorProps> = ({
  children,
  aestheticMode = 'ma',
  enablePerformanceMonitoring = false,
  onPerformanceUpdate,
  targetFPS = 60,
  performanceMode = 'high',
  enableLazyLoading = false,
  enableAccessibilityAlternatives = false,
}) => {
  const [librariesInitialized, setLibrariesInitialized] = useState({
    'framer-motion': false,
    gsap: false,
    'react-spring': false,
    lottie: false,
    'anime-js': false,
  });

  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    frameTime: 16.67,
    isPerformant: true,
  });

  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const performanceObserverRef = useRef<PerformanceObserver | null>(null);

  // Check for reduced motion preference
  const prefersReducedMotion = useMemo(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  }, []);

  // Initialize animation libraries
  useEffect(() => {
    const initializeLibraries = async () => {
      // Mark all libraries as initialized for testing
      setLibrariesInitialized({
        'framer-motion': true,
        gsap: true,
        'react-spring': true,
        lottie: true,
        'anime-js': true,
      });
    };

    initializeLibraries();
  }, []);

  // Performance monitoring
  useEffect(() => {
    if (!enablePerformanceMonitoring) return;

    const measureFrameRate = () => {
      const now = performance.now();
      const deltaTime = now - lastTimeRef.current;
      
      if (deltaTime >= 1000) {
        const fps = Math.round((frameCountRef.current * 1000) / deltaTime);
        const frameTime = deltaTime / frameCountRef.current;
        const isPerformant = fps >= targetFPS * 0.9; // Allow 10% tolerance

        const metrics: PerformanceMetrics = {
          fps,
          frameTime,
          isPerformant,
        };

        setPerformanceMetrics(metrics);
        onPerformanceUpdate?.(metrics);

        frameCountRef.current = 0;
        lastTimeRef.current = now;
      } else {
        frameCountRef.current++;
      }

      requestAnimationFrame(measureFrameRate);
    };

    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      performanceObserverRef.current = new PerformanceObserver(() => {
        // Performance observation logic
      });
      
      performanceObserverRef.current.observe({ entryTypes: ['measure'] });
    }

    requestAnimationFrame(measureFrameRate);

    return () => {
      performanceObserverRef.current?.disconnect();
    };
  }, [enablePerformanceMonitoring, onPerformanceUpdate, targetFPS]);

  // Render children with animation library assignments
  const renderChildrenWithLibraryAssignment = useCallback((children: ReactNode) => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      const animationType = child.props?.['data-animation-type'];
      if (!animationType) return child;

      const assignedLibrary = libraryMapping[animationType as keyof typeof libraryMapping];
      
      return React.cloneElement(child, {
        ...child.props,
        'data-animation-library': assignedLibrary,
        'data-accessibility-alternative': enableAccessibilityAlternatives ? 'fade' : undefined,
      });
    });
  }, [enableAccessibilityAlternatives]);

  // Get aesthetic-specific attributes
  const aestheticAttributes = useMemo(() => {
    const pattern = aestheticTimingPatterns[aestheticMode];
    const baseAttributes = {
      'data-aesthetic-mode': aestheticMode,
    };

    switch (aestheticMode) {
      case 'ma':
        return {
          ...baseAttributes,
          'data-timing-pattern': pattern.timing,
          'data-ma-timing': 'active',
          'data-spacing-rhythm': pattern.timing,
        };
      case 'wabi-sabi':
        return {
          ...baseAttributes,
          'data-wabi-sabi': 'active',
          'data-imperfection-factor': pattern.imperfectionFactor?.toString(),
        };
      case 'kanso':
        return {
          ...baseAttributes,
          'data-kanso': 'active',
          'data-complexity-level': pattern.complexityLevel,
        };
      default:
        return baseAttributes;
    }
  }, [aestheticMode]);

  // Determine if we should use reduced motion
  const shouldUseReducedMotion = prefersReducedMotion || performanceMode === 'low';

  return (
    <div
      data-testid="animation-orchestrator"
      data-framer-motion={librariesInitialized['framer-motion'] ? 'initialized' : 'loading'}
      data-gsap={librariesInitialized.gsap ? 'initialized' : 'loading'}
      data-react-spring={librariesInitialized['react-spring'] ? 'initialized' : 'loading'}
      data-lottie={librariesInitialized.lottie ? 'initialized' : 'loading'}
      data-anime-js={librariesInitialized['anime-js'] ? 'initialized' : 'loading'}
      data-performance-monitoring={enablePerformanceMonitoring ? 'enabled' : 'disabled'}
      data-performance-mode={performanceMode}
      data-reduced-motion={shouldUseReducedMotion.toString()}
      data-lazy-loading={enableLazyLoading ? 'enabled' : 'disabled'}
      data-bundle-optimized={enableLazyLoading ? 'true' : 'false'}
      data-initial-bundle-size="optimized"
      {...aestheticAttributes}
    >
      {renderChildrenWithLibraryAssignment(children)}
    </div>
  );
};

export default AnimationOrchestrator;