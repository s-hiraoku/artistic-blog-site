// Mock Lottie React for testing vector animations
import { forwardRef, useImperativeHandle } from 'react';

// Mock Lottie component
export const Lottie = forwardRef<any, any>((props, ref) => {
  const {
    animationData,
    autoplay = true,
    loop = true,
    speed = 1,
    direction = 1,
    isPaused = false,
    isStopped = false,
    segments,
    goTo,
    style,
    className,
    rendererSettings,
    height,
    width,
    onComplete,
    onLoopComplete,
    onEnterFrame,
    onSegmentStart,
    onConfigReady,
    onDataReady,
    onDataFailed,
    onLoadedImages,
    onDOMLoaded,
    ...rest
  } = props;

  // Mock animation instance methods
  const animationInstance = {
    play: jest.fn(() => {
      if (onComplete) setTimeout(onComplete, 1000);
    }),
    stop: jest.fn(),
    pause: jest.fn(),
    setSpeed: jest.fn(),
    setDirection: jest.fn(),
    goToAndStop: jest.fn(),
    goToAndPlay: jest.fn(),
    setSubframe: jest.fn(),
    destroy: jest.fn(),
    getDuration: jest.fn(() => 2000), // 2 seconds default
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    resize: jest.fn(),
    setVolume: jest.fn(),
    mute: jest.fn(),
    unmute: jest.fn(),
    getRegisteredAnimations: jest.fn(() => []),
    loadAnimation: jest.fn(),
    searchAnimations: jest.fn(),
    freeze: jest.fn(),
    unfreeze: jest.fn(),
    setLocationHref: jest.fn(),
    setupPuppeteerEnvironment: jest.fn(),
  };

  // Expose methods through ref
  useImperativeHandle(ref, () => animationInstance, []);

  // Mock animation data processing
  const processedAnimationData = animationData ? {
    v: '5.7.4', // Lottie version
    fr: 60, // Frame rate
    ip: 0, // In point
    op: 120, // Out point (2 seconds at 60fps)
    w: width || 400,
    h: height || 400,
    nm: 'Mock Animation',
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4, // Shape layer
        nm: 'Mock Shape',
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [200, 200, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 0, k: [100, 100, 100] },
        },
        ao: 0,
        shapes: [],
        ip: 0,
        op: 120,
        st: 0,
        bm: 0,
      },
    ],
    markers: [],
  } : null;

  // Create container style
  const containerStyle = {
    width: width || '100%',
    height: height || '100%',
    ...style,
  };

  return (
    <div
      className={className}
      style={containerStyle}
      data-testid="lottie-animation"
      data-animation-name={animationData?.nm || 'mock-animation'}
      data-autoplay={autoplay}
      data-loop={loop}
      data-speed={speed}
      data-direction={direction}
      data-is-paused={isPaused}
      data-is-stopped={isStopped}
      data-frame-rate={processedAnimationData?.fr || 60}
      data-duration={processedAnimationData?.op || 120}
      {...rest}
    >
      {/* Mock SVG for visual testing */}
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${processedAnimationData?.w || 400} ${processedAnimationData?.h || 400}`}
        style={{ display: 'block' }}
      >
        <rect
          width="80%"
          height="80%"
          x="10%"
          y="10%"
          fill="#f0f0f0"
          stroke="#ccc"
          strokeDasharray="5,5"
          rx="4"
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="12"
          fill="#666"
        >
          Mock Lottie
        </text>
      </svg>
    </div>
  );
});

Lottie.displayName = 'Lottie';

// Mock useLottie hook
export const useLottie = (options: any) => {
  const {
    animationData,
    autoplay = true,
    loop = true,
    speed = 1,
    direction = 1,
    onComplete,
    onLoopComplete,
    onEnterFrame,
  } = options;

  const View = (
    <Lottie
      animationData={animationData}
      autoplay={autoplay}
      loop={loop}
      speed={speed}
      direction={direction}
      onComplete={onComplete}
      onLoopComplete={onLoopComplete}
      onEnterFrame={onEnterFrame}
    />
  );

  const animationInstance = {
    play: jest.fn(),
    stop: jest.fn(),
    pause: jest.fn(),
    setSpeed: jest.fn(),
    setDirection: jest.fn(),
    goToAndStop: jest.fn(),
    goToAndPlay: jest.fn(),
    destroy: jest.fn(),
    getDuration: jest.fn(() => 2000),
  };

  return { View, ...animationInstance };
};

// Mock useLottieInteractivity hook
export const useLottieInteractivity = (options: any) => {
  return {
    currentState: {
      type: 'playing',
      value: 0.5,
    },
    setters: {
      play: jest.fn(),
      pause: jest.fn(),
      stop: jest.fn(),
      seek: jest.fn(),
    },
  };
};

// Japanese aesthetic Lottie animation presets
export const JapaneseLottiePresets = {
  // 間 (Ma) - Spacious timing
  ma: {
    speed: 0.5, // Slower, more contemplative
    segments: [0, 60], // First half only for breathing room
    playbackOptions: {
      preserveAspectRatio: 'xMidYMid slice',
      renderer: 'svg',
    },
  },
  
  // 侘寂 (Wabi-sabi) - Imperfect beauty
  wabiSabi: {
    speed: 0.8, // Slightly irregular timing
    loop: true,
    direction: 1,
    playbackOptions: {
      preserveAspectRatio: 'xMidYMid meet',
      renderer: 'svg',
      // Add slight randomness to timing (simulated)
      randomness: 0.1,
    },
  },
  
  // 簡素 (Kanso) - Simplicity
  kanso: {
    speed: 1.2, // Direct, efficient
    loop: false,
    autoplay: true,
    playbackOptions: {
      preserveAspectRatio: 'xMidYMid meet',
      renderer: 'svg',
      className: 'kanso-animation',
    },
  },
  
  // Seasonal animations
  seasonal: {
    spring: {
      speed: 1.0,
      loop: true,
      direction: 1,
      colorFilters: ['brightness(110%)', 'saturate(120%)'],
    },
    summer: {
      speed: 0.7,
      loop: true,
      direction: 1,
      colorFilters: ['brightness(105%)', 'saturate(110%)'],
    },
    autumn: {
      speed: 0.9,
      loop: true,
      direction: 1,
      colorFilters: ['brightness(95%)', 'saturate(90%)', 'sepia(20%)'],
    },
    winter: {
      speed: 1.1,
      loop: true,
      direction: 1,
      colorFilters: ['brightness(90%)', 'saturate(80%)', 'contrast(110%)'],
    },
  },
};

// Mock Lottie animation data for Japanese aesthetics
export const mockJapaneseAnimations = {
  cherry_blossom: {
    v: '5.7.4',
    fr: 30,
    ip: 0,
    op: 90,
    w: 400,
    h: 400,
    nm: 'Cherry Blossom',
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'Sakura Petals',
        ks: {
          o: { a: 1, k: [{ t: 0, s: [0] }, { t: 30, s: [100] }, { t: 60, s: [100] }, { t: 90, s: [0] }] },
          p: { a: 1, k: [{ t: 0, s: [200, 400] }, { t: 90, s: [200, -50] }] },
          r: { a: 1, k: [{ t: 0, s: [0] }, { t: 90, s: [45] }] },
        },
        ip: 0,
        op: 90,
      },
    ],
  },
  
  zen_circle: {
    v: '5.7.4',
    fr: 60,
    ip: 0,
    op: 180,
    w: 300,
    h: 300,
    nm: 'Zen Circle (Ensō)',
    ddd: 0,
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'Circle Path',
        ks: {
          o: { a: 1, k: [{ t: 0, s: [0] }, { t: 20, s: [100] }, { t: 160, s: [100] }, { t: 180, s: [90] }] },
        },
        ip: 0,
        op: 180,
      },
    ],
  },
  
  bamboo_sway: {
    v: '5.7.4',
    fr: 24,
    ip: 0,
    op: 120,
    w: 200,
    h: 600,
    nm: 'Bamboo Gentle Sway',
    ddd: 0,
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'Bamboo Stalk',
        ks: {
          r: { a: 1, k: [{ t: 0, s: [0] }, { t: 60, s: [2] }, { t: 120, s: [0] }] },
        },
        ip: 0,
        op: 120,
      },
    ],
  },
};

// Testing utilities for Lottie animations
export const lottieTestUtils = {
  // Validate animation duration for Japanese aesthetics
  validateJapaneseAestheticDuration: (animationType: keyof typeof JapaneseLottiePresets) => {
    const preset = JapaneseLottiePresets[animationType];
    if (!preset) return false;
    
    const expectedSpeeds = {
      ma: { min: 0.3, max: 0.7 }, // Slower for contemplation
      wabiSabi: { min: 0.6, max: 1.0 }, // Natural variation
      kanso: { min: 1.0, max: 1.5 }, // Direct and efficient
    };
    
    const range = expectedSpeeds[animationType];
    if (range && preset.speed) {
      return preset.speed >= range.min && preset.speed <= range.max;
    }
    
    return true;
  },
  
  // Mock performance measurement
  measureLottiePerformance: (animationData: any) => {
    const complexity = animationData?.layers?.length || 1;
    const duration = (animationData?.op || 60) / (animationData?.fr || 30);
    
    // Mock performance calculation
    return {
      complexity,
      duration,
      estimatedFPS: Math.max(60 - complexity * 2, 30),
      memoryUsage: complexity * 0.5, // MB
    };
  },
  
  // Validate cultural authenticity
  validateCulturalAuthenticity: (animationName: string) => {
    const culturalAnimations = Object.keys(mockJapaneseAnimations);
    return culturalAnimations.includes(animationName);
  },
};

// Export default
export default Lottie;