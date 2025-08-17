// Core Animation Orchestrator
export { AnimationOrchestrator } from './AnimationOrchestrator';
export type { 
  AnimationOrchestratorProps,
  PerformanceMetrics 
} from './AnimationOrchestrator';

// Animation Library Providers
export { GSAPProvider } from './GSAPProvider';
export type { GSAPProviderProps } from './GSAPProvider';

export { ReactSpringProvider } from './ReactSpringProvider';
export type { ReactSpringProviderProps } from './ReactSpringProvider';

export { LottieProvider } from './LottieProvider';
export type { LottieProviderProps } from './LottieProvider';

export { AnimeJSProvider } from './AnimeJSProvider';
export type { AnimeJSProviderProps } from './AnimeJSProvider';

// Note: FramerMotionProvider temporarily disabled due to SWC parsing issues
// export { FramerMotionProvider } from './FramerMotionProvider';
// export type { FramerMotionProviderProps } from './FramerMotionProvider';

// Animation types and utilities
export * from './types';
export * from './utils';