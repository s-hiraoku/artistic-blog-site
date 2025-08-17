// Import Jest DOM matchers
import '@testing-library/jest-dom';

// Import and configure testing library
import { configure } from '@testing-library/react';

// Configure testing library for Japanese aesthetics
configure({
  testIdAttribute: 'data-testid',
  asyncUtilTimeout: 2000, // Accommodate Ma (間) timing principles
  defaultHidden: false,
});

// Canvas mock for Three.js testing - temporarily disabled
// import 'jest-canvas-mock';
// import 'jest-webgl-canvas-mock';

// Polyfills for browser APIs - temporarily disabled for initial setup
// global.ResizeObserver = require('resize-observer-polyfill');

// Mock intersection observer for lazy loading tests
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// Mock animation frame for animation tests
global.requestAnimationFrame = (callback) => {
  return setTimeout(callback, 16); // ~60fps
};

global.cancelAnimationFrame = (id) => {
  clearTimeout(id);
};

// Mock performance API for performance tests
global.performance = global.performance || {
  now: () => Date.now(),
  mark: () => {},
  measure: () => {},
};

// Mock Web Audio API for audio tests
global.AudioContext = global.AudioContext || class MockAudioContext {
  createOscillator() { return { frequency: { value: 0 }, connect() {}, start() {}, stop() {} }; }
  createGain() { return { gain: { value: 0 }, connect() {} }; }
  destination = {};
};

// Mock WebGL context for Three.js
global.WebGLRenderingContext = global.WebGLRenderingContext || class MockWebGLContext {};
global.WebGL2RenderingContext = global.WebGL2RenderingContext || class MockWebGL2Context {};

// Mock navigator for device detection
Object.defineProperty(navigator, 'hardwareConcurrency', {
  writable: true,
  value: 4,
});

Object.defineProperty(navigator, 'deviceMemory', {
  writable: true,
  value: 8,
});

// Mock CSS animation support
global.CSS = global.CSS || {
  supports: () => true,
};

// Mock match media for responsive tests
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock scroll behavior
Object.defineProperty(window, 'scrollTo', {
  value: jest.fn(),
  writable: true,
});

// Mock URL.createObjectURL
global.URL.createObjectURL = jest.fn(() => 'mock-url');

// Custom Japanese aesthetic matchers
expect.extend({
  // Ma (間) spacing validation
  toHaveProperMaSpacing(received, expectedType = 'comfortable') {
    const spacing = received.style?.marginRight || received.style?.paddingRight || '0px';
    const spacingValue = parseInt(spacing);
    
    const expectedSpacings = {
      minimal: { min: 8, max: 24 },
      comfortable: { min: 24, max: 48 },
      generous: { min: 48, max: 96 },
      expansive: { min: 96, max: 192 },
    };
    
    const range = expectedSpacings[expectedType];
    const pass = spacingValue >= range.min && spacingValue <= range.max;
    
    return {
      message: () => 
        `Expected element to have proper Ma (間) spacing for "${expectedType}" (${range.min}px-${range.max}px), but got ${spacingValue}px`,
      pass,
    };
  },
  
  // Wabi-sabi timing validation
  toShowWabiSabiTiming(received, animationProperty) {
    const timing = received.style?.animationTimingFunction || received.style?.transitionTimingFunction;
    const duration = received.style?.animationDuration || received.style?.transitionDuration;
    
    // Wabi-sabi should avoid perfect mathematical curves
    const isWabiSabi = timing && (
      timing.includes('ease-out') ||
      timing.includes('cubic-bezier') ||
      timing === 'ease'
    );
    
    return {
      message: () => 
        `Expected element to show Wabi-sabi (侘寂) timing with natural, imperfect curves, but got ${timing}`,
      pass: isWabiSabi,
    };
  },
  
  // Kanso minimalism validation
  toFollowKansoMinimalism(received) {
    const childCount = received.children?.length || 0;
    const hasUnnecessaryElements = received.querySelector?.('.decoration, .ornament') !== null;
    
    // Kanso emphasizes essential elements only
    const pass = childCount <= 5 && !hasUnnecessaryElements;
    
    return {
      message: () => 
        `Expected element to follow Kanso (簡素) minimalism with essential elements only (≤5 children, no decorative elements), but found ${childCount} children`,
      pass,
    };
  },
  
  // Cultural authenticity validation
  toMatchCulturalAuthenticity(received, aestheticPrinciple) {
    const dataAttributes = Object.keys(received.dataset || {});
    const hasJapaneseAesthetic = dataAttributes.some(attr => 
      attr.includes('ma') || 
      attr.includes('wabi') || 
      attr.includes('kanso') ||
      attr.includes('zen')
    );
    
    return {
      message: () => 
        `Expected element to match cultural authenticity for ${aestheticPrinciple}, but found no Japanese aesthetic data attributes`,
      pass: hasJapaneseAesthetic,
    };
  },
  
  // Animation performance validation
  toMaintain60FPS(received, animationName) {
    // Mock frame rate validation - in real tests this would measure actual performance
    const willChange = received.style?.willChange;
    const transform = received.style?.transform !== undefined;
    const opacity = received.style?.opacity !== undefined;
    
    // Performance-friendly properties for 60fps
    const isPerformant = willChange === 'transform' || transform || opacity;
    
    return {
      message: () => 
        `Expected animation "${animationName}" to maintain 60fps with GPU-accelerated properties, but found inefficient styling`,
      pass: isPerformant,
    };
  },
});

// Console error suppression for known issues in test environment
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Warning: ReactDOM.render') ||
       args[0].includes('Warning: componentWillReceiveProps') ||
       args[0].includes('THREE.WebGLRenderer'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});

// Global test utilities
global.testUtils = {
  // Mock artwork data for tests
  createMockArtwork: (overrides = {}) => ({
    id: 'artwork-1',
    title: '桜の季節',
    titleEn: 'Cherry Blossom Season',
    artist: 'テスト作家',
    artistEn: 'Test Artist',
    imageUrl: '/test-artwork.jpg',
    thumbnailUrl: '/test-artwork-thumb.jpg',
    description: 'テスト用の桜の絵画',
    technique: '水彩画',
    year: 2023,
    dimensions: '50cm x 70cm',
    colorPalette: ['#FFB6C1', '#98FB98', '#DDA0DD'],
    tags: ['桜', '春', '自然'],
    ...overrides,
  }),
  
  // Mock exhibition data
  createMockExhibition: (overrides = {}) => ({
    id: 'exhibition-1',
    title: '日本の四季',
    titleEn: 'Four Seasons of Japan',
    description: '日本の美しい四季を描いた作品展',
    environment: 'zen',
    lighting: 'natural',
    startDate: new Date('2023-01-01'),
    endDate: new Date('2023-12-31'),
    artworks: [global.testUtils.createMockArtwork()],
    ...overrides,
  }),
  
  // Ma spacing calculation helper
  calculateMaSpacing: (type, baseSize = 100) => {
    const goldenRatio = 1.618;
    const spacingMap = {
      minimal: baseSize / goldenRatio,
      comfortable: baseSize,
      generous: baseSize * goldenRatio,
      expansive: baseSize * (goldenRatio * goldenRatio),
    };
    return spacingMap[type] || spacingMap.comfortable;
  },
  
  // Animation timing helpers
  wabiSabiTimings: {
    subtle: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    moderate: 'cubic-bezier(0.23, 1, 0.32, 1)',
    pronounced: 'cubic-bezier(0.19, 1, 0.22, 1)',
  },
  
  // Cultural validation helpers
  validateJapaneseAesthetic: (element, principle) => {
    switch (principle) {
      case 'ma':
        return element.toHaveProperMaSpacing();
      case 'wabi-sabi':
        return element.toShowWabiSabiTiming();
      case 'kanso':
        return element.toFollowKansoMinimalism();
      default:
        return element.toMatchCulturalAuthenticity(principle);
    }
  },
};

// Performance measurement utilities for tests
global.measurePerformance = {
  startTime: null,
  
  start() {
    this.startTime = performance.now();
  },
  
  end() {
    if (!this.startTime) return 0;
    const duration = performance.now() - this.startTime;
    this.startTime = null;
    return duration;
  },
  
  expectUnder(maxMs) {
    const duration = this.end();
    expect(duration).toBeLessThan(maxMs);
    return duration;
  },
};