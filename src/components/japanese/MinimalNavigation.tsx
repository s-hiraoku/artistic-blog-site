import React, { ReactNode, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

// Kanso Navigation Types
export type NavigationMode = 'contextual' | 'progressive' | 'minimal' | 'focused';
export type RevealTrigger = 'hover' | 'click' | 'auto' | 'scroll';
export type TaskRelevance = 'high' | 'medium' | 'low' | 'none';
export type ChoiceProminence = 'high' | 'medium' | 'low' | 'minimal';
export type Viewport = 'mobile' | 'tablet' | 'desktop';

export interface NavigationItem {
  label: string;
  href?: string;
  context?: 'always' | 'content' | 'secondary';
  priority?: 'high' | 'medium' | 'low';
  gesture?: 'swipe-right' | 'swipe-left' | 'long-press';
  relevant?: TaskRelevance;
  task?: string;
  essential?: boolean;
  level?: number;
  children?: NavigationItem[];
  ariaLabel?: string;
}

export interface MinimalNavigationProps {
  items: NavigationItem[];
  className?: string;
  
  // Focused Interaction Patterns
  mode?: NavigationMode;
  revealTrigger?: RevealTrigger;
  progressiveDisclosure?: boolean;
  disclosurePattern?: 'on-demand' | 'automatic' | 'manual';
  focusLayers?: number;
  gestureNavigation?: boolean;
  mobileOptimized?: boolean;
  
  // Journey Optimization
  journeyOptimization?: 'single-task' | 'multi-task' | 'exploratory';
  currentTask?: string;
  focalTransitions?: 'guided' | 'free' | 'structured';
  transitionTiming?: 'natural' | 'immediate' | 'delayed';
  attentionFlow?: 'sequential' | 'hierarchical' | 'free';
  
  // Kanso Minimalist Principles
  reduction?: 'minimal' | 'moderate' | 'aggressive';
  maxItems?: number;
  visualStyle?: 'minimal' | 'natural' | 'functional';
  pureFunction?: boolean;
  ornamentation?: boolean;
  
  // Decision Fatigue Reduction
  decisionFatigueReduction?: boolean;
  choiceMinimization?: 'optimal' | 'strict' | 'relaxed';
  optionFiltering?: 'intelligent' | 'manual' | 'automatic';
  
  // Ma (間) Integration
  maIntegration?: boolean;
  spacing?: 'ma-optimal' | 'ma-generous' | 'ma-compact';
  breathingRoom?: boolean;
  maSpacing?: 'compact' | 'comfortable' | 'generous';
  responsiveMa?: boolean;
  
  // Wabi-sabi Integration
  wabiSabiIntegration?: boolean;
  imperfectionLevel?: number;
  naturalFlow?: boolean;
  aestheticBalance?: 'kanso' | 'wabi-sabi' | 'kanso-wabi-sabi';
  
  // Accessibility and Performance
  keyboardOptimized?: boolean;
  focusIndicators?: 'standard' | 'enhanced' | 'minimal';
  semanticStructure?: boolean;
  reducedMotionFallbacks?: boolean;
  animationFallback?: 'immediate' | 'fade' | 'slide';
  performanceOptimized?: boolean;
  maxDOMElements?: number;
  lazyLoading?: boolean;
  complexStructure?: boolean;
  memoized?: boolean;
  
  // Responsive Design
  responsive?: boolean;
  mobileSimplification?: 'none' | 'moderate' | 'aggressive';
  desktopEnhancement?: 'none' | 'subtle' | 'expanded';
}

export const MinimalNavigation: React.FC<MinimalNavigationProps> = ({
  items,
  className,
  mode = 'contextual',
  revealTrigger = 'hover',
  progressiveDisclosure = false,
  disclosurePattern = 'on-demand',
  focusLayers = 3,
  gestureNavigation = false,
  mobileOptimized = false,
  journeyOptimization = 'single-task',
  currentTask = '',
  focalTransitions = 'guided',
  transitionTiming = 'natural',
  attentionFlow = 'sequential',
  reduction = 'moderate',
  maxItems = 5,
  visualStyle = 'minimal',
  pureFunction = false,
  ornamentation = false,
  decisionFatigueReduction = false,
  choiceMinimization = 'optimal',
  optionFiltering = 'intelligent',
  maIntegration = false,
  spacing = 'ma-optimal',
  breathingRoom = false,
  maSpacing = 'comfortable',
  responsiveMa = false,
  wabiSabiIntegration = false,
  imperfectionLevel = 0.15,
  naturalFlow = false,
  aestheticBalance = 'kanso',
  keyboardOptimized = false,
  focusIndicators = 'standard',
  semanticStructure = false,
  reducedMotionFallbacks = false,
  animationFallback = 'immediate',
  performanceOptimized = false,
  maxDOMElements = 10,
  lazyLoading = false,
  complexStructure = false,
  memoized = false,
  responsive = false,
  mobileSimplification = 'moderate',
  desktopEnhancement = 'subtle',
}) => {
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [revealState, setRevealState] = useState<Record<string, boolean>>({});
  const [disclosedItems, setDisclosedItems] = useState<Set<string>>(new Set());

  // Responsive viewport detection
  useEffect(() => {
    if (!responsive) return;

    const updateViewport = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setViewport('mobile');
      } else if (width < 1024) {
        setViewport('tablet');
      } else {
        setViewport('desktop');
      }
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, [responsive]);

  // Filter items based on reduction level and max items
  const filterItems = (items: NavigationItem[]): NavigationItem[] => {
    let filteredItems = [...items];

    // Filter out non-essential items based on reduction level
    if (reduction === 'aggressive') {
      filteredItems = filteredItems.filter(item => item.essential !== false);
    }

    // Limit number of items
    if (maxItems && filteredItems.length > maxItems) {
      filteredItems = filteredItems.slice(0, maxItems);
    }

    return filteredItems;
  };

  // Apply task-based relevance filtering
  const applyTaskFiltering = (items: NavigationItem[]): NavigationItem[] => {
    if (journeyOptimization !== 'single-task' || !currentTask) {
      return items;
    }

    return items.map(item => ({
      ...item,
      relevant: item.task === currentTask ? 'high' : 
                item.relevant === 'high' ? 'medium' : 
                item.relevant || 'low'
    }));
  };

  // Apply choice minimization for decision fatigue reduction
  const applyChoiceMinimization = (items: NavigationItem[]): NavigationItem[] => {
    if (!decisionFatigueReduction) return items;

    return items.map(item => {
      let prominence: ChoiceProminence = 'medium';
      
      if (item.priority === 'high') prominence = 'high';
      else if (item.priority === 'medium') prominence = 'medium';
      else if (item.priority === 'low') prominence = 'low';
      else prominence = 'minimal';

      return { ...item, prominence };
    });
  };

  // Handle progressive disclosure
  const handleDisclosure = (itemLabel: string) => {
    if (!progressiveDisclosure) return;

    setDisclosedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemLabel)) {
        newSet.delete(itemLabel);
      } else {
        newSet.add(itemLabel);
      }
      return newSet;
    });
  };

  // Handle reveal state for hover/interaction
  const handleReveal = (itemLabel: string, revealed: boolean) => {
    setRevealState(prev => ({
      ...prev,
      [itemLabel]: revealed
    }));
  };

  // Process navigation items
  const processedItems = applyChoiceMinimization(
    applyTaskFiltering(
      filterItems(items)
    )
  );

  // Render navigation item
  const renderItem = (item: NavigationItem, index: number) => {
    const itemKey = `${item.label}-${index}`;
    const isRevealed = revealState[itemKey] !== false;
    const isDisclosed = disclosedItems.has(item.label);
    
    // Determine visibility based on context and mode
    let visibility = 'visible';
    if (mode === 'contextual') {
      if (item.context === 'secondary') visibility = 'hidden';
      if (item.context === 'content') visibility = 'context-hidden';
    }
    
    // Determine relevance styling
    let relevanceStyle: React.CSSProperties = {};
    if (journeyOptimization === 'single-task') {
      switch (item.relevant) {
        case 'high':
          relevanceStyle = { opacity: 1 };
          break;
        case 'medium':
          relevanceStyle = { opacity: 0.7 };
          break;
        case 'low':
          relevanceStyle = { opacity: 0.4 };
          break;
        case 'none':
          relevanceStyle = { display: 'none' };
          break;
      }
    }

    // Choice prominence styling
    const prominence = (item as any).prominence as ChoiceProminence;
    let prominenceStyle: React.CSSProperties = {};
    if (decisionFatigueReduction) {
      switch (prominence) {
        case 'high':
          prominenceStyle = { fontWeight: 'bold', opacity: 1 };
          break;
        case 'medium':
          prominenceStyle = { fontWeight: 'normal', opacity: 0.8 };
          break;
        case 'low':
          prominenceStyle = { fontWeight: 'normal', opacity: 0.6 };
          break;
        case 'minimal':
          prominenceStyle = { display: 'none' };
          break;
      }
    }

    const itemStyle = {
      ...relevanceStyle,
      ...prominenceStyle,
      textDecoration: 'none',
      padding: maIntegration ? 
        (viewport === 'mobile' ? '0.5rem' : '1rem') : 
        '0.5rem',
    };

    const itemProps = {
      'data-context-visible': item.context === 'always' ? 'true' : 'false',
      'data-revealed': isRevealed.toString(),
      'data-disclosed': progressiveDisclosure ? isDisclosed.toString() : 'true',
      'data-relevance': item.relevant || 'medium',
      'data-choice-prominence': prominence || 'medium',
      'aria-hidden': visibility === 'hidden' ? 'true' : undefined,
      'data-natural-variation': wabiSabiIntegration ? 'true' : undefined,
      tabIndex: keyboardOptimized ? 0 : undefined,
      style: itemStyle,
    };

    if (item.href) {
      return (
        <li key={itemKey} className="pathway-step" {...itemProps}>
          <a 
            href={item.href}
            aria-label={item.ariaLabel}
            onMouseEnter={() => revealTrigger === 'hover' && handleReveal(itemKey, true)}
            onMouseLeave={() => revealTrigger === 'hover' && handleReveal(itemKey, false)}
            onClick={() => {
              if (revealTrigger === 'click') handleReveal(itemKey, !isRevealed);
              if (progressiveDisclosure) handleDisclosure(item.label);
            }}
          >
            {item.label}
          </a>
          {item.children && isDisclosed && (
            <ul>
              {item.children.map((child, childIndex) => renderItem(child, childIndex))}
            </ul>
          )}
        </li>
      );
    }

    return (
      <li key={itemKey} className="pathway-step" {...itemProps}>
        <button
          aria-label={item.ariaLabel}
          onMouseEnter={() => revealTrigger === 'hover' && handleReveal(itemKey, true)}
          onMouseLeave={() => revealTrigger === 'hover' && handleReveal(itemKey, false)}
          onClick={() => {
            if (revealTrigger === 'click') handleReveal(itemKey, !isRevealed);
            if (progressiveDisclosure) handleDisclosure(item.label);
          }}
        >
          {item.label}
        </button>
        {item.children && isDisclosed && (
          <ul>
            {item.children.map((child, childIndex) => renderItem(child, childIndex))}
          </ul>
        )}
      </li>
    );
  };

  // Build className
  const buildClassName = () => {
    const classes = ['minimal-navigation'];
    
    if (visualStyle) classes.push(`kanso-${visualStyle}`);
    if (aestheticBalance) classes.push(`${aestheticBalance.replace('-', '_')}-balance`);
    if (maIntegration) classes.push(`ma-spacing-${maSpacing}`);
    if (wabiSabiIntegration) classes.push('wabi-sabi-navigation');
    if (responsive) classes.push(`kanso-${viewport}`);
    if (viewport === 'desktop' && desktopEnhancement !== 'none') {
      classes.push('kanso-desktop-minimal');
    }
    
    return classes.join(' ');
  };

  // Build navigation style
  const buildStyle = (): React.CSSProperties => {
    const style: React.CSSProperties = {};
    
    if (visualStyle === 'minimal') {
      style.background = 'transparent';
      style.border = 'none';
      style.boxShadow = 'none';
    }
    
    if (maIntegration) {
      const spacing = viewport === 'mobile' ? '1rem' : '1.618rem';
      style.padding = spacing;
      style.margin = spacing;
    }
    
    if (reducedMotionFallbacks) {
      style.transition = animationFallback === 'immediate' ? 'none' : '0.3s ease';
    }
    
    return style;
  };

  return (
    <nav
      role="navigation"
      className={cn(buildClassName(), className)}
      style={buildStyle()}
      data-mode={mode}
      data-reveal-trigger={revealTrigger}
      data-progressive-disclosure={progressiveDisclosure.toString()}
      data-disclosure-pattern={disclosurePattern}
      data-focus-layers={focusLayers.toString()}
      data-gesture-enabled={gestureNavigation.toString()}
      data-mobile-optimized={mobileOptimized.toString()}
      data-journey-optimization={journeyOptimization}
      data-current-task={currentTask}
      data-focal-transitions={focalTransitions}
      data-transition-timing={transitionTiming}
      data-attention-flow={attentionFlow}
      data-reduction={reduction}
      data-visual-style={visualStyle}
      data-pure-function={pureFunction.toString()}
      data-ornamentation={ornamentation.toString()}
      data-decision-fatigue-reduction={decisionFatigueReduction.toString()}
      data-choice-minimization={choiceMinimization}
      data-option-filtering={optionFiltering}
      data-ma-integration={maIntegration.toString()}
      data-spacing={spacing}
      data-breathing-room={breathingRoom.toString()}
      data-ma-spacing={maSpacing}
      data-responsive-ma={responsiveMa.toString()}
      data-wabi-sabi-integration={wabiSabiIntegration.toString()}
      data-imperfection-level={imperfectionLevel.toString()}
      data-natural-flow={naturalFlow.toString()}
      data-aesthetic-balance={aestheticBalance}
      data-keyboard-optimized={keyboardOptimized.toString()}
      data-focus-enhanced={focusIndicators === 'enhanced' ? 'true' : 'false'}
      data-semantic-structure={semanticStructure.toString()}
      data-reduced-motion-fallbacks={reducedMotionFallbacks.toString()}
      data-animation-fallback={animationFallback}
      data-performance-optimized={performanceOptimized.toString()}
      data-minimal-dom={performanceOptimized.toString()}
      data-efficient-rendering={performanceOptimized ? 'maximized' : 'standard'}
      data-lazy-loading={lazyLoading.toString()}
      data-memoized={memoized.toString()}
      data-responsive={responsive.toString()}
      data-mobile-simplified={responsive && viewport === 'mobile' ? 'true' : 'false'}
      data-desktop-enhanced={responsive && viewport === 'desktop' ? 'true' : 'false'}
      data-viewport={viewport}
      data-current-device={viewport}
      data-device-adaptation={responsive ? 'optimal' : 'standard'}
      data-mobile-hidden={responsive && viewport === 'mobile' && mobileSimplification === 'aggressive' ? 'true' : 'false'}
    >
      {gestureNavigation && (
        <div data-testid="gesture-hints" data-visibility="minimal" aria-hidden="true">
          {/* Gesture hints for mobile */}
        </div>
      )}
      
      <ul className="clear-pathway">
        {processedItems.map((item, index) => renderItem(item, index))}
      </ul>
    </nav>
  );
};

export default MinimalNavigation;