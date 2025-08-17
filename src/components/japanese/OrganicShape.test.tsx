'use client';

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { OrganicShape, type OrganicShapeProps } from './OrganicShape';

// Mock framer-motion to avoid layout issues
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, style, ...props }: any) => (
      <div style={style} {...props}>
        {children}
      </div>
    ),
    svg: ({ children, style, viewBox, ...props }: any) => (
      <svg style={style} viewBox={viewBox} {...props}>
        {children}
      </svg>
    ),
    path: ({ d, style, ...props }: any) => (
      <path d={d} style={style} {...props} />
    ),
  },
  AnimatePresence: ({ children }: any) => children,
  useMotionValue: () => ({ 
    set: jest.fn(), 
    get: () => 0,
    current: 0 
  }),
  useTransform: () => 0,
  useSpring: () => 0,
}));

describe('OrganicShape Component - TDD RED Phase', () => {
  describe('Fluid Morphing and Natural Transformations', () => {
    test('should create fluid morphing between organic shapes', () => {
      render(
        <OrganicShape
          morphingEnabled={true}
          morphingSpeed="smooth"
          data-testid="fluid-morphing"
        />
      );

      const component = screen.getByTestId('fluid-morphing');
      expect(component).toBeInTheDocument();
      expect(component).toHaveAttribute('data-morphing-enabled', 'true');
      expect(component).toHaveAttribute('data-morphing-speed', 'smooth');
      expect(component).toHaveAttribute('data-fluid-transformations', 'true');
    });

    test('should implement natural shape evolution over time', () => {
      render(
        <OrganicShape
          evolutionEnabled={true}
          evolutionRate={0.5}
          data-testid="shape-evolution"
        />
      );

      const component = screen.getByTestId('shape-evolution');
      expect(component).toHaveAttribute('data-evolution-enabled', 'true');
      expect(component).toHaveAttribute('data-evolution-rate', '0.5');
      expect(component).toHaveAttribute('data-natural-evolution', 'true');
    });

    test('should support biomimetic movement and behavior', () => {
      render(
        <OrganicShape
          biomimetic={true}
          organismType="plant"
          data-testid="biomimetic-shape"
        />
      );

      const component = screen.getByTestId('biomimetic-shape');
      expect(component).toHaveAttribute('data-biomimetic', 'true');
      expect(component).toHaveAttribute('data-organism-type', 'plant');
      expect(component).toHaveAttribute('data-biological-behavior', 'true');
    });
  });

  describe('Growth and Erosion Patterns', () => {
    test('should simulate organic growth patterns', () => {
      render(
        <OrganicShape
          growthPattern="radial"
          growthRate={0.3}
          data-testid="growth-pattern"
        />
      );

      const component = screen.getByTestId('growth-pattern');
      expect(component).toHaveAttribute('data-growth-pattern', 'radial');
      expect(component).toHaveAttribute('data-growth-rate', '0.3');
      expect(component).toHaveAttribute('data-organic-growth', 'true');
    });

    test('should create natural erosion effects', () => {
      render(
        <OrganicShape
          erosionEnabled={true}
          erosionType="weathering"
          data-testid="erosion-effects"
        />
      );

      const component = screen.getByTestId('erosion-effects');
      expect(component).toHaveAttribute('data-erosion-enabled', 'true');
      expect(component).toHaveAttribute('data-erosion-type', 'weathering');
      expect(component).toHaveAttribute('data-natural-erosion', 'true');
    });

    test('should implement seasonal growth and decay cycles', () => {
      render(
        <OrganicShape
          seasonalCycles={true}
          currentPhase="growth"
          data-testid="seasonal-cycles"
        />
      );

      const component = screen.getByTestId('seasonal-cycles');
      expect(component).toHaveAttribute('data-seasonal-cycles', 'true');
      expect(component).toHaveAttribute('data-current-phase', 'growth');
      expect(component).toHaveAttribute('data-cyclical-transformation', 'true');
    });
  });

  describe('Asymmetrical Balance and Harmony', () => {
    test('should create asymmetrical yet harmonious compositions', () => {
      render(
        <OrganicShape
          asymmetricalBalance={true}
          harmonyFactor={0.8}
          data-testid="asymmetrical-harmony"
        />
      );

      const component = screen.getByTestId('asymmetrical-harmony');
      expect(component).toHaveAttribute('data-asymmetrical-balance', 'true');
      expect(component).toHaveAttribute('data-harmony-factor', '0.8');
      expect(component).toHaveAttribute('data-natural-balance', 'true');
    });

    test('should follow golden ratio proportions in organic arrangements', () => {
      render(
        <OrganicShape
          goldenRatioInfluence={true}
          proportionalHarmony={0.618}
          data-testid="golden-ratio-organic"
        />
      );

      const component = screen.getByTestId('golden-ratio-organic');
      expect(component).toHaveAttribute('data-golden-ratio-influence', 'true');
      expect(component).toHaveAttribute('data-proportional-harmony', '0.618');
      expect(component).toHaveAttribute('data-mathematical-harmony', 'true');
    });

    test('should implement dynamic balance adjustments', () => {
      render(
        <OrganicShape
          dynamicBalance={true}
          balanceAdjustment="adaptive"
          data-testid="dynamic-balance"
        />
      );

      const component = screen.getByTestId('dynamic-balance');
      expect(component).toHaveAttribute('data-dynamic-balance', 'true');
      expect(component).toHaveAttribute('data-balance-adjustment', 'adaptive');
      expect(component).toHaveAttribute('data-adaptive-harmony', 'true');
    });
  });

  describe('SVG Path Generation and Animation', () => {
    test('should generate organic SVG paths procedurally', () => {
      render(
        <OrganicShape
          svgGeneration={true}
          pathComplexity="medium"
          data-testid="svg-generation"
        />
      );

      const component = screen.getByTestId('svg-generation');
      expect(component).toHaveAttribute('data-svg-generation', 'true');
      expect(component).toHaveAttribute('data-path-complexity', 'medium');
      expect(component).toHaveAttribute('data-procedural-paths', 'true');
    });

    test('should animate SVG path morphing smoothly', () => {
      render(
        <OrganicShape
          pathAnimation={true}
          animationEasing="natural"
          data-testid="path-animation"
        />
      );

      const component = screen.getByTestId('path-animation');
      expect(component).toHaveAttribute('data-path-animation', 'true');
      expect(component).toHaveAttribute('data-animation-easing', 'natural');
      expect(component).toHaveAttribute('data-smooth-morphing', 'true');
    });

    test('should support custom path interpolation methods', () => {
      render(
        <OrganicShape
          customInterpolation={true}
          interpolationMethod="spline"
          data-testid="custom-interpolation"
        />
      );

      const component = screen.getByTestId('custom-interpolation');
      expect(component).toHaveAttribute('data-custom-interpolation', 'true');
      expect(component).toHaveAttribute('data-interpolation-method', 'spline');
      expect(component).toHaveAttribute('data-advanced-morphing', 'true');
    });
  });

  describe('Environmental Response', () => {
    test('should respond to user interaction with organic deformation', () => {
      render(
        <OrganicShape
          interactiveDeformation={true}
          responseType="elastic"
          data-testid="interactive-deformation"
        />
      );

      const component = screen.getByTestId('interactive-deformation');
      expect(component).toHaveAttribute('data-interactive-deformation', 'true');
      expect(component).toHaveAttribute('data-response-type', 'elastic');
      expect(component).toHaveAttribute('data-user-responsive', 'true');
    });

    test('should adapt to viewport changes organically', () => {
      render(
        <OrganicShape
          viewportAdaptive={true}
          adaptationStyle="fluid"
          data-testid="viewport-adaptive"
        />
      );

      const component = screen.getByTestId('viewport-adaptive');
      expect(component).toHaveAttribute('data-viewport-adaptive', 'true');
      expect(component).toHaveAttribute('data-adaptation-style', 'fluid');
      expect(component).toHaveAttribute('data-responsive-organic', 'true');
    });

    test('should simulate environmental influences like wind or gravity', () => {
      render(
        <OrganicShape
          environmentalForces={['wind', 'gravity']}
          forceIntensity={0.4}
          data-testid="environmental-forces"
        />
      );

      const component = screen.getByTestId('environmental-forces');
      expect(component).toHaveAttribute('data-environmental-forces', 'wind,gravity');
      expect(component).toHaveAttribute('data-force-intensity', '0.4');
      expect(component).toHaveAttribute('data-environmental-simulation', 'true');
    });
  });

  describe('Complexity and Fractal Patterns', () => {
    test('should generate fractal-based organic complexity', () => {
      render(
        <OrganicShape
          fractalComplexity={true}
          fractalDepth={4}
          data-testid="fractal-complexity"
        />
      );

      const component = screen.getByTestId('fractal-complexity');
      expect(component).toHaveAttribute('data-fractal-complexity', 'true');
      expect(component).toHaveAttribute('data-fractal-depth', '4');
      expect(component).toHaveAttribute('data-recursive-patterns', 'true');
    });

    test('should implement self-similar patterns at different scales', () => {
      render(
        <OrganicShape
          selfSimilar={true}
          scaleVariations={[1, 0.618, 0.382]}
          data-testid="self-similar"
        />
      );

      const component = screen.getByTestId('self-similar');
      expect(component).toHaveAttribute('data-self-similar', 'true');
      expect(component).toHaveAttribute('data-scale-variations', '1,0.618,0.382');
      expect(component).toHaveAttribute('data-scale-harmony', 'true');
    });

    test('should create organic detail at multiple resolution levels', () => {
      render(
        <OrganicShape
          multiResolution={true}
          detailLevels={5}
          data-testid="multi-resolution"
        />
      );

      const component = screen.getByTestId('multi-resolution');
      expect(component).toHaveAttribute('data-multi-resolution', 'true');
      expect(component).toHaveAttribute('data-detail-levels', '5');
      expect(component).toHaveAttribute('data-hierarchical-detail', 'true');
    });
  });

  describe('Performance and Optimization', () => {
    test('should optimize shape rendering for 60fps performance', () => {
      render(
        <OrganicShape
          performanceOptimized={true}
          targetFPS={60}
          data-testid="performance-optimized"
        />
      );

      const component = screen.getByTestId('performance-optimized');
      expect(component).toHaveAttribute('data-performance-optimized', 'true');
      expect(component).toHaveAttribute('data-target-fps', '60');
      expect(component).toHaveAttribute('data-fps-optimized', 'true');
    });

    test('should use efficient path caching for complex shapes', () => {
      render(
        <OrganicShape
          pathCaching={true}
          cacheStrategy="adaptive"
          data-testid="path-caching"
        />
      );

      const component = screen.getByTestId('path-caching');
      expect(component).toHaveAttribute('data-path-caching', 'true');
      expect(component).toHaveAttribute('data-cache-strategy', 'adaptive');
      expect(component).toHaveAttribute('data-memory-efficient', 'true');
    });

    test('should implement level-of-detail based on viewport distance', () => {
      render(
        <OrganicShape
          levelOfDetail={true}
          lodThresholds={[100, 500, 1000]}
          data-testid="level-of-detail"
        />
      );

      const component = screen.getByTestId('level-of-detail');
      expect(component).toHaveAttribute('data-level-of-detail', 'true');
      expect(component).toHaveAttribute('data-lod-thresholds', '100,500,1000');
      expect(component).toHaveAttribute('data-distance-optimized', 'true');
    });
  });

  describe('Cultural Integration and Aesthetics', () => {
    test('should incorporate Japanese organic design principles', () => {
      render(
        <OrganicShape
          culturalMode="japanese"
          designPrinciple="shizen"
          data-testid="japanese-organic"
        />
      );

      const component = screen.getByTestId('japanese-organic');
      expect(component).toHaveAttribute('data-cultural-mode', 'japanese');
      expect(component).toHaveAttribute('data-design-principle', 'shizen');
      expect(component).toHaveAttribute('data-cultural-authenticity', 'verified');
    });

    test('should integrate with Wabi-sabi imperfection aesthetics', () => {
      render(
        <OrganicShape
          wabiSabiIntegration={true}
          imperfectionLevel={0.3}
          data-testid="wabi-sabi-integration"
        />
      );

      const component = screen.getByTestId('wabi-sabi-integration');
      expect(component).toHaveAttribute('data-wabi-sabi-integration', 'true');
      expect(component).toHaveAttribute('data-imperfection-level', '0.3');
      expect(component).toHaveAttribute('data-aesthetic-integration', 'true');
    });

    test('should harmonize with Ma (間) spatial concepts', () => {
      render(
        <OrganicShape
          maSpacing={true}
          spatialHarmony={0.9}
          data-testid="ma-spacing"
        />
      );

      const component = screen.getByTestId('ma-spacing');
      expect(component).toHaveAttribute('data-ma-spacing', 'true');
      expect(component).toHaveAttribute('data-spatial-harmony', '0.9');
      expect(component).toHaveAttribute('data-spacing-integration', 'true');
    });
  });

  describe('Accessibility and User Experience', () => {
    test('should provide accessibility descriptions for organic shapes', () => {
      render(
        <OrganicShape
          accessibilityFirst={true}
          shapeDescription="Flowing organic form resembling a natural leaf"
          data-testid="accessible-shape"
        />
      );

      const component = screen.getByTestId('accessible-shape');
      expect(component).toHaveAttribute('data-accessibility-first', 'true');
      expect(component).toHaveAttribute('aria-label', 'Flowing organic form resembling a natural leaf');
      expect(component).toHaveAttribute('data-shape-accessibility', 'true');
    });

    test('should respect motion preferences for animated shapes', () => {
      // Mock prefers-reduced-motion
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation((query) => ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        })),
      });

      render(
        <OrganicShape
          respectMotionPreference={true}
          staticFallback={true}
          data-testid="motion-sensitive-shape"
        />
      );

      const component = screen.getByTestId('motion-sensitive-shape');
      expect(component).toHaveAttribute('data-respect-motion-preference', 'true');
      expect(component).toHaveAttribute('data-static-fallback', 'true');
      expect(component).toHaveAttribute('data-reduced-motion', 'respected');
    });

    test('should support keyboard navigation for interactive shapes', () => {
      render(
        <OrganicShape
          keyboardNavigable={true}
          focusable={true}
          data-testid="keyboard-navigable"
        />
      );

      const component = screen.getByTestId('keyboard-navigable');
      expect(component).toHaveAttribute('data-keyboard-navigable', 'true');
      expect(component).toHaveAttribute('data-focusable', 'true');
      expect(component).toHaveAttribute('tabIndex', '0');
    });
  });

  describe('Interactive Features', () => {
    test('should handle mouse hover with organic deformation', async () => {
      render(
        <OrganicShape
          hoverDeformation={true}
          deformationIntensity={0.2}
          data-testid="hover-deformation"
        />
      );

      const component = screen.getByTestId('hover-deformation');
      expect(component).toHaveAttribute('data-hover-deformation', 'true');
      expect(component).toHaveAttribute('data-deformation-intensity', '0.2');
      
      fireEvent.mouseEnter(component);
      expect(component).toHaveAttribute('data-hover-state', 'true');
    });

    test('should support click-based shape transformation', () => {
      render(
        <OrganicShape
          clickTransformation={true}
          transformationSteps={3}
          data-testid="click-transformation"
        />
      );

      const component = screen.getByTestId('click-transformation');
      expect(component).toHaveAttribute('data-click-transformation', 'true');
      expect(component).toHaveAttribute('data-transformation-steps', '3');
      
      fireEvent.click(component);
      expect(component).toHaveAttribute('data-interaction-triggered', 'true');
    });

    test('should provide touch gesture support for mobile devices', () => {
      render(
        <OrganicShape
          touchGestures={true}
          gestureTypes={['pinch', 'swipe']}
          data-testid="touch-gestures"
        />
      );

      const component = screen.getByTestId('touch-gestures');
      expect(component).toHaveAttribute('data-touch-gestures', 'true');
      expect(component).toHaveAttribute('data-gesture-types', 'pinch,swipe');
      expect(component).toHaveAttribute('data-mobile-optimized', 'true');
    });
  });
});