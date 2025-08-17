'use client';

import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { ImperfectionBeauty, type ImperfectionBeautyProps } from './ImperfectionBeauty';

// Mock framer-motion to avoid layout issues
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, style, ...props }: any) => (
      <div style={style} {...props}>
        {children}
      </div>
    ),
  },
  AnimatePresence: ({ children }: any) => children,
}));

describe('ImperfectionBeauty Component - TDD RED Phase', () => {
  describe('不完全 (Fukanzen) - Imperfection as Beauty', () => {
    test('should generate organic shape variations with seed-based consistency', () => {
      render(
        <ImperfectionBeauty
          seed={12345}
          imperfectionLevel="moderate"
          data-testid="imperfection-beauty"
        />
      );

      const component = screen.getByTestId('imperfection-beauty');
      expect(component).toBeInTheDocument();
      expect(component).toHaveAttribute('data-wabi-sabi-principle', 'fukanzen');
      expect(component).toHaveAttribute('data-imperfection-seed', '12345');
      expect(component).toHaveAttribute('data-organic-variations', 'true');
    });

    test('should create asymmetrical balance patterns', () => {
      render(
        <ImperfectionBeauty
          asymmetryType="golden-spiral"
          imperfectionLevel="subtle"
          data-testid="asymmetrical-beauty"
        />
      );

      const component = screen.getByTestId('asymmetrical-beauty');
      expect(component).toHaveAttribute('data-asymmetry-type', 'golden-spiral');
      expect(component).toHaveAttribute('data-symmetry-breaking', 'true');
      expect(component).toHaveAttribute('data-natural-balance', 'true');
    });

    test('should apply imperfect symmetry with controlled randomness', () => {
      render(
        <ImperfectionBeauty
          imperfectionLevel="pronounced"
          symmetryVariation={0.3}
          data-testid="imperfect-symmetry"
        />
      );

      const component = screen.getByTestId('imperfect-symmetry');
      expect(component).toHaveAttribute('data-symmetry-variation', '0.3');
      expect(component).toHaveAttribute('data-imperfection-level', 'pronounced');
      expect(component).toHaveAttribute('data-controlled-randomness', 'true');
    });
  });

  describe('Shape Variation System', () => {
    test('should generate multiple shape variants from base form', () => {
      render(
        <ImperfectionBeauty
          baseShape="circle"
          variations={5}
          data-testid="shape-variants"
        />
      );

      const component = screen.getByTestId('shape-variants');
      expect(component).toHaveAttribute('data-base-shape', 'circle');
      expect(component).toHaveAttribute('data-shape-variations', '5');
      expect(component).toHaveAttribute('data-variant-generation', 'true');
    });

    test('should maintain shape authenticity while adding imperfections', () => {
      render(
        <ImperfectionBeauty
          baseShape="rectangle"
          authenticityPreservation={0.8}
          data-testid="authentic-imperfection"
        />
      );

      const component = screen.getByTestId('authentic-imperfection');
      expect(component).toHaveAttribute('data-authenticity-preservation', '0.8');
      expect(component).toHaveAttribute('data-shape-integrity', 'maintained');
    });

    test('should provide organic edge distortion', () => {
      render(
        <ImperfectionBeauty
          edgeDistortion="natural"
          distortionIntensity={0.4}
          data-testid="organic-edges"
        />
      );

      const component = screen.getByTestId('organic-edges');
      expect(component).toHaveAttribute('data-edge-distortion', 'natural');
      expect(component).toHaveAttribute('data-distortion-intensity', '0.4');
      expect(component).toHaveAttribute('data-organic-edges', 'true');
    });
  });

  describe('Weathering and Aging Effects', () => {
    test('should simulate natural aging patterns', () => {
      render(
        <ImperfectionBeauty
          agingPattern="patina"
          ageIntensity={0.6}
          data-testid="aging-effects"
        />
      );

      const component = screen.getByTestId('aging-effects');
      expect(component).toHaveAttribute('data-aging-pattern', 'patina');
      expect(component).toHaveAttribute('data-age-intensity', '0.6');
      expect(component).toHaveAttribute('data-natural-aging', 'true');
    });

    test('should apply weathering effects with cultural authenticity', () => {
      render(
        <ImperfectionBeauty
          weatheringType="japanese-traditional"
          culturalMode="traditional"
          data-testid="cultural-weathering"
        />
      );

      const component = screen.getByTestId('cultural-weathering');
      expect(component).toHaveAttribute('data-weathering-type', 'japanese-traditional');
      expect(component).toHaveAttribute('data-cultural-mode', 'traditional');
      expect(component).toHaveAttribute('data-cultural-authenticity', 'verified');
    });

    test('should create memory traces and historical layers', () => {
      render(
        <ImperfectionBeauty
          memoryTraces={true}
          historicalLayers={3}
          data-testid="memory-traces"
        />
      );

      const component = screen.getByTestId('memory-traces');
      expect(component).toHaveAttribute('data-memory-traces', 'true');
      expect(component).toHaveAttribute('data-historical-layers', '3');
      expect(component).toHaveAttribute('data-temporal-depth', 'true');
    });
  });

  describe('Random Seed Consistency', () => {
    test('should produce identical results with same seed', () => {
      const { rerender } = render(
        <ImperfectionBeauty
          seed={98765}
          data-testid="consistent-seed"
        />
      );

      const firstRender = screen.getByTestId('consistent-seed');
      const firstDataSet = firstRender.dataset;

      rerender(
        <ImperfectionBeauty
          seed={98765}
          data-testid="consistent-seed"
        />
      );

      const secondRender = screen.getByTestId('consistent-seed');
      expect(secondRender.dataset.imperfectionSeed).toBe(firstDataSet.imperfectionSeed);
      expect(secondRender.dataset.seedConsistency).toBe('true');
    });

    test('should generate different patterns with different seeds', () => {
      const { rerender } = render(
        <ImperfectionBeauty
          seed={11111}
          data-testid="variable-seed"
        />
      );

      const firstRender = screen.getByTestId('variable-seed');
      const firstSeed = firstRender.dataset.imperfectionSeed;

      rerender(
        <ImperfectionBeauty
          seed={22222}
          data-testid="variable-seed"
        />
      );

      const secondRender = screen.getByTestId('variable-seed');
      const secondSeed = secondRender.dataset.imperfectionSeed;
      
      expect(firstSeed).not.toBe(secondSeed);
      expect(secondRender).toHaveAttribute('data-seed-variation', 'true');
    });

    test('should provide deterministic pseudo-randomness', () => {
      render(
        <ImperfectionBeauty
          seed={54321}
          deterministicMode={true}
          data-testid="deterministic-random"
        />
      );

      const component = screen.getByTestId('deterministic-random');
      expect(component).toHaveAttribute('data-deterministic-mode', 'true');
      expect(component).toHaveAttribute('data-pseudo-random', 'true');
      expect(component).toHaveAttribute('data-reproducible', 'true');
    });
  });

  describe('Integration with Ma (間) System', () => {
    test('should respect Ma spacing in imperfection placement', () => {
      render(
        <ImperfectionBeauty
          respectMaSpacing={true}
          maIntegration="harmony"
          data-testid="ma-integration"
        />
      );

      const component = screen.getByTestId('ma-integration');
      expect(component).toHaveAttribute('data-ma-integration', 'harmony');
      expect(component).toHaveAttribute('data-respect-ma-spacing', 'true');
      expect(component).toHaveAttribute('data-aesthetic-harmony', 'true');
    });

    test('should adapt imperfections to Ma layout context', () => {
      render(
        <ImperfectionBeauty
          maContextAware={true}
          adaptToMaLayout={true}
          data-testid="ma-context-aware"
        />
      );

      const component = screen.getByTestId('ma-context-aware');
      expect(component).toHaveAttribute('data-ma-context-aware', 'true');
      expect(component).toHaveAttribute('data-adapt-to-ma-layout', 'true');
      expect(component).toHaveAttribute('data-contextual-adaptation', 'true');
    });
  });

  describe('Performance and Accessibility', () => {
    test('should optimize for 60fps performance', () => {
      render(
        <ImperfectionBeauty
          performanceMode="optimized"
          data-testid="performance-optimized"
        />
      );

      const component = screen.getByTestId('performance-optimized');
      expect(component).toHaveAttribute('data-performance-mode', 'optimized');
      expect(component).toHaveAttribute('data-fps-target', '60');
      expect(component).toHaveAttribute('data-gpu-acceleration', 'enabled');
    });

    test('should provide accessibility features', () => {
      render(
        <ImperfectionBeauty
          accessibilityFirst={true}
          ariaLabel="Beautiful imperfection pattern"
          data-testid="accessible-beauty"
        />
      );

      const component = screen.getByTestId('accessible-beauty');
      expect(component).toHaveAttribute('data-accessibility-first', 'true');
      expect(component).toHaveAttribute('aria-label', 'Beautiful imperfection pattern');
      expect(component).toHaveAttribute('data-wcag-compliant', 'true');
    });

    test('should respect reduced motion preferences', () => {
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
        <ImperfectionBeauty
          respectMotionPreference={true}
          data-testid="motion-sensitive"
        />
      );

      const component = screen.getByTestId('motion-sensitive');
      expect(component).toHaveAttribute('data-respect-motion-preference', 'true');
      expect(component).toHaveAttribute('data-reduced-motion', 'respected');
    });
  });

  describe('Cultural Authenticity', () => {
    test('should maintain Wabi-sabi philosophical principles', () => {
      render(
        <ImperfectionBeauty
          philosophicalMode="traditional"
          wabiSabiPrinciples={['fukanzen', 'mujō', 'fukanbi']}
          data-testid="philosophical-authentic"
        />
      );

      const component = screen.getByTestId('philosophical-authentic');
      expect(component).toHaveAttribute('data-philosophical-mode', 'traditional');
      expect(component).toHaveAttribute('data-wabi-sabi-principles', 'fukanzen,mujō,fukanbi');
      expect(component).toHaveAttribute('data-cultural-authenticity', 'verified');
    });

    test('should adapt to modern interpretation while preserving essence', () => {
      render(
        <ImperfectionBeauty
          culturalMode="modern"
          essencePreservation={0.9}
          data-testid="modern-interpretation"
        />
      );

      const component = screen.getByTestId('modern-interpretation');
      expect(component).toHaveAttribute('data-cultural-mode', 'modern');
      expect(component).toHaveAttribute('data-essence-preservation', '0.9');
      expect(component).toHaveAttribute('data-modern-interpretation', 'true');
    });
  });
});