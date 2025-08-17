'use client';

import React, { ReactNode } from 'react';
import { AestheticMode } from './types';
import { getUnifiedAestheticConfig, getSeasonalConfig, generatePerformanceConfig } from './JapaneseAestheticConfig';

// Base interface for all animation providers
export interface BaseAnimationProviderProps {
  children: ReactNode;
  aestheticMode?: AestheticMode;
  optimizePerformance?: boolean;
  season?: 'spring' | 'summer' | 'autumn' | 'winter';
}

// Japanese aesthetic configuration interfaces
export interface AestheticConfig {
  timing: number;
  easing: string;
  spacing?: number;
  imperfectionFactor?: number;
  variance?: number;
  complexityLevel?: string;
  elements?: string;
}

export interface PerformanceConfig {
  targetFPS: number;
  hardwareAcceleration: boolean;
  willChange: boolean;
  gpuOptimization: boolean;
}

export interface SeasonalConfig {
  energy: number;
  easing: string;
  temperament: string;
}

// Abstract base class for all animation providers
export abstract class BaseAnimationProvider {
  // Constructor to prevent direct instantiation
  constructor(props: BaseAnimationProviderProps) {
    if (new.target === BaseAnimationProvider) {
      throw new Error('Cannot instantiate abstract class BaseAnimationProvider');
    }
  }
  // Japanese aesthetic configurations
  private static readonly aestheticConfigs: Record<AestheticMode, AestheticConfig> = {
    ma: {
      timing: 1.618, // Golden ratio
      easing: 'cubic-bezier(0.618, 0, 0.382, 1)',
      spacing: 1.618
    },
    'wabi-sabi': {
      timing: 2.4,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      imperfectionFactor: 0.1,
      variance: 0.15
    },
    kanso: {
      timing: 0.6,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      complexityLevel: 'minimal',
      elements: 'essential'
    }
  };

  // Seasonal energy patterns
  private static readonly seasonalConfigs: Record<string, SeasonalConfig> = {
    spring: { energy: 0.8, easing: 'bouncy', temperament: 'energetic' },
    summer: { energy: 0.9, easing: 'flowing', temperament: 'vibrant' },
    autumn: { energy: 0.6, easing: 'settling', temperament: 'contemplative' },
    winter: { energy: 0.4, easing: 'crisp', temperament: 'serene' }
  };

  // Performance configuration
  private static readonly performanceConfig: PerformanceConfig = {
    targetFPS: 60,
    hardwareAcceleration: true,
    willChange: true,
    gpuOptimization: true
  };

  // Active animation tracking
  private static activeAnimations: Set<string> = new Set();
  private static libraryInitialized: Set<string> = new Set();

  // Abstract methods that subclasses must implement
  abstract processChildren(children: ReactNode): ReactNode;

  // Static methods for configuration access
  static getAestheticConfig(mode: AestheticMode): AestheticConfig {
    const unifiedConfig = getUnifiedAestheticConfig(mode);
    
    // Convert unified config to legacy format for backwards compatibility
    return {
      timing: unifiedConfig.timing.duration,
      easing: unifiedConfig.timing.easing,
      spacing: unifiedConfig.spacing.factor,
      imperfectionFactor: unifiedConfig.imperfection.factor,
      variance: unifiedConfig.imperfection.variance,
      complexityLevel: unifiedConfig.simplicity.complexity,
      elements: unifiedConfig.simplicity.elements,
    };
  }

  static getPerformanceConfig(options?: { optimizePerformance?: boolean }): PerformanceConfig {
    const baseConfig = this.performanceConfig;
    
    return {
      ...baseConfig,
      hardwareAcceleration: options?.optimizePerformance ?? baseConfig.hardwareAcceleration
    };
  }

  static getReducedMotionConfig(reducedMotion: boolean): { animationsEnabled: boolean; fallbackMode: boolean } {
    return {
      animationsEnabled: !reducedMotion,
      fallbackMode: reducedMotion
    };
  }

  static getSeasonalConfig(season: string): SeasonalConfig {
    const unifiedConfig = getSeasonalConfig(season);
    
    // Convert unified config to legacy format for backwards compatibility
    return {
      energy: unifiedConfig.energy,
      easing: unifiedConfig.easing,
      temperament: unifiedConfig.temperament,
    };
  }

  // Cultural authenticity validation
  static validateCulturalAuthenticity(mode: AestheticMode, config: Partial<AestheticConfig>): boolean {
    const baseConfig = this.getAestheticConfig(mode);
    
    // Validate timing authenticity
    if (config.timing !== undefined) {
      switch (mode) {
        case 'ma':
          // Ma should respect golden ratio principles (1.618 ± 20%)
          if (config.timing < 1.3 || config.timing > 2.0) {
            throw new Error('Cultural authenticity validation failed: Ma timing must respect golden ratio principles');
          }
          break;
        case 'wabi-sabi':
          // Wabi-sabi should be slower, more contemplative (2.0+ seconds)
          if (config.timing < 2.0) {
            throw new Error('Cultural authenticity validation failed: Wabi-sabi timing must allow for contemplation');
          }
          break;
        case 'kanso':
          // Kanso should be efficient and quick (< 1 second)
          if (config.timing > 1.0) {
            throw new Error('Cultural authenticity validation failed: Kanso timing must be efficient');
          }
          break;
      }
    }

    // Validate easing authenticity
    if (config.easing !== undefined && config.easing === 'linear') {
      throw new Error('Cultural authenticity validation failed: Linear easing lacks organic Japanese aesthetic qualities');
    }

    return true;
  }

  // Lifecycle management
  static initializeLibrary(libraryName: string): void {
    if (!this.libraryInitialized.has(libraryName)) {
      // Simulate library initialization
      this.libraryInitialized.add(libraryName);
    }
  }

  static cleanup(): void {
    // Clean up active animations and resources
    this.activeAnimations.clear();
  }

  static getActiveAnimationCount(): number {
    return this.activeAnimations.size;
  }

  // Children processing utilities
  static preserveAestheticAttributes(child: ReactNode): ReactNode {
    if (!React.isValidElement(child)) {
      return child;
    }

    // Preserve cultural significance and aesthetic mode attributes
    const preservedProps = ['data-aesthetic-mode', 'data-cultural-significance'];
    const culturalProps: Record<string, any> = {};

    preservedProps.forEach(prop => {
      if (child.props[prop]) {
        culturalProps[prop] = child.props[prop];
      }
    });

    return React.cloneElement(child, {
      ...child.props,
      ...culturalProps
    });
  }

  // Error handling and fallbacks
  static getFallbackConfig(errorType: string): AestheticConfig {
    // Return safe fallback configuration
    return {
      timing: 0.3,
      easing: 'ease-out'
    };
  }

  static checkLibraryDependencies(libraryName: string): boolean {
    // In a real implementation, this would check if library is available
    return true;
  }

  // Japanese aesthetic timing utilities
  protected getJapaneseTimingConfig(aestheticMode: AestheticMode): AestheticConfig {
    return BaseAnimationProvider.getAestheticConfig(aestheticMode);
  }

  protected addActiveAnimation(animationId: string): void {
    BaseAnimationProvider.activeAnimations.add(animationId);
  }

  protected removeActiveAnimation(animationId: string): void {
    BaseAnimationProvider.activeAnimations.delete(animationId);
  }

  // Common children processing patterns
  protected processChildrenWithAesthetics(
    children: ReactNode, 
    aestheticMode: AestheticMode,
    customProcessor?: (child: React.ReactElement, config: AestheticConfig) => React.ReactElement
  ): ReactNode {
    const aestheticConfig = this.getJapaneseTimingConfig(aestheticMode);

    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) {
        return child;
      }

      // Apply custom processor if provided
      if (customProcessor) {
        return customProcessor(child, aestheticConfig);
      }

      // Default processing: preserve aesthetic attributes
      return BaseAnimationProvider.preserveAestheticAttributes(child);
    });
  }

  // Common props for all providers
  protected getCommonProviderProps(
    aestheticMode: AestheticMode,
    optimizePerformance: boolean = false,
    season: string = 'spring'
  ): Record<string, any> {
    const aestheticConfig = this.getJapaneseTimingConfig(aestheticMode);
    const performanceConfig = BaseAnimationProvider.getPerformanceConfig({ optimizePerformance });
    const seasonalConfig = BaseAnimationProvider.getSeasonalConfig(season);

    return {
      'data-aesthetic-mode': aestheticMode,
      'data-aesthetic-timing': aestheticConfig.timing,
      'data-aesthetic-easing': aestheticConfig.easing,
      'data-performance-optimized': optimizePerformance,
      'data-target-fps': performanceConfig.targetFPS,
      'data-seasonal-energy': seasonalConfig.energy,
      'data-seasonal-temperament': seasonalConfig.temperament
    };
  }
}

// Export default for compatibility
export default BaseAnimationProvider;