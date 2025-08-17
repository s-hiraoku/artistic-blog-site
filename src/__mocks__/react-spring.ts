// Mock react-spring for testing physics-based animations
import { forwardRef } from 'react';

// Mock animated components
const createAnimatedComponent = (tag: string) =>
  forwardRef<HTMLElement, any>((props, ref) => {
    const { children, style, ...rest } = props;
    
    // Convert spring values to static values for testing
    const staticStyle = {};
    if (style) {
      Object.keys(style).forEach(key => {
        const value = style[key];
        if (value && typeof value === 'object' && 'to' in value) {
          staticStyle[key] = value.to;
        } else if (value && typeof value === 'object' && 'from' in value) {
          staticStyle[key] = value.from;
        } else {
          staticStyle[key] = value;
        }
      });
    }
    
    const testProps = {
      'data-spring-component': tag,
      'data-spring-config': JSON.stringify(props.config || {}),
      style: staticStyle,
      ref,
      ...rest,
    };
    
    const Element = tag as any;
    return <Element {...testProps}>{children}</Element>;
  });

export const animated = {
  div: createAnimatedComponent('div'),
  span: createAnimatedComponent('span'),
  p: createAnimatedComponent('p'),
  h1: createAnimatedComponent('h1'),
  h2: createAnimatedComponent('h2'),
  h3: createAnimatedComponent('h3'),
  h4: createAnimatedComponent('h4'),
  h5: createAnimatedComponent('h5'),
  h6: createAnimatedComponent('h6'),
  section: createAnimatedComponent('section'),
  article: createAnimatedComponent('article'),
  nav: createAnimatedComponent('nav'),
  header: createAnimatedComponent('header'),
  footer: createAnimatedComponent('footer'),
  main: createAnimatedComponent('main'),
  img: createAnimatedComponent('img'),
  button: createAnimatedComponent('button'),
  a: createAnimatedComponent('a'),
  ul: createAnimatedComponent('ul'),
  ol: createAnimatedComponent('ol'),
  li: createAnimatedComponent('li'),
  form: createAnimatedComponent('form'),
  input: createAnimatedComponent('input'),
  textarea: createAnimatedComponent('textarea'),
  select: createAnimatedComponent('select'),
};

// Mock spring hooks
export const useSpring = (config: any) => {
  const values = {};
  
  if (config.from) {
    Object.keys(config.from).forEach(key => {
      values[key] = config.to?.[key] || config.from[key];
    });
  }
  
  if (config.to) {
    Object.keys(config.to).forEach(key => {
      values[key] = config.to[key];
    });
  }
  
  return [values, jest.fn()];
};

export const useSprings = (count: number, configs: any[]) => {
  const springs = configs.map((config, index) => {
    const values = {};
    
    if (typeof config === 'function') {
      const resolvedConfig = config(index);
      if (resolvedConfig.to) {
        Object.keys(resolvedConfig.to).forEach(key => {
          values[key] = resolvedConfig.to[key];
        });
      }
    } else {
      if (config.to) {
        Object.keys(config.to).forEach(key => {
          values[key] = config.to[key];
        });
      }
    }
    
    return values;
  });
  
  return [springs, jest.fn()];
};

export const useTransition = (items: any, config: any) => {
  const transitions = items.map((item: any, index: number) => ({
    item,
    key: config.key ? config.key(item) : index,
    props: config.to || {},
  }));
  
  return transitions;
};

export const useChain = (refs: any[], timeSteps?: number[], timeFrame?: number) => {
  // Mock implementation - just call all refs in sequence
  refs.forEach(ref => {
    if (ref.current && ref.current.start) {
      ref.current.start();
    }
  });
};

export const useSpringRef = () => ({
  current: {
    start: jest.fn(),
    stop: jest.fn(),
    set: jest.fn(),
  },
});

export const useTrail = (count: number, config: any) => {
  const trails = Array.from({ length: count }, (_, index) => {
    const values = {};
    
    if (config.from) {
      Object.keys(config.from).forEach(key => {
        values[key] = config.to?.[key] || config.from[key];
      });
    }
    
    return values;
  });
  
  return [trails, jest.fn()];
};

// Spring configurations for Japanese aesthetics
export const config = {
  default: { tension: 170, friction: 26 },
  gentle: { tension: 120, friction: 14 },
  wobbly: { tension: 180, friction: 12 },
  stiff: { tension: 210, friction: 20 },
  slow: { tension: 280, friction: 60 },
  molasses: { tension: 280, friction: 120 },
  
  // Japanese aesthetic configurations
  ma: { 
    tension: 100, 
    friction: 20,
    precision: 0.01,
    clamp: true
  }, // Slow, deliberate timing for Ma (間)
  
  wabiSabi: { 
    tension: 150, 
    friction: 25,
    precision: 0.001,
    velocity: 0.1
  }, // Natural, imperfect motion for Wabi-sabi (侘寂)
  
  kanso: { 
    tension: 200, 
    friction: 30,
    precision: 0.1,
    restVelocityThreshold: 0.01
  }, // Clean, minimal motion for Kanso (簡素)
  
  // Seasonal spring configurations
  spring: { tension: 160, friction: 20 }, // Fresh, bouncy
  summer: { tension: 120, friction: 18 }, // Flowing, relaxed
  autumn: { tension: 140, friction: 25 }, // Gradual, settling
  winter: { tension: 180, friction: 35 }, // Crisp, sharp
};

// Mock easings
export const easings = {
  linear: (t: number) => t,
  easeInQuad: (t: number) => t * t,
  easeOutQuad: (t: number) => t * (2 - t),
  easeInOutQuad: (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  easeInCubic: (t: number) => t * t * t,
  easeOutCubic: (t: number) => (--t) * t * t + 1,
  easeInOutCubic: (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
  
  // Japanese aesthetic easings
  ma: (t: number) => 1 - Math.pow(1 - t, 1.618), // Golden ratio easing
  wabiSabi: (t: number) => t * t * (3 - 2 * t) + Math.sin(t * Math.PI) * 0.01, // Slight imperfection
  kanso: (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, // Clean quadratic
};

// Mock interpolation
export const interpolate = (range: any, output: any, extrapolate?: string) => {
  return {
    to: (value: any) => {
      if (Array.isArray(range) && Array.isArray(output)) {
        // Simple linear interpolation for testing
        if (value <= range[0]) return output[0];
        if (value >= range[range.length - 1]) return output[output.length - 1];
        
        for (let i = 0; i < range.length - 1; i++) {
          if (value >= range[i] && value <= range[i + 1]) {
            const t = (value - range[i]) / (range[i + 1] - range[i]);
            return output[i] + t * (output[i + 1] - output[i]);
          }
        }
      }
      return output[0] || value;
    }
  };
};

// Mock value interpolation
export const to = (values: any[], fn: Function) => {
  // For testing, just return the function result with static values
  return fn(...values.map(v => v || 0));
};

// Mock Controller class
export class Controller {
  item: any;
  key: any;
  
  constructor(item?: any, key?: any) {
    this.item = item;
    this.key = key;
  }
  
  start = jest.fn().mockResolvedValue(undefined);
  stop = jest.fn();
  update = jest.fn();
  set = jest.fn();
}

// Mock SpringValue class
export class SpringValue {
  value: any;
  
  constructor(initialValue: any) {
    this.value = initialValue;
  }
  
  get = () => this.value;
  set = (value: any) => { this.value = value; };
  start = jest.fn().mockResolvedValue(undefined);
  stop = jest.fn();
}

// Performance testing utilities for spring animations
export const springTestUtils = {
  // Measure spring animation duration
  measureSpringDuration: (config: any) => {
    const { tension = 170, friction = 26 } = config;
    // Approximation of spring duration based on physics
    const naturalFreq = Math.sqrt(tension);
    const dampingRatio = friction / (2 * Math.sqrt(tension));
    
    if (dampingRatio < 1) {
      // Underdamped
      return (2 * Math.PI) / (naturalFreq * Math.sqrt(1 - dampingRatio * dampingRatio));
    } else {
      // Overdamped or critically damped
      return 4 / naturalFreq;
    }
  },
  
  // Validate Japanese aesthetic timing
  validateJapaneseAestheticTiming: (configName: keyof typeof config) => {
    const springConfig = config[configName];
    const duration = springTestUtils.measureSpringDuration(springConfig);
    
    const expectedDurations = {
      ma: { min: 0.8, max: 2.0 }, // Slower, contemplative
      wabiSabi: { min: 0.6, max: 1.5 }, // Natural variation
      kanso: { min: 0.3, max: 0.8 }, // Clean, efficient
    };
    
    const expected = expectedDurations[configName];
    if (expected) {
      return duration >= expected.min && duration <= expected.max;
    }
    
    return true;
  }
};

export default {
  animated,
  useSpring,
  useSprings,
  useTransition,
  useChain,
  useSpringRef,
  useTrail,
  config,
  easings,
  interpolate,
  to,
  Controller,
  SpringValue,
  springTestUtils,
};