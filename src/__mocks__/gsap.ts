// Mock GSAP for testing complex timeline animations
// GSAP is the gold standard for timeline-based animations

// Mock timeline class
class MockTimeline {
  private _duration = 0;
  private _progress = 0;
  private _paused = false;
  private _reversed = false;
  
  to(target: any, duration: number, vars: any = {}) {
    this._duration += duration;
    return this;
  }
  
  from(target: any, duration: number, vars: any = {}) {
    this._duration += duration;
    return this;
  }
  
  fromTo(target: any, duration: number, fromVars: any, toVars: any) {
    this._duration += duration;
    return this;
  }
  
  set(target: any, vars: any) {
    return this;
  }
  
  add(value: any, position?: string | number) {
    return this;
  }
  
  call(callback: Function, params?: any[], scope?: any, position?: string | number) {
    setTimeout(callback, 0);
    return this;
  }
  
  staggerTo(targets: any[], duration: number, vars: any, stagger: number) {
    this._duration += duration + (targets.length * stagger);
    return this;
  }
  
  staggerFrom(targets: any[], duration: number, vars: any, stagger: number) {
    this._duration += duration + (targets.length * stagger);
    return this;
  }
  
  staggerFromTo(targets: any[], duration: number, fromVars: any, toVars: any, stagger: number) {
    this._duration += duration + (targets.length * stagger);
    return this;
  }
  
  play() {
    this._paused = false;
    return this;
  }
  
  pause() {
    this._paused = true;
    return this;
  }
  
  resume() {
    this._paused = false;
    return this;
  }
  
  reverse() {
    this._reversed = !this._reversed;
    return this;
  }
  
  restart() {
    this._progress = 0;
    this._paused = false;
    return this;
  }
  
  seek(position: number | string) {
    this._progress = typeof position === 'number' ? position : 0;
    return this;
  }
  
  progress(value?: number) {
    if (value !== undefined) {
      this._progress = value;
      return this;
    }
    return this._progress;
  }
  
  duration(value?: number) {
    if (value !== undefined) {
      this._duration = value;
      return this;
    }
    return this._duration;
  }
  
  timeScale(value?: number) {
    return this;
  }
  
  kill() {
    return this;
  }
  
  clear() {
    this._duration = 0;
    return this;
  }
  
  repeat(value: number) {
    return this;
  }
  
  repeatDelay(value: number) {
    return this;
  }
  
  yoyo(value: boolean) {
    return this;
  }
  
  delay(value: number) {
    return this;
  }
}

// Mock main GSAP object
const mockGSAP = {
  // Core animation methods
  to(target: any, duration: number, vars: any = {}) {
    const tween = {
      target,
      duration,
      vars,
      progress: jest.fn().mockReturnValue(0),
      play: jest.fn(),
      pause: jest.fn(),
      reverse: jest.fn(),
      restart: jest.fn(),
      kill: jest.fn(),
      seek: jest.fn(),
      delay: jest.fn().mockReturnThis(),
      repeat: jest.fn().mockReturnThis(),
      yoyo: jest.fn().mockReturnThis(),
      onComplete: vars.onComplete || (() => {}),
      onUpdate: vars.onUpdate || (() => {}),
    };
    
    // Simulate animation completion
    if (vars.onComplete) {
      setTimeout(vars.onComplete, duration * 1000);
    }
    
    return tween;
  },
  
  from(target: any, duration: number, vars: any = {}) {
    return this.to(target, duration, vars);
  },
  
  fromTo(target: any, duration: number, fromVars: any, toVars: any) {
    return this.to(target, duration, { ...fromVars, ...toVars });
  },
  
  set(target: any, vars: any) {
    return this.to(target, 0, vars);
  },
  
  // Timeline creation
  timeline(vars: any = {}) {
    return new MockTimeline();
  },
  
  // Utility methods
  delayedCall(delay: number, callback: Function, params?: any[], scope?: any) {
    setTimeout(() => callback.apply(scope, params || []), delay * 1000);
    return {
      kill: jest.fn(),
      pause: jest.fn(),
      play: jest.fn(),
    };
  },
  
  // Selector utility
  utils: {
    selector: (selector: string) => {
      if (typeof document !== 'undefined') {
        return document.querySelectorAll(selector);
      }
      return [];
    },
    toArray: (value: any) => Array.isArray(value) ? value : [value],
    shuffle: (array: any[]) => array.sort(() => Math.random() - 0.5),
    random: (min: number, max: number, snapIncrement?: number) => {
      const value = Math.random() * (max - min) + min;
      return snapIncrement ? Math.round(value / snapIncrement) * snapIncrement : value;
    },
    pipe: (...functions: Function[]) => (value: any) => functions.reduce((acc, fn) => fn(acc), value),
  },
  
  // Easing functions
  Power0: { easeNone: 'linear' },
  Power1: { easeIn: 'ease-in', easeOut: 'ease-out', easeInOut: 'ease-in-out' },
  Power2: { easeIn: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)', easeOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', easeInOut: 'cubic-bezier(0.455, 0.03, 0.515, 0.955)' },
  Power3: { easeIn: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)', easeOut: 'cubic-bezier(0.215, 0.61, 0.355, 1)', easeInOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)' },
  Power4: { easeIn: 'cubic-bezier(0.895, 0.03, 0.685, 0.22)', easeOut: 'cubic-bezier(0.165, 0.84, 0.44, 1)', easeInOut: 'cubic-bezier(0.77, 0, 0.175, 1)' },
  
  // Specialized easings
  Elastic: { easeIn: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', easeOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', easeInOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' },
  Back: { easeIn: 'cubic-bezier(0.6, -0.28, 0.735, 0.045)', easeOut: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)', easeInOut: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' },
  Bounce: { easeIn: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', easeOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', easeInOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' },
  
  // Japanese aesthetic easings for GSAP
  JapaneseEasings: {
    ma: {
      // 間 (Ma) - Spacious, contemplative timing
      slow: 'cubic-bezier(0.23, 1, 0.32, 1)', // Very slow, deliberate
      medium: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // Gentle, flowing
      fast: 'cubic-bezier(0.19, 1, 0.22, 1)', // Still mindful, but quicker
    },
    wabiSabi: {
      // 侘寂 (Wabi-sabi) - Imperfect, natural timing
      subtle: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // Barely perceptible irregularity
      moderate: 'cubic-bezier(0.23, 1, 0.32, 1)', // Noticeable organic feel
      pronounced: 'cubic-bezier(0.19, 1, 0.22, 1)', // Clear imperfection
    },
    kanso: {
      // 簡素 (Kanso) - Simple, clean timing
      minimal: 'cubic-bezier(0.25, 0.1, 0.25, 1)', // Direct, no flourish
      clean: 'cubic-bezier(0.4, 0, 0.2, 1)', // Material Design inspired
      efficient: 'cubic-bezier(0.4, 0, 0.6, 1)', // Quick, purposeful
    },
    seasonal: {
      spring: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // Fresh, bouncy
      summer: 'cubic-bezier(0.23, 1, 0.32, 1)', // Flowing, relaxed
      autumn: 'cubic-bezier(0.19, 1, 0.22, 1)', // Gradual, settling
      winter: 'cubic-bezier(0.4, 0, 0.2, 1)', // Crisp, sharp
    },
  },
  
  // Performance and testing utilities
  ticker: {
    add: jest.fn(),
    remove: jest.fn(),
    fps: jest.fn().mockReturnValue(60),
  },
  
  // Registration (for plugins)
  registerPlugin: jest.fn(),
  
  // Global settings
  globalTimeline: new MockTimeline(),
  
  // Effects and transforms for testing
  effects: {
    fadeIn: (target: any, duration: number = 1) => mockGSAP.to(target, duration, { opacity: 1 }),
    fadeOut: (target: any, duration: number = 1) => mockGSAP.to(target, duration, { opacity: 0 }),
    slideIn: (target: any, duration: number = 1, direction: string = 'left') => {
      const fromVars = direction === 'left' ? { x: -100 } : { y: -100 };
      return mockGSAP.fromTo(target, duration, fromVars, { x: 0, y: 0 });
    },
    scale: (target: any, duration: number = 1, scale: number = 1.1) => 
      mockGSAP.to(target, duration, { scale }),
  },
};

// ScrollTrigger mock (commonly used with GSAP)
export const ScrollTrigger = {
  create: jest.fn((options: any) => ({
    kill: jest.fn(),
    refresh: jest.fn(),
    update: jest.fn(),
    enable: jest.fn(),
    disable: jest.fn(),
    progress: jest.fn().mockReturnValue(0),
  })),
  refresh: jest.fn(),
  update: jest.fn(),
  killAll: jest.fn(),
  batch: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
};

// TextPlugin mock
export const TextPlugin = {
  register: jest.fn(),
};

// DrawSVGPlugin mock
export const DrawSVGPlugin = {
  register: jest.fn(),
};

// MorphSVGPlugin mock
export const MorphSVGPlugin = {
  register: jest.fn(),
};

// Japanese aesthetic animation presets for GSAP
export const JapaneseAnimationPresets = {
  // 間 (Ma) - Spacing and timing
  maEntranceStagger: {
    duration: 0.8,
    stagger: 0.15,
    ease: mockGSAP.JapaneseEasings.ma.medium,
    from: { opacity: 0, y: 30 },
    to: { opacity: 1, y: 0 },
  },
  
  // 侘寂 (Wabi-sabi) - Imperfect beauty
  wabiSabiFloat: {
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: mockGSAP.JapaneseEasings.wabiSabi.subtle,
    to: { 
      y: '+=5',
      rotation: '+=0.5',
      scale: 1.02,
    },
  },
  
  // 簡素 (Kanso) - Simplicity
  kansoFadeIn: {
    duration: 0.6,
    ease: mockGSAP.JapaneseEasings.kanso.clean,
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  
  // Seasonal transitions
  seasonalTransition: {
    spring: {
      duration: 1.2,
      ease: mockGSAP.JapaneseEasings.seasonal.spring,
      to: { 
        backgroundColor: '#E8F5E8',
        color: '#2D5016',
      },
    },
    summer: {
      duration: 1.5,
      ease: mockGSAP.JapaneseEasings.seasonal.summer,
      to: { 
        backgroundColor: '#F0F8FF',
        color: '#1E3A8A',
      },
    },
    autumn: {
      duration: 1.8,
      ease: mockGSAP.JapaneseEasings.seasonal.autumn,
      to: { 
        backgroundColor: '#FFF8DC',
        color: '#8B4513',
      },
    },
    winter: {
      duration: 1.0,
      ease: mockGSAP.JapaneseEasings.seasonal.winter,
      to: { 
        backgroundColor: '#F8F8FF',
        color: '#2F4F4F',
      },
    },
  },
};

// Performance testing utilities
export const gsapTestUtils = {
  // Measure timeline performance
  measureTimelinePerformance: (timeline: any) => {
    const startTime = performance.now();
    // Mock performance measurement
    const endTime = performance.now();
    return endTime - startTime;
  },
  
  // Validate 60fps performance
  validate60FPS: (animation: any) => {
    // Mock frame rate validation
    return true; // In real implementation, this would measure actual frame rates
  },
  
  // Test Japanese aesthetic timing
  validateJapaneseAestheticTiming: (animationType: keyof typeof JapaneseAnimationPresets) => {
    const preset = JapaneseAnimationPresets[animationType];
    if (!preset) return false;
    
    // Validate duration ranges for different aesthetics
    const validRanges = {
      maEntranceStagger: { min: 0.5, max: 1.5 },
      wabiSabiFloat: { min: 2.0, max: 5.0 },
      kansoFadeIn: { min: 0.3, max: 1.0 },
    };
    
    const range = validRanges[animationType];
    if (range && preset.duration) {
      return preset.duration >= range.min && preset.duration <= range.max;
    }
    
    return true;
  },
};

// Export default as GSAP
export default mockGSAP;

// Named exports for common patterns
export const gsap = mockGSAP;
export const TimelineLite = MockTimeline;
export const TimelineMax = MockTimeline;
export const TweenLite = { to: mockGSAP.to, from: mockGSAP.from, fromTo: mockGSAP.fromTo };
export const TweenMax = mockGSAP;