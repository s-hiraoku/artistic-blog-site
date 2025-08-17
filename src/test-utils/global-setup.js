// Global setup for Jest tests
const { performance } = require('perf_hooks');

module.exports = async () => {
  console.log('🎌 Starting Japanese Aesthetic Art Blog TDD Environment...');
  
  // Setup global test environment
  global.__TEST_START_TIME__ = performance.now();
  
  // Environment checks
  const requiredEnvVars = [
    'NODE_ENV',
  ];
  
  const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);
  if (missingEnvVars.length > 0) {
    console.warn(`⚠️  Missing environment variables: ${missingEnvVars.join(', ')}`);
  }
  
  // Set test environment
  process.env.NODE_ENV = 'test';
  process.env.NEXT_TELEMETRY_DISABLED = '1';
  
  // Mock external services for testing
  global.__MOCK_SERVICES__ = {
    cloudinary: true,
    analytics: false,
    payments: false,
  };
  
  // Setup Japanese locale for tests
  if (typeof Intl !== 'undefined') {
    global.__TEST_INTL__ = new Intl.DateTimeFormat('ja-JP', {
      timeZone: 'Asia/Tokyo',
    });
  }
  
  // Performance monitoring setup
  global.__PERFORMANCE_MARKS__ = new Map();
  global.__TEST_PERFORMANCE__ = {
    mark: (name) => {
      const time = performance.now();
      global.__PERFORMANCE_MARKS__.set(name, time);
      return time;
    },
    measure: (name, startMark) => {
      const startTime = global.__PERFORMANCE_MARKS__.get(startMark);
      if (!startTime) {
        console.warn(`Performance mark "${startMark}" not found`);
        return 0;
      }
      const duration = performance.now() - startTime;
      console.log(`📊 Performance: ${name} took ${duration.toFixed(2)}ms`);
      return duration;
    },
  };
  
  // Memory usage monitoring
  if (process.memoryUsage) {
    const initialMemory = process.memoryUsage();
    global.__INITIAL_MEMORY__ = initialMemory;
    console.log(`💾 Initial memory usage: ${(initialMemory.heapUsed / 1024 / 1024).toFixed(2)}MB`);
  }
  
  // Animation testing setup
  global.__ANIMATION_TESTING__ = {
    disableAnimations: () => {
      // This will be used in browser environment
      if (typeof document !== 'undefined') {
        const style = document.createElement('style');
        style.textContent = `
          *, *::before, *::after {
            animation-duration: 0.01s !important;
            animation-delay: 0s !important;
            transition-duration: 0.01s !important;
            transition-delay: 0s !important;
            scroll-behavior: auto !important;
          }
        `;
        document.head.appendChild(style);
      }
    },
    enableAnimations: () => {
      if (typeof document !== 'undefined') {
        const styles = document.querySelectorAll('style[data-test-animations]');
        styles.forEach(style => style.remove());
      }
    },
  };
  
  // Japanese aesthetic testing utilities
  global.__JAPANESE_AESTHETIC_TESTING__ = {
    maSpacingValues: {
      minimal: { min: 8, max: 24 },
      comfortable: { min: 24, max: 48 },
      generous: { min: 48, max: 96 },
      expansive: { min: 96, max: 192 },
    },
    wabiSabiTimings: [
      'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      'cubic-bezier(0.23, 1, 0.32, 1)',
      'cubic-bezier(0.19, 1, 0.22, 1)',
      'ease-out',
      'ease',
    ],
    kansoMaxElements: 5,
    culturalColors: {
      sakura: '#FFB7C5',
      momiji: '#CD5C5C', 
      sora: '#87CEEB',
      yuki: '#FFFAFA',
      kage: '#36454F',
      sumi: '#1C1C1C',
    },
  };
  
  // Three.js testing setup
  global.__THREE_JS_TESTING__ = {
    mockWebGLContext: {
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
    },
    performanceTargets: {
      fps: 60,
      frameTime: 16.67, // milliseconds
      maxDrawCalls: 100,
      maxTriangles: 50000,
    },
  };
  
  // Coverage tracking setup
  global.__COVERAGE_TRACKING__ = {
    japaneseComponents: new Set(),
    artComponents: new Set(),
    threeJsComponents: new Set(),
    animationLibraries: new Set(),
    culturalValidations: new Set(),
  };
  
  console.log('✅ TDD Environment setup complete');
  console.log('🎯 Ready for Test-Driven Development with Japanese Aesthetics');
  console.log('📋 Coverage targets: 95% lines, 90% branches, 95% functions');
};