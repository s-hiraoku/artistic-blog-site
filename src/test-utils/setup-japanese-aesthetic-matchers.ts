/**
 * Jest Custom Matchers for Japanese Aesthetic Testing
 * 
 * This module extends Jest's expect functionality with custom matchers
 * for testing Japanese aesthetic principles across all components.
 */

import { assertions } from './japanese-aesthetic-testing';

// Extend Jest matchers interface
declare global {
  namespace jest {
    interface Matchers<R> {
      toMatchCulturalAuthenticity(mode: string): R;
      toMaintain60FPS(animationName: string): R;
      toHaveProperMaSpacing(spacingType: string): R;
      toShowWabiSabiTiming(timingType: string): R;
      toFollowKansoMinimalism(): R;
    }
  }
}

// Register custom matchers with Jest
expect.extend({
  toMatchCulturalAuthenticity: assertions.toMatchCulturalAuthenticity,
  toMaintain60FPS: assertions.toMaintain60FPS,
  toHaveProperMaSpacing: assertions.toHaveProperMaSpacing,
  toShowWabiSabiTiming: assertions.toShowWabiSabiTiming,
  toFollowKansoMinimalism: assertions.toFollowKansoMinimalism,
});

export {}; // Make this a module