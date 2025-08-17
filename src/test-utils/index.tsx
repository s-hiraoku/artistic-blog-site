import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { TestProviders } from './test-providers';
import type { JapaneseAestheticTestConfig } from './types';

// Import consolidated Japanese aesthetic testing utilities
import { testUtils as japaneseTestUtils } from './japanese-aesthetic-testing';

// Import and setup custom matchers
import './setup-japanese-aesthetic-matchers';

// Re-export everything from testing library
export * from '@testing-library/react';
export { userEvent };

// Custom render function with providers
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  japaneseAesthetic?: JapaneseAestheticTestConfig;
  locale?: 'ja' | 'en';
  theme?: 'light' | 'dark';
  mockIntersectionObserver?: boolean;
  mockResizeObserver?: boolean;
  mockAnimations?: boolean;
}

export function customRender(
  ui: ReactElement,
  options: CustomRenderOptions = {}
) {
  const {
    japaneseAesthetic,
    locale = 'ja',
    theme = 'light',
    mockIntersectionObserver = true,
    mockResizeObserver = true,
    mockAnimations = true,
    ...renderOptions
  } = options;

  // Setup mocks
  if (mockIntersectionObserver) {
    global.IntersectionObserver = class MockIntersectionObserver {
      constructor() {}
      disconnect() {}
      observe() {}
      unobserve() {}
    };
  }

  if (mockResizeObserver) {
    global.ResizeObserver = class MockResizeObserver {
      constructor() {}
      disconnect() {}
      observe() {}
      unobserve() {}
    };
  }

  const user = userEvent.setup();

  const AllProviders = ({ children }: { children: React.ReactNode }) => {
    return (
      <TestProviders
        locale={locale}
        theme={theme}
        japaneseAesthetic={japaneseAesthetic}
        mockAnimations={mockAnimations}
      >
        {children}
      </TestProviders>
    );
  };

  const renderResult = render(ui, {
    wrapper: AllProviders,
    ...renderOptions,
  });

  return {
    user,
    ...renderResult,
  };
}

// Export as default render for convenience
export { customRender as render };

// Performance testing utilities
export const measurePerformance = {
  start: () => performance.now(),
  end: (start: number) => performance.now() - start,
  expectUnder: (duration: number, maxMs: number) => {
    expect(duration).toBeLessThan(maxMs);
  },
};

// Animation testing utilities
export const animationUtils = {
  waitForAnimation: (duration: number = 1000) => 
    new Promise(resolve => setTimeout(resolve, duration)),
  
  mockAnimationFrame: () => {
    let callbacks: FrameRequestCallback[] = [];
    let id = 0;
    
    global.requestAnimationFrame = (callback: FrameRequestCallback) => {
      callbacks.push(callback);
      return ++id;
    };
    
    global.cancelAnimationFrame = (id: number) => {
      callbacks = callbacks.filter((_, index) => index !== id - 1);
    };
    
    return {
      flush: () => {
        const currentCallbacks = [...callbacks];
        callbacks = [];
        currentCallbacks.forEach(callback => callback(performance.now()));
      },
      reset: () => {
        callbacks = [];
      },
    };
  },
};

// Japanese aesthetic testing utilities
export const japaneseAestheticUtils = {
  // Ma (間) spacing validation
  validateMaSpacing: (element: HTMLElement, expectedType: 'minimal' | 'comfortable' | 'generous' | 'expansive') => {
    const spacing = getComputedStyle(element).marginRight || getComputedStyle(element).paddingRight;
    const spacingValue = parseInt(spacing);
    
    const expectedRanges = {
      minimal: { min: 8, max: 24 },
      comfortable: { min: 24, max: 48 },
      generous: { min: 48, max: 96 },
      expansive: { min: 96, max: 192 },
    };
    
    const range = expectedRanges[expectedType];
    return spacingValue >= range.min && spacingValue <= range.max;
  },

  // Wabi-sabi timing validation
  validateWabiSabiTiming: (element: HTMLElement) => {
    const timing = getComputedStyle(element).animationTimingFunction || 
                  getComputedStyle(element).transitionTimingFunction;
    
    return timing && (
      timing.includes('ease-out') ||
      timing.includes('cubic-bezier') ||
      timing === 'ease'
    );
  },

  // Kanso minimalism validation
  validateKansoMinimalism: (element: HTMLElement) => {
    const childCount = element.children.length;
    const hasUnnecessaryElements = element.querySelector('.decoration, .ornament') !== null;
    
    return childCount <= 5 && !hasUnnecessaryElements;
  },

  // Cultural authenticity validation
  validateCulturalAuthenticity: (element: HTMLElement, principle: string) => {
    const dataAttributes = Object.keys(element.dataset);
    return dataAttributes.some(attr => 
      attr.includes('ma') || 
      attr.includes('wabi') || 
      attr.includes('kanso') ||
      attr.includes('zen')
    );
  },
};

// Three.js testing utilities
export const threeJsUtils = {
  mockWebGLContext: () => {
    const mockCanvas = {
      getContext: jest.fn(() => ({
        clearColor: jest.fn(),
        clear: jest.fn(),
        drawArrays: jest.fn(),
        createShader: jest.fn(),
        shaderSource: jest.fn(),
        compileShader: jest.fn(),
        createProgram: jest.fn(),
        attachShader: jest.fn(),
        linkProgram: jest.fn(),
        useProgram: jest.fn(),
        getAttribLocation: jest.fn(),
        getUniformLocation: jest.fn(),
        enableVertexAttribArray: jest.fn(),
        vertexAttribPointer: jest.fn(),
        uniform1f: jest.fn(),
        uniform2f: jest.fn(),
        uniform3f: jest.fn(),
        uniform4f: jest.fn(),
        uniformMatrix4fv: jest.fn(),
        createBuffer: jest.fn(),
        bindBuffer: jest.fn(),
        bufferData: jest.fn(),
      })),
      width: 800,
      height: 600,
      style: {},
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    };
    
    global.HTMLCanvasElement.prototype.getContext = jest.fn(() => mockCanvas.getContext());
    return mockCanvas;
  },
  
  mockThreeJsScene: () => ({
    scene: { add: jest.fn(), remove: jest.fn() },
    camera: { position: { set: jest.fn() }, lookAt: jest.fn() },
    renderer: { render: jest.fn(), setSize: jest.fn() },
    controls: { update: jest.fn() },
  }),
};

// Accessibility testing utilities
export const a11yUtils = {
  checkAriaLabels: (container: HTMLElement) => {
    const elementsWithAriaLabel = container.querySelectorAll('[aria-label]');
    return elementsWithAriaLabel.length > 0;
  },
  
  checkKeyboardNavigation: async (element: HTMLElement, user: ReturnType<typeof userEvent.setup>) => {
    element.focus();
    expect(element).toHaveFocus();
    
    await user.keyboard('{Tab}');
    // Should move to next focusable element
  },
  
  checkColorContrast: (element: HTMLElement) => {
    const style = getComputedStyle(element);
    // This is a simplified check - in real tests you'd use a contrast checker
    return style.color !== style.backgroundColor;
  },
};

// Viewport and responsive testing utilities
export const responsiveUtils = {
  setViewport: (width: number, height: number) => {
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
    window.dispatchEvent(new Event('resize'));
  },
  
  mockMatchMedia: (query: string, matches: boolean = false) => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation(q => ({
        matches: q === query ? matches : false,
        media: q,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
  },
};

// Error boundary testing
export const errorBoundaryUtils = {
  ThrowError: ({ shouldThrow }: { shouldThrow: boolean }) => {
    if (shouldThrow) {
      throw new Error('Test error');
    }
    return <div>No error</div>;
  },
  
  suppressConsoleError: () => {
    const originalError = console.error;
    beforeAll(() => {
      console.error = jest.fn();
    });
    afterAll(() => {
      console.error = originalError;
    });
  },
};

// Enhanced global test utilities with consolidated Japanese aesthetic testing
export const consolidatedTestUtils = {
  // Existing utilities
  measurePerformance,
  animationUtils,
  japaneseAestheticUtils,
  threeJsUtils,
  a11yUtils,
  responsiveUtils,
  errorBoundaryUtils,
  
  // Consolidated Japanese aesthetic utilities
  ...japaneseTestUtils,
};

// Japanese aesthetic testing constants for global access
const japaneseAestheticConstants = {
  culturalColors: {
    spring: ['#FFB7C5', '#98FB98', '#F0E68C'],
    summer: ['#87CEEB', '#98FB98', '#FFD700'],
    autumn: ['#D2691E', '#CD853F', '#B22222'],
    winter: ['#F0F8FF', '#E6E6FA', '#B0C4DE'],
  },
  authenticTimings: {
    ma: 1.618,
    'wabi-sabi': 2.4,
    kanso: 0.6,
  },
  imperfectionFactors: {
    ma: 0.05,
    'wabi-sabi': 0.15,
    kanso: 0.01,
  },
};

// Extend global types
declare global {
  interface Window {
    __JAPANESE_AESTHETIC_TESTING__: typeof japaneseAestheticConstants;
  }
  
  var __JAPANESE_AESTHETIC_TESTING__: typeof japaneseAestheticConstants;
}

// Setup global constants for testing
if (typeof window !== 'undefined') {
  window.__JAPANESE_AESTHETIC_TESTING__ = japaneseAestheticConstants;
}

// Make available globally for both browser and Node environments
global.__JAPANESE_AESTHETIC_TESTING__ = japaneseAestheticConstants;

// Export consolidated utilities
export { japaneseTestUtils };
export { japaneseAestheticConstants };
export { consolidatedTestUtils as testUtils };