// Types for Japanese aesthetic testing framework

export interface JapaneseAestheticTestConfig {
  ma: {
    enabled: boolean;
    spacing: 'minimal' | 'comfortable' | 'generous' | 'expansive';
  };
  wabiSabi: {
    enabled: boolean;
    timing: 'natural' | 'imperfect' | 'organic';
  };
  kanso: {
    enabled: boolean;
    minimalism: 'essential' | 'refined' | 'pure';
  };
  season?: 'spring' | 'summer' | 'autumn' | 'winter';
  colorPalette?: 'traditional' | 'modern' | 'seasonal';
}

export interface PerformanceMetrics {
  fps: number;
  renderTime: number;
  animationFrameTime: number;
  interactionLatency: number;
  memoryUsage?: number;
}

export interface AnimationTestConfig {
  library: 'framer-motion' | 'react-spring' | 'gsap' | 'lottie' | 'anime-js';
  duration: number;
  easing: string;
  properties: string[];
  performance: {
    targetFPS: number;
    maxRenderTime: number;
  };
}

export interface ThreeJsTestConfig {
  renderer: 'webgl' | 'webgl2' | 'canvas';
  scene: {
    objects: number;
    lights: number;
    cameras: number;
  };
  performance: {
    targetFPS: number;
    maxDrawCalls: number;
  };
}

export interface AccessibilityTestConfig {
  wcagLevel: 'A' | 'AA' | 'AAA';
  colorContrast: boolean;
  keyboardNavigation: boolean;
  screenReader: boolean;
  focusManagement: boolean;
  ariaLabels: boolean;
}

export interface CulturalTestConfig {
  language: 'ja' | 'en';
  writingMode: 'vertical' | 'horizontal';
  textDirection: 'ltr' | 'rtl';
  dateFormat: 'japanese' | 'western';
  numberFormat: 'japanese' | 'western';
}

export interface TestDataFactory {
  artwork: (overrides?: Partial<ArtworkTestData>) => ArtworkTestData;
  exhibition: (overrides?: Partial<ExhibitionTestData>) => ExhibitionTestData;
  artist: (overrides?: Partial<ArtistTestData>) => ArtistTestData;
  gallery: (overrides?: Partial<GalleryTestData>) => GalleryTestData;
}

export interface ArtworkTestData {
  id: string;
  title: string;
  titleEn?: string;
  artist: string;
  artistEn?: string;
  year: number;
  technique: string;
  medium: string;
  dimensions: string;
  description: string;
  descriptionEn?: string;
  imageUrl: string;
  thumbnailUrl: string;
  colorPalette: string[];
  tags: string[];
  category: string;
  price?: number;
  availability: 'available' | 'sold' | 'exhibition';
  cultural: {
    period: string;
    style: string;
    significance: string;
  };
}

export interface ExhibitionTestData {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  curator: string;
  venue: string;
  startDate: Date;
  endDate: Date;
  artworks: ArtworkTestData[];
  theme: string;
  environment: 'traditional' | 'modern' | 'zen' | 'contemporary';
  lighting: 'natural' | 'artificial' | 'mixed';
  layout: 'linear' | 'circular' | 'grid' | 'organic';
}

export interface ArtistTestData {
  id: string;
  name: string;
  nameEn?: string;
  biography: string;
  biographyEn?: string;
  birthYear: number;
  deathYear?: number;
  nationality: string;
  style: string[];
  medium: string[];
  movement: string;
  significance: string;
  artworks: string[]; // artwork IDs
}

export interface GalleryTestData {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  type: 'virtual' | 'physical' | 'hybrid';
  rooms: GalleryRoomTestData[];
  environment: ThreeJsTestConfig;
  navigation: {
    type: 'free' | 'guided' | 'linear';
    controls: 'mouse' | 'keyboard' | 'touch' | 'vr';
  };
}

export interface GalleryRoomTestData {
  id: string;
  name: string;
  nameEn?: string;
  theme: string;
  artworks: ArtworkTestData[];
  environment: {
    lighting: string;
    wallColor: string;
    floorType: string;
    ambience: string;
  };
  layout: {
    width: number;
    height: number;
    depth: number;
    wallPositions: Array<{
      x: number;
      y: number;
      z: number;
      rotation: number;
    }>;
  };
}

export interface MockApiResponse<T> {
  data: T;
  status: number;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface TestScenario {
  name: string;
  description: string;
  setup: () => void | Promise<void>;
  teardown: () => void | Promise<void>;
  assertions: Array<{
    name: string;
    test: () => void | Promise<void>;
  }>;
}

export interface VisualRegressionTestConfig {
  threshold: number;
  animations: 'disabled' | 'enabled';
  waitFor?: string | number;
  mask?: string[];
  fullPage?: boolean;
  clip?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface E2ETestConfig {
  baseURL: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  device?: string;
  locale?: string;
  timezone?: string;
  viewport?: {
    width: number;
    height: number;
  };
  network?: {
    offline: boolean;
    latency: number;
    downloadThroughput: number;
    uploadThroughput: number;
  };
}

export interface LoadTestConfig {
  users: number;
  duration: number;
  rampUp: number;
  scenarios: Array<{
    name: string;
    weight: number;
    actions: Array<{
      type: 'navigate' | 'click' | 'type' | 'wait' | 'scroll';
      target?: string;
      value?: string;
      duration?: number;
    }>;
  }>;
}