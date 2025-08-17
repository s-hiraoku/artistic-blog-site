import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BreathingRoom } from './BreathingRoom';

// Mock IntersectionObserver for dynamic spacing
const mockIntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

global.IntersectionObserver = mockIntersectionObserver;

// Mock requestAnimationFrame for breathing animations
const mockRequestAnimationFrame = jest.fn((callback) => {
  setTimeout(callback, 16);
  return 1;
});

global.requestAnimationFrame = mockRequestAnimationFrame;

describe('BreathingRoom - TDD RED Phase', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockRequestAnimationFrame.mockClear();
  });

  describe('Dynamic Spacing System', () => {
    it('should implement breathing rhythm based on human respiratory patterns', () => {
      render(
        <BreathingRoom data-testid="breathing-room">
          <div>Content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-breathing-rhythm', 'human');
      expect(room).toHaveAttribute('data-cycle-duration', '4000'); // 4 seconds natural breathing
    });

    it('should expand spacing during "inhale" phase', async () => {
      render(
        <BreathingRoom rhythmType="natural" data-testid="breathing-room">
          <div>Content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      
      // Initially at rest
      expect(room).toHaveAttribute('data-breathing-phase', 'rest');
      
      // Should transition to inhale
      await waitFor(() => {
        expect(room).toHaveAttribute('data-breathing-phase', 'inhale');
      });
    });

    it('should contract spacing during "exhale" phase', async () => {
      render(
        <BreathingRoom rhythmType="natural" data-testid="breathing-room">
          <div>Content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      
      // Wait for breathing cycle to complete
      await waitFor(() => {
        expect(room).toHaveAttribute('data-breathing-phase', 'exhale');
      }, { timeout: 5000 });
    });

    it('should return to natural spacing during "pause" phase', async () => {
      render(
        <BreathingRoom rhythmType="meditative" data-testid="breathing-room">
          <div>Content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      
      await waitFor(() => {
        expect(room).toHaveAttribute('data-breathing-phase', 'pause');
      }, { timeout: 8000 });
    });
  });

  describe('Content-Aware Breathing', () => {
    it('should use faster breathing for dynamic content', () => {
      render(
        <BreathingRoom contentIntensity="high" data-testid="breathing-room">
          <div>Dynamic content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-content-intensity', 'high');
      expect(room).toHaveAttribute('data-cycle-duration', '2000'); // Faster cycle
    });

    it('should use slower breathing for contemplative content', () => {
      render(
        <BreathingRoom contentIntensity="low" data-testid="breathing-room">
          <div>Meditative content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-content-intensity', 'low');
      expect(room).toHaveAttribute('data-cycle-duration', '8000'); // Slower cycle
    });

    it('should pause breathing for focus content', () => {
      render(
        <BreathingRoom contentIntensity="focus" data-testid="breathing-room">
          <div>Focus content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-content-intensity', 'focus');
      expect(room).toHaveAttribute('data-breathing-paused', 'true');
    });
  });

  describe('Interaction-Based Breathing', () => {
    it('should pause breathing on user interaction', () => {
      render(
        <BreathingRoom pauseOnInteraction data-testid="breathing-room">
          <button data-testid="interactive-button">Click me</button>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      const button = screen.getByTestId('interactive-button');

      fireEvent.mouseEnter(button);
      
      expect(room).toHaveAttribute('data-interaction-pause', 'true');
    });

    it('should resume breathing after interaction ends', async () => {
      render(
        <BreathingRoom pauseOnInteraction resumeDelay={500} data-testid="breathing-room">
          <button data-testid="interactive-button">Click me</button>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      const button = screen.getByTestId('interactive-button');

      fireEvent.mouseEnter(button);
      fireEvent.mouseLeave(button);

      await waitFor(() => {
        expect(room).toHaveAttribute('data-interaction-pause', 'false');
      }, { timeout: 1000 });
    });

    it('should adapt breathing intensity based on scroll velocity', () => {
      render(
        <BreathingRoom scrollAware data-testid="breathing-room">
          <div>Scrollable content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      
      // Simulate fast scroll
      fireEvent.scroll(window, { target: { scrollY: 500 } });
      
      expect(room).toHaveAttribute('data-scroll-aware', 'true');
      expect(room).toHaveAttribute('data-scroll-velocity', 'detected');
    });
  });

  describe('Seasonal Breathing Patterns', () => {
    it('should implement spring breathing pattern - gentle and awakening', () => {
      render(
        <BreathingRoom seasonalMode="spring" data-testid="breathing-room">
          <div>Spring content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-seasonal-mode', 'spring');
      expect(room).toHaveAttribute('data-breathing-character', 'gentle-awakening');
    });

    it('should implement summer breathing pattern - energetic and expansive', () => {
      render(
        <BreathingRoom seasonalMode="summer" data-testid="breathing-room">
          <div>Summer content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-seasonal-mode', 'summer');
      expect(room).toHaveAttribute('data-breathing-character', 'energetic-expansive');
    });

    it('should implement autumn breathing pattern - contemplative and releasing', () => {
      render(
        <BreathingRoom seasonalMode="autumn" data-testid="breathing-room">
          <div>Autumn content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-seasonal-mode', 'autumn');
      expect(room).toHaveAttribute('data-breathing-character', 'contemplative-releasing');
    });

    it('should implement winter breathing pattern - still and deep', () => {
      render(
        <BreathingRoom seasonalMode="winter" data-testid="breathing-room">
          <div>Winter content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-seasonal-mode', 'winter');
      expect(room).toHaveAttribute('data-breathing-character', 'still-deep');
    });
  });

  describe('Cultural Breathing Variations', () => {
    it('should implement traditional Japanese breathing patterns', () => {
      render(
        <BreathingRoom culturalStyle="traditional" data-testid="breathing-room">
          <div>Traditional content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-cultural-style', 'traditional');
      expect(room).toHaveAttribute('data-breathing-tradition', 'japanese');
    });

    it('should implement Zen meditation breathing patterns', () => {
      render(
        <BreathingRoom culturalStyle="zen" data-testid="breathing-room">
          <div>Zen content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-cultural-style', 'zen');
      expect(room).toHaveAttribute('data-meditation-style', 'zen');
    });

    it('should implement contemporary mindfulness breathing', () => {
      render(
        <BreathingRoom culturalStyle="mindful" data-testid="breathing-room">
          <div>Mindful content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-cultural-style', 'mindful');
      expect(room).toHaveAttribute('data-mindfulness-approach', 'contemporary');
    });
  });

  describe('Animation Integration', () => {
    it('should integrate with animation orchestrator for smooth breathing transitions', () => {
      render(
        <BreathingRoom 
          animationIntegration 
          data-testid="breathing-room"
          data-animation-library="framer-motion"
        >
          <div>Animated content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-animation-integration', 'true');
      expect(room).toHaveAttribute('data-animation-library', 'framer-motion');
    });

    it('should use easing functions that mimic natural breathing curves', () => {
      render(
        <BreathingRoom naturalEasing data-testid="breathing-room">
          <div>Natural breathing content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-natural-easing', 'true');
      expect(room).toHaveAttribute('data-easing-curve', 'breathing-natural');
    });
  });

  describe('Accessibility and Breathing', () => {
    it('should respect reduced motion preferences', () => {
      // Mock reduced motion preference - only if not already mocked
      const originalMatchMedia = window.matchMedia;
      if (!window.matchMedia || window.matchMedia.toString().indexOf('jest.fn') === -1) {
        window.matchMedia = jest.fn().mockImplementation(query => ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        }));
      }

      render(
        <BreathingRoom data-testid="breathing-room">
          <div>Content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-reduced-motion', 'true');
      expect(room).toHaveAttribute('data-breathing-disabled', 'true');
      
      // Restore original
      window.matchMedia = originalMatchMedia;
    });

    it('should provide static spacing fallback for accessibility', () => {
      render(
        <BreathingRoom staticFallback data-testid="breathing-room">
          <div>Accessible content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-static-fallback', 'true');
      expect(room).toHaveAttribute('data-accessibility-mode', 'static');
    });

    it('should maintain focus visibility during breathing animations', () => {
      render(
        <BreathingRoom data-testid="breathing-room">
          <button data-testid="focusable-element">Focus me</button>
        </BreathingRoom>
      );

      const button = screen.getByTestId('focusable-element');
      button.focus();

      expect(button).toHaveFocus();
      expect(button).toHaveAttribute('data-focus-preserved', 'true');
    });
  });

  describe('Performance Optimization', () => {
    it('should implement efficient breathing calculations', () => {
      const startTime = performance.now();
      
      render(
        <BreathingRoom data-testid="breathing-room">
          <div>Performance test content</div>
        </BreathingRoom>
      );

      const endTime = performance.now();
      const renderTime = endTime - startTime;

      // Breathing calculations should be under 16ms
      expect(renderTime).toBeLessThan(16);
    });

    it('should use CSS transforms for optimal performance', () => {
      render(
        <BreathingRoom optimizePerformance data-testid="breathing-room">
          <div>Optimized content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-optimize-performance', 'true');
      expect(room).toHaveAttribute('data-transform-optimization', 'enabled');
    });

    it('should cleanup breathing timers on unmount', () => {
      const { unmount } = render(
        <BreathingRoom data-testid="breathing-room">
          <div>Cleanup test content</div>
        </BreathingRoom>
      );

      const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');
      const clearIntervalSpy = jest.spyOn(global, 'clearInterval');

      unmount();

      expect(clearTimeoutSpy).toHaveBeenCalled();
      expect(clearIntervalSpy).toHaveBeenCalled();
    });
  });

  describe('Emotional Resonance', () => {
    it('should create calming breathing for relaxation content', () => {
      render(
        <BreathingRoom emotionalTone="calming" data-testid="breathing-room">
          <div>Relaxing content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-emotional-tone', 'calming');
      expect(room).toHaveAttribute('data-breathing-effect', 'relaxation');
    });

    it('should create energizing breathing for dynamic content', () => {
      render(
        <BreathingRoom emotionalTone="energizing" data-testid="breathing-room">
          <div>Dynamic content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-emotional-tone', 'energizing');
      expect(room).toHaveAttribute('data-breathing-effect', 'invigoration');
    });

    it('should create focusing breathing for concentration content', () => {
      render(
        <BreathingRoom emotionalTone="focusing" data-testid="breathing-room">
          <div>Concentration content</div>
        </BreathingRoom>
      );

      const room = screen.getByTestId('breathing-room');
      expect(room).toHaveAttribute('data-emotional-tone', 'focusing');
      expect(room).toHaveAttribute('data-breathing-effect', 'concentration');
    });
  });
});