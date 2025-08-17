import React, { forwardRef } from 'react';

// Mock motion components for testing
const createMockMotionComponent = (tag: string) => 
  forwardRef<HTMLElement, any>((props, ref) => {
    const { children, animate, initial, transition, whileHover, whileTap, ...rest } = props;
    
    // Store animation props in data attributes for testing
    const testProps = {
      'data-animate': animate ? JSON.stringify(animate) : undefined,
      'data-initial': initial ? JSON.stringify(initial) : undefined,
      'data-transition': transition ? JSON.stringify(transition) : undefined,
      'data-while-hover': whileHover ? JSON.stringify(whileHover) : undefined,
      'data-while-tap': whileTap ? JSON.stringify(whileTap) : undefined,
      'data-motion-component': tag,
      ref,
      ...rest,
    };
    
    // Create the element with the appropriate tag
    const Element = tag as any;
    return <Element {...testProps}>{children}</Element>;
  });

// Mock all common motion components
export const motion = {
  div: createMockMotionComponent('div'),
  span: createMockMotionComponent('span'),
  p: createMockMotionComponent('p'),
  h1: createMockMotionComponent('h1'),
  h2: createMockMotionComponent('h2'),
  h3: createMockMotionComponent('h3'),
  h4: createMockMotionComponent('h4'),
  h5: createMockMotionComponent('h5'),
  h6: createMockMotionComponent('h6'),
  section: createMockMotionComponent('section'),
  article: createMockMotionComponent('article'),
  aside: createMockMotionComponent('aside'),
  nav: createMockMotionComponent('nav'),
  header: createMockMotionComponent('header'),
  footer: createMockMotionComponent('footer'),
  main: createMockMotionComponent('main'),
  img: createMockMotionComponent('img'),
  button: createMockMotionComponent('button'),
  a: createMockMotionComponent('a'),
  ul: createMockMotionComponent('ul'),
  ol: createMockMotionComponent('ol'),
  li: createMockMotionComponent('li'),
  form: createMockMotionComponent('form'),
  input: createMockMotionComponent('input'),
  textarea: createMockMotionComponent('textarea'),
  select: createMockMotionComponent('select'),
  path: createMockMotionComponent('path'),
  svg: createMockMotionComponent('svg'),
  g: createMockMotionComponent('g'),
  circle: createMockMotionComponent('circle'),
  rect: createMockMotionComponent('rect'),
};

// Mock AnimatePresence
export const AnimatePresence = ({ children, ...props }: any) => {
  return <div data-animate-presence {...props}>{children}</div>;
};

// Mock hooks
export const useAnimation = () => ({
  start: jest.fn().mockResolvedValue(undefined),
  stop: jest.fn(),
  set: jest.fn(),
});

export const useMotionValue = (initial: any) => ({
  get: jest.fn(() => initial),
  set: jest.fn(),
  destroy: jest.fn(),
});

export const useTransform = (value: any, input: any, output: any) => ({
  get: jest.fn(() => output[0]),
  set: jest.fn(),
});

export const useSpring = (value: any, config?: any) => value;

export const useScroll = () => ({
  scrollX: useMotionValue(0),
  scrollY: useMotionValue(0),
  scrollXProgress: useMotionValue(0),
  scrollYProgress: useMotionValue(0),
});

export const useViewportScroll = useScroll;

export const useElementScroll = () => useScroll();

export const useInView = () => true;

export const useDragControls = () => ({
  start: jest.fn(),
});

export const useAnimationControls = useAnimation;

// Mock variants for Japanese aesthetics
export const japaneseAestheticVariants = {
  ma: {
    initial: { scale: 1, opacity: 1 },
    animate: { scale: 1.02, opacity: 1 },
    transition: { duration: 1.2, ease: 'easeOut' },
  },
  wabiSabi: {
    initial: { rotate: 0, scale: 1 },
    animate: { 
      rotate: [0, 0.3, -0.2, 0.1, 0], 
      scale: [1, 1.001, 0.999, 1.0005, 1] 
    },
    transition: { 
      duration: 3.2, 
      ease: 'easeInOut',
      repeat: Infinity,
      repeatType: 'reverse' as const
    },
  },
  kanso: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

// Mock layout animations
export const layoutId = 'mock-layout-id';

// Mock reorder components
export const Reorder = {
  Group: createMockMotionComponent('div'),
  Item: createMockMotionComponent('div'),
};

// Mock motion config
export const MotionConfig = ({ children, ...props }: any) => (
  <div data-motion-config {...props}>{children}</div>
);

// Mock easing functions for Japanese aesthetics
export const easeInOut = 'cubic-bezier(0.4, 0, 0.2, 1)';
export const easeOut = 'cubic-bezier(0, 0, 0.2, 1)';
export const easeIn = 'cubic-bezier(0.4, 0, 1, 1)';

// Ma (間) timing - based on golden ratio and natural rhythms
export const maEasing = 'cubic-bezier(0.618, 0, 0.382, 1)';

// Wabi-sabi timing - imperfect, natural
export const wabiSabiEasing = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';

// Kanso timing - simple, direct
export const kansoEasing = 'cubic-bezier(0.25, 0.1, 0.25, 1)';

export default motion;