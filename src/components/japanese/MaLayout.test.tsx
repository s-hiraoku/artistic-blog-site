import React from 'react';
import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MaLayout } from './MaLayout';

// Mock ResizeObserver for responsive testing
const mockResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

global.ResizeObserver = mockResizeObserver;

// Mock IntersectionObserver for scroll-based Ma adjustments
const mockIntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

global.IntersectionObserver = mockIntersectionObserver;

describe('MaLayout - TDD RED Phase', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Golden Ratio Spacing', () => {
    it('should implement golden ratio spacing system (1.618)', () => {
      render(
        <MaLayout data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-ma-ratio', '1.618');
      expect(layout).toHaveAttribute('data-spacing-system', 'golden-ratio');
    });

    it('should calculate base spacing unit from golden ratio', () => {
      render(
        <MaLayout baseUnit={16} data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      // 16 * 1.618 = 25.888 (rounded to 26)
      expect(layout).toHaveAttribute('data-base-unit', '16');
      expect(layout).toHaveAttribute('data-golden-unit', '26');
    });

    it('should provide proportional spacing scale based on golden ratio', () => {
      render(
        <MaLayout baseUnit={16} data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      // Golden ratio scale: 16, 26, 42, 68, 110...
      expect(layout).toHaveAttribute('data-spacing-scale', '16,26,42,68,110');
    });
  });

  describe('Responsive Ma Spacing', () => {
    it('should adapt Ma spacing for mobile screens', () => {
      // Mock viewport size
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375, // Mobile width
      });

      render(
        <MaLayout responsive data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-viewport', 'mobile');
      expect(layout).toHaveAttribute('data-responsive-ma', 'enabled');
    });

    it('should use larger Ma spacing for tablet screens', () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 768, // Tablet width
      });

      render(
        <MaLayout responsive data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-viewport', 'tablet');
      expect(layout).toHaveAttribute('data-responsive-ma', 'enabled');
    });

    it('should maximize Ma spacing for desktop screens', () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1440, // Desktop width
      });

      render(
        <MaLayout responsive data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-viewport', 'desktop');
      expect(layout).toHaveAttribute('data-responsive-ma', 'enabled');
    });
  });

  describe('Ma Density Control', () => {
    it('should implement comfortable Ma density by default', () => {
      render(
        <MaLayout data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-ma-density', 'comfortable');
    });

    it('should support generous Ma density for important content', () => {
      render(
        <MaLayout density="generous" data-testid="ma-layout">
          <div>Important Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-ma-density', 'generous');
    });

    it('should support compact Ma density for dense information', () => {
      render(
        <MaLayout density="compact" data-testid="ma-layout">
          <div>Dense Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-ma-density', 'compact');
    });

    it('should support minimal Ma density for focused content', () => {
      render(
        <MaLayout density="minimal" data-testid="ma-layout">
          <div>Focused Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-ma-density', 'minimal');
    });
  });

  describe('Nested Ma Layout Hierarchy', () => {
    it('should support nested Ma layouts with proportional spacing', () => {
      render(
        <MaLayout data-testid="parent-ma">
          <div>Parent Content</div>
          <MaLayout data-testid="child-ma">
            <div>Child Content</div>
          </MaLayout>
        </MaLayout>
      );

      const parentLayout = screen.getByTestId('parent-ma');
      const childLayout = screen.getByTestId('child-ma');

      expect(parentLayout).toHaveAttribute('data-ma-level', '1');
      expect(childLayout).toHaveAttribute('data-ma-level', '2');
      expect(childLayout).toHaveAttribute('data-ma-parent', 'true');
    });

    it('should calculate proportional spacing for nested levels', () => {
      render(
        <MaLayout baseUnit={16} data-testid="parent-ma">
          <MaLayout data-testid="child-ma">
            <MaLayout data-testid="grandchild-ma">
              <div>Deep Content</div>
            </MaLayout>
          </MaLayout>
        </MaLayout>
      );

      const grandchildLayout = screen.getByTestId('grandchild-ma');
      expect(grandchildLayout).toHaveAttribute('data-ma-level', '3');
      // Level 3 should have reduced spacing (base unit / 1.618^level)
      expect(grandchildLayout).toHaveAttribute('data-proportional-spacing', 'true');
    });
  });

  describe('Cultural Authenticity', () => {
    it('should implement traditional Japanese Ma principles', () => {
      render(
        <MaLayout culturalMode="traditional" data-testid="ma-layout">
          <div>Traditional Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-cultural-mode', 'traditional');
      expect(layout).toHaveAttribute('data-ma-authenticity', 'traditional');
    });

    it('should support modern interpretation of Ma', () => {
      render(
        <MaLayout culturalMode="modern" data-testid="ma-layout">
          <div>Modern Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-cultural-mode', 'modern');
      expect(layout).toHaveAttribute('data-ma-authenticity', 'modern');
    });

    it('should blend traditional and contemporary Ma concepts', () => {
      render(
        <MaLayout culturalMode="fusion" data-testid="ma-layout">
          <div>Fusion Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-cultural-mode', 'fusion');
      expect(layout).toHaveAttribute('data-ma-authenticity', 'fusion');
    });
  });

  describe('Animation Integration', () => {
    it('should integrate with animation orchestrator for smooth transitions', () => {
      render(
        <MaLayout 
          animationEnabled 
          data-testid="ma-layout"
          data-animation-type="ma-transition"
        >
          <div>Animated Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-animation-enabled', 'true');
      expect(layout).toHaveAttribute('data-animation-type', 'ma-transition');
      expect(layout).toHaveAttribute('data-ma-timing', 'golden-ratio');
    });

    it('should use Ma-based timing for layout changes', () => {
      render(
        <MaLayout 
          animationEnabled 
          transitionDuration="ma-based"
          data-testid="ma-layout"
        >
          <div>Timed Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-transition-duration', 'ma-based');
      // Ma-based timing should use 1.618s or 1618ms
      expect(layout).toHaveAttribute('data-ma-duration', '1618');
    });
  });

  describe('Content Type Awareness', () => {
    it('should adjust Ma spacing based on content type - text', () => {
      render(
        <MaLayout contentType="text" data-testid="ma-layout">
          <p>Text content requiring reading space</p>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-content-type', 'text');
      expect(layout).toHaveAttribute('data-ma-optimization', 'readability');
    });

    it('should adjust Ma spacing for image galleries', () => {
      render(
        <MaLayout contentType="gallery" data-testid="ma-layout">
          <img src="/test.jpg" alt="Test" />
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-content-type', 'gallery');
      expect(layout).toHaveAttribute('data-ma-optimization', 'visual-flow');
    });

    it('should provide meditative spacing for art content', () => {
      render(
        <MaLayout contentType="art" data-testid="ma-layout">
          <div>Artwork display</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-content-type', 'art');
      expect(layout).toHaveAttribute('data-ma-optimization', 'contemplation');
    });
  });

  describe('Accessibility and Ma', () => {
    it('should maintain WCAG spacing requirements while preserving Ma', () => {
      render(
        <MaLayout accessibilityFirst data-testid="ma-layout">
          <div>Accessible Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-accessibility-first', 'true');
      expect(layout).toHaveAttribute('data-wcag-compliant', 'true');
      expect(layout).toHaveAttribute('data-ma-accessible', 'true');
    });

    it('should provide screen reader friendly Ma structure', () => {
      render(
        <MaLayout data-testid="ma-layout">
          <div>Content with semantic structure</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('role');
      expect(layout).toHaveAttribute('aria-label');
    });
  });

  describe('Performance Optimization', () => {
    it('should implement efficient Ma calculations', () => {
      const startTime = performance.now();
      
      render(
        <MaLayout data-testid="ma-layout">
          <div>Performance test content</div>
        </MaLayout>
      );

      const endTime = performance.now();
      const renderTime = endTime - startTime;

      // Ma calculations should be under 16ms (60fps requirement)
      expect(renderTime).toBeLessThan(16);
    });

    it('should memoize Ma spacing calculations', () => {
      const { rerender } = render(
        <MaLayout baseUnit={16} data-testid="ma-layout">
          <div>First render</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      const firstCalculation = layout.getAttribute('data-spacing-scale');

      // Re-render with same props
      rerender(
        <MaLayout baseUnit={16} data-testid="ma-layout">
          <div>Second render</div>
        </MaLayout>
      );

      const secondCalculation = layout.getAttribute('data-spacing-scale');
      expect(firstCalculation).toBe(secondCalculation);
      expect(layout).toHaveAttribute('data-memoized', 'true');
    });
  });

  describe('CSS Custom Properties Integration', () => {
    it('should expose Ma spacing as CSS custom properties', () => {
      render(
        <MaLayout baseUnit={16} data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      expect(layout).toHaveAttribute('data-css-vars', 'exposed');
      
      // Verify CSS custom properties are set
      const style = getComputedStyle(layout);
      expect(style.getPropertyValue('--ma-base')).toBeTruthy();
      expect(style.getPropertyValue('--ma-golden')).toBeTruthy();
    });

    it('should provide semantic Ma spacing tokens', () => {
      render(
        <MaLayout data-testid="ma-layout">
          <div>Content</div>
        </MaLayout>
      );

      const layout = screen.getByTestId('ma-layout');
      const style = getComputedStyle(layout);
      
      // Semantic tokens for different types of Ma
      expect(style.getPropertyValue('--ma-contemplative')).toBeTruthy();
      expect(style.getPropertyValue('--ma-breathing')).toBeTruthy();
      expect(style.getPropertyValue('--ma-rhythm')).toBeTruthy();
    });
  });
});