import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NextIntlClientProvider } from 'next-intl';

import type { JapaneseAestheticTestConfig } from './types';

interface TestProvidersProps {
  children: React.ReactNode;
  locale?: 'ja' | 'en';
  theme?: 'light' | 'dark';
  japaneseAesthetic?: JapaneseAestheticTestConfig;
  mockAnimations?: boolean;
}

// Test messages for internationalization
const testMessages = {
  ja: {
    common: {
      loading: '読み込み中...',
      error: 'エラーが発生しました',
      retry: '再試行',
      close: '閉じる',
    },
    art: {
      title: '作品',
      artist: '作家',
      year: '年',
      technique: '技法',
      description: '説明',
    },
    gallery: {
      title: 'ギャラリー',
      virtual: 'バーチャルギャラリー',
      exhibition: '展覧会',
      featured: '注目作品',
    },
    aesthetics: {
      ma: '間',
      wabiSabi: '侘寂',
      kanso: '簡素',
    },
  },
  en: {
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      retry: 'Retry',
      close: 'Close',
    },
    art: {
      title: 'Artwork',
      artist: 'Artist',
      year: 'Year',
      technique: 'Technique',
      description: 'Description',
    },
    gallery: {
      title: 'Gallery',
      virtual: 'Virtual Gallery',
      exhibition: 'Exhibition',
      featured: 'Featured Works',
    },
    aesthetics: {
      ma: 'Ma (Space)',
      wabiSabi: 'Wabi-sabi',
      kanso: 'Kanso (Simplicity)',
    },
  },
};

// Mock Theme Provider for testing
const MockThemeProvider: React.FC<{
  children: React.ReactNode;
  theme: 'light' | 'dark';
}> = ({ children, theme }) => {
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return <div data-testid="theme-provider" data-theme={theme}>{children}</div>;
};

// Mock Japanese Aesthetic Provider for testing aesthetic principles
const MockJapaneseAestheticProvider: React.FC<{
  children: React.ReactNode;
  config?: JapaneseAestheticTestConfig;
}> = ({ children, config }) => {
  const defaultConfig: JapaneseAestheticTestConfig = {
    ma: { enabled: true, spacing: 'comfortable' },
    wabiSabi: { enabled: true, timing: 'natural' },
    kanso: { enabled: true, minimalism: 'essential' },
    season: 'spring',
    colorPalette: 'traditional',
    ...config,
  };

  const contextValue = {
    config: defaultConfig,
    validateAesthetic: (principle: string, element: HTMLElement) => true,
    applyAesthetic: (principle: string, config: any) => ({}),
  };

  return (
    <div 
      data-testid="japanese-aesthetic-provider"
      data-ma-enabled={defaultConfig.ma.enabled}
      data-wabi-sabi-enabled={defaultConfig.wabiSabi.enabled}
      data-kanso-enabled={defaultConfig.kanso.enabled}
      data-season={defaultConfig.season}
    >
      {children}
    </div>
  );
};

// Mock Animation Provider for testing animations
const MockAnimationProvider: React.FC<{
  children: React.ReactNode;
  mockAnimations: boolean;
}> = ({ children, mockAnimations }) => {
  React.useEffect(() => {
    if (mockAnimations) {
      // Mock CSS animations for testing
      const style = document.createElement('style');
      style.textContent = `
        *, *::before, *::after {
          animation-duration: 0.01s !important;
          animation-delay: 0s !important;
          transition-duration: 0.01s !important;
          transition-delay: 0s !important;
        }
      `;
      document.head.appendChild(style);
      
      return () => {
        document.head.removeChild(style);
      };
    }
  }, [mockAnimations]);

  return (
    <div data-testid="animation-provider" data-mock-animations={mockAnimations}>
      {children}
    </div>
  );
};

// Mock Performance Monitor for testing
const MockPerformanceProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const contextValue = {
    startMeasurement: (name: string) => performance.now(),
    endMeasurement: (name: string, startTime: number) => performance.now() - startTime,
    measureComponent: (name: string) => ({ name, duration: 0 }),
    getMetrics: () => ({ fps: 60, renderTime: 16.67 }),
  };

  return (
    <div data-testid="performance-provider">
      {children}
    </div>
  );
};

// Main Test Providers Component
export const TestProviders: React.FC<TestProvidersProps> = ({
  children,
  locale = 'ja',
  theme = 'light',
  japaneseAesthetic,
  mockAnimations = true,
}) => {
  // Create a new QueryClient for each test to avoid cross-test contamination
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: Infinity,
      },
      mutations: {
        retry: false,
      },
    },
  });

  // Cleanup after test
  React.useEffect(() => {
    return () => {
      queryClient.clear();
    };
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <NextIntlClientProvider
        locale={locale}
        messages={testMessages[locale]}
        timeZone="Asia/Tokyo"
      >
        <MockThemeProvider theme={theme}>
          <MockJapaneseAestheticProvider config={japaneseAesthetic}>
            <MockAnimationProvider mockAnimations={mockAnimations}>
              <MockPerformanceProvider>
                <div 
                  data-testid="test-providers-root"
                  data-locale={locale}
                  data-theme={theme}
                >
                  {children}
                </div>
              </MockPerformanceProvider>
            </MockAnimationProvider>
          </MockJapaneseAestheticProvider>
        </MockThemeProvider>
      </NextIntlClientProvider>
    </QueryClientProvider>
  );
};

// Utility function to create custom providers for specific tests
export const createTestProviders = (overrides: Partial<TestProvidersProps> = {}) => {
  return function CustomTestProviders({ children }: { children: React.ReactNode }) {
    return (
      <TestProviders {...overrides}>
        {children}
      </TestProviders>
    );
  };
};

// Provider for testing error boundaries
export const ErrorBoundaryTestProvider: React.FC<{
  children: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}> = ({ children, onError }) => {
  class TestErrorBoundary extends React.Component<
    { children: React.ReactNode },
    { hasError: boolean; error?: Error }
  > {
    constructor(props: { children: React.ReactNode }) {
      super(props);
      this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error) {
      return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
      onError?.(error, errorInfo);
    }

    render() {
      if (this.state.hasError) {
        return (
          <div data-testid="error-boundary-fallback">
            <h2>Something went wrong.</h2>
            <details data-testid="error-details">
              {this.state.error?.message}
            </details>
          </div>
        );
      }

      return this.props.children;
    }
  }

  return <TestErrorBoundary>{children}</TestErrorBoundary>;
};

// Provider for testing Suspense boundaries
export const SuspenseTestProvider: React.FC<{
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({ children, fallback = <div data-testid="suspense-fallback">Loading...</div> }) => {
  return <React.Suspense fallback={fallback}>{children}</React.Suspense>;
};