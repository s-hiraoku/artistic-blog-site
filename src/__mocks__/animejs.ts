// Mock Anime.js for testing micro-interactions and lightweight animations
// Anime.js is perfect for small, efficient animations

// Mock animation instance
interface MockAnimeInstance {
  play: jest.Mock;
  pause: jest.Mock;
  restart: jest.Mock;
  reverse: jest.Mock;
  seek: jest.Mock;
  finished: Promise<void>;
  began: boolean;
  paused: boolean;
  completed: boolean;
  reversed: boolean;
  duration: number;
  progress: number;
  timeRemaining: number;
  currentTime: number;
}

// Mock anime function
const mockAnime = jest.fn((params: any = {}) => {
  const {
    targets,
    duration = 1000,
    easing = 'easeOutExpo',
    delay = 0,
    direction = 'normal',
    loop = false,
    autoplay = true,
    complete,
    update,
    begin,
    run,
    change,
    changeBegin,
    changeComplete,
    loopBegin,
    loopComplete,
    ...properties
  } = params;

  // Mock instance with essential properties and methods
  const instance: MockAnimeInstance = {
    play: jest.fn().mockReturnThis(),
    pause: jest.fn().mockReturnThis(),
    restart: jest.fn().mockReturnThis(),
    reverse: jest.fn().mockReturnThis(),
    seek: jest.fn().mockReturnThis(),
    finished: Promise.resolve(),
    began: autoplay,
    paused: !autoplay,
    completed: false,
    reversed: false,
    duration,
    progress: 0,
    timeRemaining: duration,
    currentTime: 0,
  };

  // Simulate animation lifecycle
  if (autoplay) {
    setTimeout(() => {
      begin?.(instance);
      if (update) {
        // Simulate progress updates
        let progress = 0;
        const updateInterval = setInterval(() => {
          progress += 10;
          instance.progress = progress;
          instance.currentTime = (progress / 100) * duration;
          instance.timeRemaining = duration - instance.currentTime;
          
          update(instance);
          
          if (progress >= 100) {
            clearInterval(updateInterval);
            instance.completed = true;
            complete?.(instance);
          }
        }, duration / 10);
      } else {
        // Just complete after duration
        setTimeout(() => {
          instance.completed = true;
          complete?.(instance);
        }, duration);
      }
    }, delay);
  }

  return instance;
});

// Mock timeline functionality
mockAnime.timeline = jest.fn((params: any = {}) => {
  const timeline = {
    add: jest.fn().mockReturnThis(),
    play: jest.fn().mockReturnThis(),
    pause: jest.fn().mockReturnThis(),
    restart: jest.fn().mockReturnThis(),
    reverse: jest.fn().mockReturnThis(),
    seek: jest.fn().mockReturnThis(),
    duration: 0,
    progress: 0,
    currentTime: 0,
    children: [],
    began: false,
    paused: true,
    completed: false,
    reversed: false,
    finished: Promise.resolve(),
  };

  // Mock add method that accepts anime instances
  timeline.add = jest.fn((params: any) => {
    const animationInstance = mockAnime(params);
    timeline.children.push(animationInstance);
    timeline.duration += animationInstance.duration;
    return timeline;
  });

  return timeline;
});

// Mock utility functions
mockAnime.random = jest.fn((min: number, max: number) => 
  Math.random() * (max - min) + min
);

mockAnime.stagger = jest.fn((value: number, options: any = {}) => {
  const { grid, axis, ease, direction, start } = options;
  
  // Return a function that calculates stagger delay
  return (el: any, i: number) => {
    let delay = i * value;
    
    if (grid) {
      // Grid-based stagger calculation
      const [cols, rows] = grid;
      const col = i % cols;
      const row = Math.floor(i / cols);
      
      if (axis === 'x') {
        delay = col * value;
      } else if (axis === 'y') {
        delay = row * value;
      } else {
        delay = (col + row) * value;
      }
    }
    
    if (start) {
      delay += start;
    }
    
    return delay;
  };
});

mockAnime.set = jest.fn((targets: any, props: any) => {
  // Mock immediate property setting
  return mockAnime({ targets, ...props, duration: 0 });
});

mockAnime.remove = jest.fn((targets: any) => {
  // Mock target removal
  return true;
});

mockAnime.get = jest.fn((targets: any, prop: string, unit?: string) => {
  // Mock property getter
  return '0px'; // Default mock value
});

mockAnime.path = jest.fn((path: string | SVGPathElement) => {
  // Mock SVG path utilities
  return {
    x: jest.fn(() => 0),
    y: jest.fn(() => 0),
    angle: jest.fn(() => 0),
  };
});

// Mock easing functions for Japanese aesthetics
mockAnime.easings = {
  // Built-in easings
  linear: 'linear',
  easeInQuad: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)',
  easeOutQuad: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  easeInOutQuad: 'cubic-bezier(0.455, 0.03, 0.515, 0.955)',
  easeInCubic: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)',
  easeOutCubic: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  easeInOutCubic: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
  easeInQuart: 'cubic-bezier(0.895, 0.03, 0.685, 0.22)',
  easeOutQuart: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
  easeInOutQuart: 'cubic-bezier(0.77, 0, 0.175, 1)',
  easeInQuint: 'cubic-bezier(0.755, 0.05, 0.855, 0.06)',
  easeOutQuint: 'cubic-bezier(0.23, 1, 0.32, 1)',
  easeInOutQuint: 'cubic-bezier(0.86, 0, 0.07, 1)',
  easeInSine: 'cubic-bezier(0.47, 0, 0.745, 0.715)',
  easeOutSine: 'cubic-bezier(0.39, 0.575, 0.565, 1)',
  easeInOutSine: 'cubic-bezier(0.445, 0.05, 0.55, 0.95)',
  easeInExpo: 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
  easeOutExpo: 'cubic-bezier(0.19, 1, 0.22, 1)',
  easeInOutExpo: 'cubic-bezier(1, 0, 0, 1)',
  easeInCirc: 'cubic-bezier(0.6, 0.04, 0.98, 0.335)',
  easeOutCirc: 'cubic-bezier(0.075, 0.82, 0.165, 1)',
  easeInOutCirc: 'cubic-bezier(0.785, 0.135, 0.15, 0.86)',
  easeInBack: 'cubic-bezier(0.6, -0.28, 0.735, 0.045)',
  easeOutBack: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  easeInOutBack: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',

  // Japanese aesthetic easings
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
};

// Mock bezier curve generator
mockAnime.bezier = jest.fn((x1: number, y1: number, x2: number, y2: number) =>
  `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`
);

// Mock spring physics for natural motion
mockAnime.spring = jest.fn((mass: number, stiffness: number, damping: number, velocity: number) => {
  // Simplified spring calculation for testing
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  
  if (zeta < 1) {
    // Underdamped
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    return `spring(${mass}, ${stiffness}, ${damping}, ${velocity})`;
  } else {
    // Overdamped or critically damped
    return `spring(${mass}, ${stiffness}, ${damping}, ${velocity})`;
  }
});

// Japanese aesthetic animation presets for micro-interactions
export const JapaneseAnimePresets = {
  // 間 (Ma) - Spacious timing for micro-interactions
  maHover: {
    scale: [1, 1.05],
    duration: 800,
    easing: mockAnime.easings.ma.medium,
    direction: 'alternate',
  },
  maClick: {
    scale: [1, 0.95, 1],
    duration: 600,
    easing: mockAnime.easings.ma.fast,
  },
  maFocus: {
    outline: ['0px solid transparent', '2px solid #007acc'],
    duration: 400,
    easing: mockAnime.easings.ma.slow,
  },

  // 侘寂 (Wabi-sabi) - Imperfect, natural micro-interactions
  wabiSabiHover: {
    scale: [1, 1.02],
    rotate: [0, 0.5],
    duration: 1200,
    easing: mockAnime.easings.wabiSabi.subtle,
    direction: 'alternate',
  },
  wabiSabiClick: {
    scale: [1, 0.98, 1.01, 1],
    rotate: [0, -0.3, 0.2, 0],
    duration: 800,
    easing: mockAnime.easings.wabiSabi.moderate,
  },

  // 簡素 (Kanso) - Simple, direct micro-interactions
  kansoHover: {
    backgroundColor: ['#f0f0f0', '#e0e0e0'],
    duration: 200,
    easing: mockAnime.easings.kanso.clean,
  },
  kansoClick: {
    scale: [1, 0.96, 1],
    duration: 150,
    easing: mockAnime.easings.kanso.efficient,
  },
  kansoFocus: {
    borderColor: ['#ccc', '#007acc'],
    duration: 100,
    easing: mockAnime.easings.kanso.minimal,
  },

  // Common micro-interaction patterns
  buttonRipple: {
    scale: [0, 1],
    opacity: [1, 0],
    duration: 600,
    easing: 'easeOutCirc',
  },
  tooltipFade: {
    opacity: [0, 1],
    translateY: [10, 0],
    duration: 300,
    easing: 'easeOutQuart',
  },
  menuSlide: {
    translateX: [-100, 0],
    opacity: [0, 1],
    duration: 400,
    easing: 'easeOutExpo',
    delay: mockAnime.stagger(50),
  },
  cardFlip: {
    rotateY: [0, 180],
    duration: 800,
    easing: 'easeInOutBack',
  },
  progressBar: {
    scaleX: [0, 1],
    duration: 2000,
    easing: 'easeOutQuart',
  },
};

// Performance testing utilities for anime.js
export const animeTestUtils = {
  // Measure animation performance
  measureAnimationPerformance: (params: any) => {
    const startTime = performance.now();
    const animation = mockAnime(params);
    const endTime = performance.now();
    
    return {
      setupTime: endTime - startTime,
      duration: params.duration || 1000,
      estimatedFPS: 60, // Anime.js is generally performant
      complexity: Object.keys(params).length,
    };
  },

  // Validate Japanese aesthetic timing
  validateJapaneseAestheticTiming: (presetName: keyof typeof JapaneseAnimePresets) => {
    const preset = JapaneseAnimePresets[presetName];
    if (!preset) return false;

    const expectedDurations = {
      maHover: { min: 600, max: 1200 },
      maClick: { min: 400, max: 800 },
      maFocus: { min: 300, max: 600 },
      wabiSabiHover: { min: 800, max: 1500 },
      wabiSabiClick: { min: 600, max: 1000 },
      kansoHover: { min: 100, max: 300 },
      kansoClick: { min: 100, max: 200 },
      kansoFocus: { min: 50, max: 150 },
    };

    const range = expectedDurations[presetName];
    if (range && preset.duration) {
      return preset.duration >= range.min && preset.duration <= range.max;
    }

    return true;
  },

  // Test micro-interaction responsiveness
  testMicroInteractionResponsiveness: (preset: any) => {
    const isResponsive = preset.duration <= 300; // Micro-interactions should be quick
    const hasProperEasing = preset.easing !== 'linear';
    const hasReasonableScale = !preset.scale || 
      (Array.isArray(preset.scale) && 
       preset.scale.every((s: number) => s >= 0.8 && s <= 1.2));

    return {
      isResponsive,
      hasProperEasing,
      hasReasonableScale,
      overall: isResponsive && hasProperEasing && hasReasonableScale,
    };
  },
};

// Export as default and named export
export default mockAnime;
export { mockAnime as anime };

// Additional exports for comprehensive testing
export const timeline = mockAnime.timeline;
export const random = mockAnime.random;
export const stagger = mockAnime.stagger;
export const set = mockAnime.set;
export const remove = mockAnime.remove;
export const get = mockAnime.get;
export const path = mockAnime.path;
export const easings = mockAnime.easings;
export const bezier = mockAnime.bezier;
export const spring = mockAnime.spring;