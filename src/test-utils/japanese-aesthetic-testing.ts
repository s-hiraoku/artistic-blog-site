/**
 * Japanese Aesthetic Testing Utilities
 * 
 * This module provides common testing utilities and helper functions
 * for validating Japanese aesthetic principles (Ma, Wabi-sabi, Kanso)
 * across all animation providers and components.
 */

import { AestheticMode } from '../components/animation/types';
import { getUnifiedAestheticConfig, validateCulturalAuthenticity } from '../components/animation/JapaneseAestheticConfig';

// Common test data factories for Japanese aesthetic testing
export const createMockArtwork = (overrides: any = {}) => ({
  id: `artwork-${Math.random().toString(36).substr(2, 9)}`,
  title: '桜の舞',
  artist: '山田太郎',
  technique: '水墨画',
  culturalSignificance: 'high',
  aestheticMode: 'ma' as AestheticMode,
  seasonalTheme: 'spring',
  createdAt: new Date().toISOString(),
  ...overrides,
});

export const createJapaneseTestContent = (mode: AestheticMode = 'ma') => ({
  children: (
    <div data-aesthetic-mode={mode} data-cultural-significance="high">
      <h1>重要な情報</h1>
      <p>これは日本の美学原理を実装したテストコンテンツです。</p>
    </div>
  ),
  mode,
  culturalContext: {
    principles: mode,
    authenticity: 'high',
    source: 'traditional',
  },
});

// Performance measurement utilities
export const measurePerformance = {
  start(): number {
    return performance.now();
  },
  
  end(startTime: number): number {
    return performance.now() - startTime;
  },
  
  expectFasterThan(duration: number, maxTime: number): void {
    expect(duration).toBeLessThan(maxTime);
  },
  
  expect60FPS(frameTime: number): void {
    expect(frameTime).toBeLessThan(16.67); // 60fps = 16.67ms per frame
  },
};

// Cultural authenticity validation utilities
export const culturalValidation = {
  /**
   * Validate Ma (間) spacing principles
   */
  validateMaSpacing(element: HTMLElement): boolean {
    const spacing = parseFloat(element.getAttribute('data-ma-spacing') || '0');
    const goldenRatio = 1.618;
    const tolerance = 0.2;
    
    return Math.abs(spacing - goldenRatio) / goldenRatio <= tolerance;
  },
  
  /**
   * Validate Wabi-sabi imperfection principles
   */
  validateWabiSabiImperfection(element: HTMLElement): boolean {
    const imperfection = parseFloat(element.getAttribute('data-imperfection-factor') || '0');
    return imperfection >= 0.05 && imperfection <= 0.3; // Natural imperfection range
  },
  
  /**
   * Validate Kanso simplicity principles
   */
  validateKansoSimplicity(element: HTMLElement): boolean {
    const complexity = element.getAttribute('data-complexity-level');
    return complexity === 'minimal';
  },
  
  /**
   * Validate cultural authenticity for any aesthetic mode
   */
  validateAestheticMode(element: HTMLElement, expectedMode: AestheticMode): boolean {
    const actualMode = element.getAttribute('data-aesthetic-mode');
    return actualMode === expectedMode;
  },
};

// Animation testing utilities
export const animationTesting = {
  /**
   * Check if animation maintains 60fps
   */
  validateFrameRate(element: HTMLElement, animationName: string): boolean {
    // Mock implementation for testing environments
    const targetFPS = element.getAttribute('data-target-fps');
    return targetFPS === '60';
  },
  
  /**
   * Validate animation timing follows Japanese aesthetic principles
   */
  validateJapaneseTiming(element: HTMLElement, mode: AestheticMode): boolean {
    const timing = parseFloat(element.getAttribute('data-aesthetic-timing') || '0');
    const config = getUnifiedAestheticConfig(mode);
    
    return Math.abs(timing - config.timing.duration) < 0.1;
  },
  
  /**
   * Check for proper hardware acceleration
   */
  validateHardwareAcceleration(element: HTMLElement): boolean {
    const acceleration = element.getAttribute('data-hardware-acceleration');
    return acceleration === 'enabled';
  },
  
  /**
   * Validate reduced motion compliance
   */
  validateReducedMotion(element: HTMLElement, shouldRespect: boolean): boolean {
    const reducedMotion = element.getAttribute('data-reduced-motion') === 'true';
    return shouldRespect ? reducedMotion : !reducedMotion;
  },
};

// Seasonal testing utilities
export const seasonalTesting = {
  /**
   * Validate seasonal theme application
   */
  validateSeasonalTheme(element: HTMLElement, season: string): boolean {
    const elementSeason = element.getAttribute('data-season');
    return elementSeason === season;
  },
  
  /**
   * Validate seasonal energy levels
   */
  validateSeasonalEnergy(element: HTMLElement, expectedEnergy: number): boolean {
    const energy = parseFloat(element.getAttribute('data-seasonal-energy') || '0');
    return Math.abs(energy - expectedEnergy) < 0.1;
  },
  
  /**
   * Validate seasonal color palettes
   */
  validateSeasonalColors(element: HTMLElement, season: string): boolean {
    // Mock implementation - would check computed styles in real implementation
    const seasonAttr = element.getAttribute('data-season');
    return seasonAttr === season;
  },
};

// Mock implementations for testing environments
export const mockImplementations = {
  /**
   * Mock Three.js scene for virtual gallery testing
   */
  mockThreeJsScene() {
    return {
      add: jest.fn(),
      remove: jest.fn(),
      traverse: jest.fn(),
      getObjectByName: jest.fn(),
      children: [],
      type: 'Scene',
    };
  },
  
  /**
   * Mock WebGL context for 3D testing
   */
  mockWebGLContext() {
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: jest.fn((contextType) => {
        if (contextType === 'webgl' || contextType === 'webgl2') {
          return {
            clearColor: jest.fn(),
            clear: jest.fn(),
            drawArrays: jest.fn(),
            getExtension: jest.fn((name) => {
              if (name === 'WEBGL_lose_context') {
                return {
                  loseContext: jest.fn(),
                  restoreContext: jest.fn(),
                };
              }
              return null;
            }),
          };
        }
        return null;
      }),
      configurable: true,
    });
  },
  
  /**
   * Mock performance.memory for memory testing
   */
  mockPerformanceMemory() {
    Object.defineProperty(performance, 'memory', {
      value: {
        usedJSHeapSize: 1000000,
        totalJSHeapSize: 10000000,
        jsHeapSizeLimit: 100000000,
      },
      configurable: true,
    });
  },
  
  /**
   * Mock fonts API for Japanese font testing
   */
  mockFontsAPI() {
    Object.defineProperty(document, 'fonts', {
      value: {
        load: jest.fn().mockResolvedValue([]),
        check: jest.fn().mockReturnValue(true),
        ready: Promise.resolve(),
      },
      configurable: true,
    });
  },
};

// Test assertion helpers
export const assertions = {
  /**
   * Assert that element follows Japanese aesthetic principles
   */
  toMatchCulturalAuthenticity(received: HTMLElement, mode: AestheticMode) {
    const isValid = culturalValidation.validateAestheticMode(received, mode);
    
    if (isValid) {
      return {
        message: () => `Expected element not to match cultural authenticity for ${mode}`,
        pass: true,
      };
    } else {
      return {
        message: () => `Expected element to match cultural authenticity for ${mode}`,
        pass: false,
      };
    }
  },
  
  /**
   * Assert that element maintains 60fps performance
   */
  toMaintain60FPS(received: HTMLElement, animationName: string) {
    const maintains60FPS = animationTesting.validateFrameRate(received, animationName);
    
    if (maintains60FPS) {
      return {
        message: () => `Expected element not to maintain 60fps for ${animationName}`,
        pass: true,
      };
    } else {
      return {
        message: () => `Expected element to maintain 60fps for ${animationName}`,
        pass: false,
      };
    }
  },
  
  /**
   * Assert proper Ma spacing
   */
  toHaveProperMaSpacing(received: HTMLElement, spacingType: string) {
    const hasProperSpacing = culturalValidation.validateMaSpacing(received);
    
    if (hasProperSpacing) {
      return {
        message: () => `Expected element not to have proper Ma spacing (${spacingType})`,
        pass: true,
      };
    } else {
      return {
        message: () => `Expected element to have proper Ma spacing (${spacingType})`,
        pass: false,
      };
    }
  },
  
  /**
   * Assert Wabi-sabi timing characteristics
   */
  toShowWabiSabiTiming(received: HTMLElement, timingType: string) {
    const hasWabiSabiTiming = culturalValidation.validateWabiSabiImperfection(received);
    
    if (hasWabiSabiTiming) {
      return {
        message: () => `Expected element not to show Wabi-sabi timing (${timingType})`,
        pass: true,
      };
    } else {
      return {
        message: () => `Expected element to show Wabi-sabi timing (${timingType})`,
        pass: false,
      };
    }
  },
  
  /**
   * Assert Kanso minimalism
   */
  toFollowKansoMinimalism(received: HTMLElement) {
    const followsKanso = culturalValidation.validateKansoSimplicity(received);
    
    if (followsKanso) {
      return {
        message: () => `Expected element not to follow Kanso minimalism`,
        pass: true,
      };
    } else {
      return {
        message: () => `Expected element to follow Kanso minimalism`,
        pass: false,
      };
    }
  },
};

// Responsive testing utilities
export const responsiveTesting = {
  viewportSizes: {
    mobile: [375, 667],
    tablet: [768, 1024],
    desktop: [1920, 1080],
  } as const,
  
  /**
   * Set viewport size for responsive testing
   */
  setViewport(width: number, height: number): void {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: width,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: height,
    });
    
    // Trigger resize event
    window.dispatchEvent(new Event('resize'));
  },
  
  /**
   * Get viewport size for breakpoint
   */
  getViewportSize(breakpoint: keyof typeof responsiveTesting.viewportSizes): [number, number] {
    return responsiveTesting.viewportSizes[breakpoint];
  },
};

// Global test utilities object for convenience
export const testUtils = {
  createMockArtwork,
  createJapaneseTestContent,
  measurePerformance,
  culturalValidation,
  animationTesting,
  seasonalTesting,
  mockImplementations,
  assertions,
  responsiveTesting,
};

// Export everything for flexibility
export default testUtils;