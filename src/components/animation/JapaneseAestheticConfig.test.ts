import {
  getUnifiedAestheticConfig,
  getSeasonalConfig,
  getLibraryAdaptation,
  applySeasonalTiming,
  validateCulturalAuthenticity,
  generatePerformanceConfig,
  JAPANESE_AESTHETIC_CONFIGS,
  SEASONAL_AESTHETIC_CONFIGS,
  LIBRARY_AESTHETIC_ADAPTATIONS,
} from './JapaneseAestheticConfig';

describe('JapaneseAestheticConfig', () => {
  describe('Unified Aesthetic Configuration', () => {
    it('should provide Ma (間) configuration with golden ratio timing', () => {
      const maConfig = getUnifiedAestheticConfig('ma');
      
      expect(maConfig.timing.duration).toBeCloseTo(1.618, 3);
      expect(maConfig.spacing.factor).toBeCloseTo(1.618, 3);
      expect(maConfig.cultural.authenticity).toBe('high');
      expect(maConfig.simplicity.complexity).toBe('moderate');
    });

    it('should provide Wabi-sabi configuration with natural imperfection', () => {
      const wabiSabiConfig = getUnifiedAestheticConfig('wabi-sabi');
      
      expect(wabiSabiConfig.timing.duration).toBe(2.4);
      expect(wabiSabiConfig.imperfection.factor).toBe(0.15);
      expect(wabiSabiConfig.imperfection.naturalness).toBe(0.95);
      expect(wabiSabiConfig.cultural.authenticity).toBe('high');
    });

    it('should provide Kanso configuration with minimal complexity', () => {
      const kansoConfig = getUnifiedAestheticConfig('kanso');
      
      expect(kansoConfig.timing.duration).toBe(0.6);
      expect(kansoConfig.simplicity.complexity).toBe('minimal');
      expect(kansoConfig.simplicity.elements).toBe('essential');
      expect(kansoConfig.imperfection.factor).toBe(0.01);
    });

    it('should throw error for invalid aesthetic mode', () => {
      expect(() => {
        // @ts-expect-error - Testing invalid input
        getUnifiedAestheticConfig('invalid-mode');
      }).toThrow('Invalid aesthetic mode: invalid-mode');
    });
  });

  describe('Seasonal Configuration', () => {
    it('should provide spring configuration with awakening energy', () => {
      const springConfig = getSeasonalConfig('spring');
      
      expect(springConfig.energy).toBe(0.8);
      expect(springConfig.temperament).toBe('awakening');
      expect(springConfig.timing.emphasis).toBe('flowing');
      expect(springConfig.colors.primary).toContain('#FFB7C5'); // Sakura pink
    });

    it('should provide summer configuration with vibrant energy', () => {
      const summerConfig = getSeasonalConfig('summer');
      
      expect(summerConfig.energy).toBe(0.9);
      expect(summerConfig.temperament).toBe('vibrant');
      expect(summerConfig.timing.emphasis).toBe('quick');
    });

    it('should provide autumn configuration with contemplative energy', () => {
      const autumnConfig = getSeasonalConfig('autumn');
      
      expect(autumnConfig.energy).toBe(0.6);
      expect(autumnConfig.temperament).toBe('contemplative');
      expect(autumnConfig.timing.emphasis).toBe('deliberate');
    });

    it('should provide winter configuration with serene energy', () => {
      const winterConfig = getSeasonalConfig('winter');
      
      expect(winterConfig.energy).toBe(0.4);
      expect(winterConfig.temperament).toBe('serene');
      expect(winterConfig.timing.emphasis).toBe('gentle');
    });

    it('should throw error for invalid season', () => {
      expect(() => {
        getSeasonalConfig('invalid-season');
      }).toThrow('Invalid season: invalid-season');
    });
  });

  describe('Library-Specific Adaptations', () => {
    it('should provide Framer Motion Ma adaptation with layout emphasis', () => {
      const adaptation = getLibraryAdaptation('framer-motion', 'ma');
      
      expect(adaptation.layoutId).toBe(true);
      expect(adaptation.sharedLayout).toBe(true);
      expect(adaptation.gestureWeight).toBeCloseTo(0.618, 3);
    });

    it('should provide React Spring Ma adaptation with golden ratio physics', () => {
      const adaptation = getLibraryAdaptation('react-spring', 'ma');
      
      expect(adaptation.tension).toBe(100);
      expect(adaptation.friction).toBe(Math.round(100 / 1.618));
      expect(adaptation.precision).toBe(0.01);
    });

    it('should provide GSAP Ma adaptation with timeline staggering', () => {
      const adaptation = getLibraryAdaptation('gsap', 'ma');
      
      expect(adaptation.stagger).toBeCloseTo(0.618, 3);
      expect(adaptation.timelineComplexity).toBe('moderate');
      expect(adaptation.goldenRatioKeyframes).toBe(true);
    });

    it('should provide Wabi-sabi adaptations with natural variations', () => {
      const framerAdaptation = getLibraryAdaptation('framer-motion', 'wabi-sabi');
      const springAdaptation = getLibraryAdaptation('react-spring', 'wabi-sabi');
      
      expect(framerAdaptation.gestureVariance).toBe(0.15);
      expect(framerAdaptation.organicDrag).toBe(true);
      
      expect(springAdaptation.wobbliness).toBe(0.15);
      expect(springAdaptation.naturalVariation).toBe(true);
    });

    it('should provide Kanso adaptations with minimal complexity', () => {
      const gsapAdaptation = getLibraryAdaptation('gsap', 'kanso');
      const lottieAdaptation = getLibraryAdaptation('lottie', 'kanso');
      
      expect(gsapAdaptation.stagger).toBe(0.1);
      expect(gsapAdaptation.timelineComplexity).toBe('simple');
      
      expect(lottieAdaptation.cleanPaths).toBe(true);
      expect(lottieAdaptation.minimalFrames).toBe(true);
    });

    it('should throw error for unsupported library', () => {
      expect(() => {
        getLibraryAdaptation('unsupported-library', 'ma');
      }).toThrow('Unsupported animation library: unsupported-library');
    });
  });

  describe('Seasonal Timing Application', () => {
    it('should apply spring timing multiplier to base configuration', () => {
      const baseConfig = getUnifiedAestheticConfig('ma');
      const seasonalConfig = applySeasonalTiming(baseConfig, 'spring');
      
      const expectedDuration = baseConfig.timing.duration * 1.2; // Spring multiplier
      expect(seasonalConfig.timing.duration).toBeCloseTo(expectedDuration, 3);
      expect(seasonalConfig.cultural.description).toContain('spring seasonal adaptation');
    });

    it('should apply summer timing multiplier to base configuration', () => {
      const baseConfig = getUnifiedAestheticConfig('kanso');
      const seasonalConfig = applySeasonalTiming(baseConfig, 'summer');
      
      const expectedDuration = baseConfig.timing.duration * 0.9; // Summer multiplier
      expect(seasonalConfig.timing.duration).toBeCloseTo(expectedDuration, 3);
    });

    it('should apply winter timing multiplier for slower animations', () => {
      const baseConfig = getUnifiedAestheticConfig('wabi-sabi');
      const seasonalConfig = applySeasonalTiming(baseConfig, 'winter');
      
      const expectedDuration = baseConfig.timing.duration * 1.6; // Winter multiplier
      expect(seasonalConfig.timing.duration).toBeCloseTo(expectedDuration, 3);
    });
  });

  describe('Cultural Authenticity Validation', () => {
    it('should validate authentic Ma configuration', () => {
      const validMaConfig = {
        timing: { duration: 1.618 },
        spacing: { factor: 1.618 },
      };
      
      expect(() => {
        validateCulturalAuthenticity('ma', validMaConfig);
      }).not.toThrow();
    });

    it('should reject Ma configuration with timing too fast', () => {
      const invalidMaConfig = {
        timing: { duration: 0.5 }, // Too fast for Ma principles
      };
      
      expect(() => {
        validateCulturalAuthenticity('ma', invalidMaConfig);
      }).toThrow('Ma timing too fast - must allow for meaningful pauses');
    });

    it('should reject Ma configuration with non-golden ratio spacing', () => {
      const invalidMaConfig = {
        spacing: { factor: 3.0 }, // Too far from golden ratio
      };
      
      expect(() => {
        validateCulturalAuthenticity('ma', invalidMaConfig);
      }).toThrow('Ma spacing deviates too far from golden ratio principles');
    });

    it('should validate authentic Wabi-sabi configuration', () => {
      const validWabiSabiConfig = {
        imperfection: { factor: 0.15 },
      };
      
      expect(() => {
        validateCulturalAuthenticity('wabi-sabi', validWabiSabiConfig);
      }).not.toThrow();
    });

    it('should reject Wabi-sabi configuration with insufficient imperfection', () => {
      const invalidWabiSabiConfig = {
        imperfection: { factor: 0.01 }, // Too perfect for wabi-sabi
      };
      
      expect(() => {
        validateCulturalAuthenticity('wabi-sabi', invalidWabiSabiConfig);
      }).toThrow('Wabi-sabi requires natural imperfection - increase imperfection factor');
    });

    it('should validate authentic Kanso configuration', () => {
      const validKansoConfig = {
        simplicity: { complexity: 'minimal' as const },
      };
      
      expect(() => {
        validateCulturalAuthenticity('kanso', validKansoConfig);
      }).not.toThrow();
    });

    it('should reject Kanso configuration with excessive complexity', () => {
      const invalidKansoConfig = {
        simplicity: { complexity: 'rich' as const },
      };
      
      expect(() => {
        validateCulturalAuthenticity('kanso', invalidKansoConfig);
      }).toThrow('Kanso requires minimal complexity - eliminate non-essential elements');
    });
  });

  describe('Performance Configuration Generation', () => {
    it('should generate 60fps performance configuration by default', () => {
      const perfConfig = generatePerformanceConfig('ma');
      
      expect(perfConfig.targetFPS).toBe(60);
      expect(perfConfig.frameTime).toBeCloseTo(16.67, 2); // 1000/60
      expect(perfConfig.hardwareAcceleration).toBe(true);
      expect(perfConfig.willChange).toBe(true);
    });

    it('should generate custom FPS performance configuration', () => {
      const perfConfig = generatePerformanceConfig('wabi-sabi', 30);
      
      expect(perfConfig.targetFPS).toBe(30);
      expect(perfConfig.frameTime).toBeCloseTo(33.33, 2); // 1000/30
    });

    it('should include Ma-specific optimizations', () => {
      const maPerf = generatePerformanceConfig('ma');
      
      expect(maPerf.goldenRatioOptimization).toBe(true);
      expect(maPerf.spatialOptimization).toBe(true);
    });

    it('should include Wabi-sabi specific optimizations', () => {
      const wabiSabiPerf = generatePerformanceConfig('wabi-sabi');
      
      expect(wabiSabiPerf.organicVariationCaching).toBe(true);
      expect(wabiSabiPerf.imperfectionPrecomputation).toBe(true);
    });

    it('should include Kanso specific optimizations', () => {
      const kansoPerf = generatePerformanceConfig('kanso');
      
      expect(kansoPerf.minimalAnimationSet).toBe(true);
      expect(kansoPerf.directPathOptimization).toBe(true);
    });
  });

  describe('Configuration Immutability', () => {
    it('should return deep copies to prevent configuration mutation', () => {
      const config1 = getUnifiedAestheticConfig('ma');
      const config2 = getUnifiedAestheticConfig('ma');
      
      // Modify one config
      config1.timing.duration = 999;
      
      // Other config should be unchanged
      expect(config2.timing.duration).toBeCloseTo(1.618, 3);
    });

    it('should protect seasonal configuration from mutation', () => {
      const seasonal1 = getSeasonalConfig('spring');
      const seasonal2 = getSeasonalConfig('spring');
      
      seasonal1.energy = 999;
      
      expect(seasonal2.energy).toBe(0.8);
    });
  });

  describe('Configuration Completeness', () => {
    it('should provide complete configuration for all aesthetic modes', () => {
      const modes = ['ma', 'wabi-sabi', 'kanso'] as const;
      
      modes.forEach(mode => {
        const config = getUnifiedAestheticConfig(mode);
        
        expect(config.timing).toBeDefined();
        expect(config.spacing).toBeDefined();
        expect(config.imperfection).toBeDefined();
        expect(config.simplicity).toBeDefined();
        expect(config.cultural).toBeDefined();
        
        expect(config.cultural.authenticity).toMatch(/^(high|medium|adapted)$/);
        expect(config.cultural.source).toBeDefined();
        expect(config.cultural.description).toBeDefined();
      });
    });

    it('should provide complete seasonal configurations', () => {
      const seasons = ['spring', 'summer', 'autumn', 'winter'];
      
      seasons.forEach(season => {
        const config = getSeasonalConfig(season);
        
        expect(config.energy).toBeGreaterThan(0);
        expect(config.temperament).toBeDefined();
        expect(config.easing).toBeDefined();
        expect(config.colors.primary).toHaveLength(3);
        expect(config.timing.multiplier).toBeGreaterThan(0);
      });
    });

    it('should provide library adaptations for all supported combinations', () => {
      const libraries = ['framer-motion', 'react-spring', 'gsap', 'lottie', 'anime-js'];
      const modes = ['ma', 'wabi-sabi', 'kanso'] as const;
      
      libraries.forEach(library => {
        modes.forEach(mode => {
          expect(() => {
            getLibraryAdaptation(library, mode);
          }).not.toThrow();
        });
      });
    });
  });
});