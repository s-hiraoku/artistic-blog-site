const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: './',
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  // Add more setup options before each test is run
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  
  // Use jsdom test environment for React components
  testEnvironment: 'jest-environment-jsdom',
  
  // Module name mapping for absolute imports
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@/components/(.*)$': '<rootDir>/src/components/$1',
    '^@/components/japanese/(.*)$': '<rootDir>/src/components/japanese/$1',
    '^@/components/art/(.*)$': '<rootDir>/src/components/art/$1',
    '^@/components/three/(.*)$': '<rootDir>/src/components/three/$1',
    '^@/lib/(.*)$': '<rootDir>/src/lib/$1',
    '^@/utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@/types/(.*)$': '<rootDir>/src/types/$1',
    '^@/hooks/(.*)$': '<rootDir>/src/hooks/$1',
    '^@/test-utils/(.*)$': '<rootDir>/src/test-utils/$1',
    // CSS modules and styles
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  
  // Collect coverage from these files
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/types/**/*',
    '!src/test-utils/**/*',
    '!src/__mocks__/**/*',
    '!**/*.stories.{js,jsx,ts,tsx}',
    '!**/node_modules/**',
  ],
  
  // Coverage thresholds - 95%+ enforcement for TDD
  coverageThreshold: {
    global: {
      branches: 90,
      functions: 95,
      lines: 95,
      statements: 95,
    },
    // Higher standards for Japanese aesthetic components
    './src/components/japanese/': {
      branches: 95,
      functions: 98,
      lines: 98,
      statements: 98,
    },
    // High standards for art components
    './src/components/art/': {
      branches: 93,
      functions: 96,
      lines: 96,
      statements: 96,
    },
    // Standards for 3D components
    './src/components/three/': {
      branches: 88,
      functions: 92,
      lines: 92,
      statements: 92,
    },
  },
  
  // Coverage directory
  coverageDirectory: 'coverage',
  
  // Coverage reporters
  coverageReporters: [
    'text',
    'text-summary',
    'lcov',
    'html',
    'json',
    'clover',
  ],
  
  // Test match patterns
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.(test|spec).{js,jsx,ts,tsx}',
  ],
  
  // Ignore patterns
  testPathIgnorePatterns: [
    '<rootDir>/.next/',
    '<rootDir>/node_modules/',
    '<rootDir>/coverage/',
    '<rootDir>/dist/',
  ],
  
  // Transform ignore patterns for ES modules
  transformIgnorePatterns: [
    '/node_modules/(?!(three|@react-three|lottie-react|animejs)/)',
  ],
  
  // Test timeout for animation tests
  testTimeout: 10000,
  
  // Verbose output for TDD cycles
  verbose: true,
  
  // Clear mocks between tests
  clearMocks: true,
  
  // Restore mocks after each test
  restoreMocks: true,
  
  // Global setup and teardown - temporarily disabled for initial setup
  // globalSetup: '<rootDir>/src/test-utils/global-setup.js',
  // globalTeardown: '<rootDir>/src/test-utils/global-teardown.js',
  
  // Custom reporters for TDD workflow
  reporters: [
    'default',
  ],
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config
module.exports = createJestConfig(customJestConfig);