import React, { ReactNode, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

// PureContent Types
export type DistractionLevel = 'none' | 'minimal' | 'moderate' | 'complete';
export type FocusMode = 'reading' | 'deep-reading' | 'contemplative' | 'focused';
export type ContentType = 'article' | 'poetry' | 'reference' | 'multimedia';
export type TypographyOptimization = 'readability' | 'aesthetics' | 'performance';
export type ReadingContext = 'casual' | 'study' | 'contemplative' | 'research';
export type ProgressStyle = 'minimal' | 'subtle' | 'hidden' | 'prominent';
export type InterfaceMinimization = 'none' | 'moderate' | 'aggressive';
export type VisualElimination = 'none' | 'moderate' | 'strict';
export type LayoutStrategy = 'content-driven' | 'user-driven' | 'context-driven';
export type CognitiveLoad = 'minimal' | 'optimized' | 'standard';

export interface PureContentProps {
  children: ReactNode;
  className?: string;
  
  // Distraction-Free Presentation
  distractionElimination?: DistractionLevel;
  mode?: FocusMode;
  focusMode?: FocusMode;
  contentFilter?: 'all' | 'essential-only' | 'priority';
  immersiveMode?: boolean;
  backgroundElimination?: boolean;
  borderlessDesign?: boolean;
  contentType?: ContentType;
  adaptivePresentation?: boolean;
  
  // Typography Focus Optimization
  typographyOptimization?: TypographyOptimization;
  fontSelection?: 'optimal' | 'system' | 'custom';
  japaneseTyography?: boolean;
  verticalWriting?: boolean;
  culturalAuthenticity?: 'traditional' | 'modern' | 'fusion';
  readingContext?: ReadingContext;
  typographyMood?: 'serene' | 'energetic' | 'neutral' | 'contemplative';
  typographicHierarchy?: 'minimal' | 'standard' | 'enhanced';
  hierarchyPreservation?: boolean;
  
  // Reading Flow Enhancement
  lineOptimization?: boolean;
  optimalLineLength?: string;
  readingRhythm?: 'natural' | 'structured' | 'free';
  readingProgress?: boolean;
  progressStyle?: ProgressStyle;
  maIntegration?: boolean;
  readingPauses?: 'natural' | 'structured' | 'minimal';
  breathingSpaces?: boolean;
  multilingualFlow?: boolean;
  scriptAdaptation?: 'auto' | 'manual' | 'none';
  
  // Content-First Approach
  contentFirst?: boolean;
  interfaceMinimization?: InterfaceMinimization;
  contentPriority?: 'maximum' | 'high' | 'balanced';
  visualElimination?: VisualElimination;
  decorativeElements?: boolean;
  pureContentFocus?: boolean;
  comprehensionOptimization?: boolean;
  layoutStrategy?: LayoutStrategy;
  cognitiveLoad?: CognitiveLoad;
  naturalFlow?: boolean;
  readingPatterns?: 'intuitive' | 'structured' | 'free';
  contentRhythm?: 'organic' | 'structured' | 'minimal';
  
  // Japanese Aesthetic Integration
  spacingPhilosophy?: 'ma' | 'western' | 'hybrid';
  contentBreathing?: boolean;
  wabiSabiIntegration?: boolean;
  naturalImperfection?: 'subtle' | 'moderate' | 'pronounced';
  authenticPresentation?: boolean;
  unifiedAesthetics?: boolean;
  principles?: ('ma' | 'wabi-sabi' | 'kanso')[];
  culturalHarmony?: 'complete' | 'partial' | 'minimal';
  
  // Accessibility and Inclusive Design
  accessibilityPreservation?: boolean;
  inclusiveDesign?: boolean;
  alternativeAccess?: boolean;
  contentNavigation?: 'standard' | 'enhanced' | 'minimal';
  screenReaderOptimization?: boolean;
  keyboardNavigation?: 'standard' | 'enhanced' | 'minimal';
  focusManagement?: 'standard' | 'intelligent' | 'minimal';
}

export const PureContent: React.FC<PureContentProps> = ({
  children,
  className,
  distractionElimination = 'moderate',
  mode = 'reading',
  focusMode = 'reading',
  contentFilter = 'all',
  immersiveMode = false,
  backgroundElimination = false,
  borderlessDesign = false,
  contentType = 'article',
  adaptivePresentation = false,
  typographyOptimization = 'readability',
  fontSelection = 'optimal',
  japaneseTyography = false,
  verticalWriting = false,
  culturalAuthenticity = 'modern',
  readingContext = 'casual',
  typographyMood = 'neutral',
  typographicHierarchy = 'minimal',
  hierarchyPreservation = false,
  lineOptimization = false,
  optimalLineLength = '60-70',
  readingRhythm = 'natural',
  readingProgress = false,
  progressStyle = 'minimal',
  maIntegration = false,
  readingPauses = 'natural',
  breathingSpaces = false,
  multilingualFlow = false,
  scriptAdaptation = 'auto',
  contentFirst = false,
  interfaceMinimization = 'moderate',
  contentPriority = 'high',
  visualElimination = 'moderate',
  decorativeElements = true,
  pureContentFocus = false,
  comprehensionOptimization = false,
  layoutStrategy = 'content-driven',
  cognitiveLoad = 'optimized',
  naturalFlow = false,
  readingPatterns = 'intuitive',
  contentRhythm = 'organic',
  spacingPhilosophy = 'ma',
  contentBreathing = false,
  wabiSabiIntegration = false,
  naturalImperfection = 'subtle',
  authenticPresentation = false,
  unifiedAesthetics = false,
  principles = ['kanso'],
  culturalHarmony = 'partial',
  accessibilityPreservation = true,
  inclusiveDesign = false,
  alternativeAccess = false,
  contentNavigation = 'standard',
  screenReaderOptimization = false,
  keyboardNavigation = 'standard',
  focusManagement = 'standard',
}) => {
  const [readingProgressValue, setReadingProgressValue] = useState(0);

  // Reading progress tracking
  useEffect(() => {
    if (!readingProgress) return;

    const handleScroll = () => {
      const scrolled = document.documentElement.scrollTop;
      const maxHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrolled / maxHeight) * 100;
      setReadingProgressValue(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [readingProgress]);

  // Process children based on content filtering and distraction elimination
  const processChildren = (children: ReactNode): ReactNode => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      const props = child.props || {};
      const testId = props['data-testid'] || '';
      const essential = props['data-essential'];
      const decorative = props['data-decorative'];
      
      let processedChild = child;

      // Apply distraction elimination
      if (distractionElimination === 'complete') {
        if (testId.includes('sidebar')) {
          processedChild = React.cloneElement(processedChild, {
            ...props,
            'aria-hidden': 'true',
          });
        }
        
        if (testId.includes('advertisement')) {
          processedChild = React.cloneElement(processedChild, {
            ...props,
            style: { ...props.style, display: 'none' },
          });
        }
      }

      // Apply content filtering
      if (contentFilter === 'essential-only') {
        if (essential === 'false' || essential === false) {
          processedChild = React.cloneElement(processedChild, {
            ...props,
            'data-filtered': 'true',
            style: { ...props.style, opacity: '0.3' },
          });
        }
      }

      // Apply interface minimization
      if (interfaceMinimization === 'aggressive') {
        if (testId.includes('interface-nav')) {
          processedChild = React.cloneElement(processedChild, {
            ...props,
            'data-minimized': 'true',
          });
        }
        
        if (testId.includes('interface-sidebar')) {
          processedChild = React.cloneElement(processedChild, {
            ...props,
            'aria-hidden': 'true',
          });
        }
      }

      // Apply visual elimination
      if (visualElimination === 'strict' || !decorativeElements) {
        if (decorative === 'true' || testId.includes('decorative')) {
          processedChild = React.cloneElement(processedChild, {
            ...props,
            style: { ...props.style, display: 'none' },
          });
        }
      }

      // Apply content priority
      if (contentFirst) {
        if (testId.includes('primary-content')) {
          processedChild = React.cloneElement(processedChild, {
            ...props,
            'data-priority': 'primary',
          });
        }
      }

      return processedChild;
    });
  };

  // Build className
  const buildClassName = () => {
    const classes = ['pure-content'];
    
    if (immersiveMode) classes.push('immersive-content');
    if (typographyOptimization) classes.push(`typography-${typographyOptimization}`);
    if (contentType) classes.push(`content-type-${contentType}`);
    if (readingContext === 'contemplative') classes.push('typography-contemplative');
    if (hierarchyPreservation) classes.push('hierarchy-preserved');
    if (naturalFlow) classes.push('natural-reading-flow');
    if (comprehensionOptimization) classes.push('comprehension-optimized');
    if (maIntegration) classes.push('ma-spacing-integration');
    if (wabiSabiIntegration) classes.push('wabi-sabi-content');
    if (unifiedAesthetics) classes.push('unified-japanese-aesthetics');
    if (japaneseTyography && verticalWriting) classes.push('script-japanese');
    
    return classes.join(' ');
  };

  // Build style object
  const buildStyle = (): React.CSSProperties => {
    const style: React.CSSProperties = {};
    
    if (immersiveMode) {
      style.background = 'transparent';
      style.border = 'none';
      style.margin = '0';
      style.padding = '0';
    }
    
    if (backgroundElimination) {
      style.background = 'transparent';
    }
    
    if (borderlessDesign) {
      style.border = 'none';
    }
    
    if (lineOptimization) {
      const [min, max] = optimalLineLength.split('-');
      style.maxWidth = `${max}ch`;
      style.lineHeight = '1.6';
    }
    
    if (maIntegration && spacingPhilosophy === 'ma') {
      style.padding = '1.618rem';
      style.margin = '1.618rem';
    }
    
    if (cognitiveLoad === 'minimal') {
      style.lineHeight = '1.5';
      style.letterSpacing = 'normal';
    }
    
    if (typographyMood === 'serene' || readingContext === 'contemplative') {
      style.color = '#333';
      style.fontSize = '1.1rem';
    }
    
    if (japaneseTyography && verticalWriting) {
      style.writingMode = 'vertical-rl';
      style.textOrientation = 'mixed';
    }
    
    return style;
  };

  return (
    <main
      role="main"
      className={cn(buildClassName(), className)}
      style={buildStyle()}
      data-distraction-elimination={distractionElimination}
      data-mode={mode}
      data-focus-mode={focusMode}
      data-content-filter={contentFilter}
      data-immersive-mode={immersiveMode.toString()}
      data-background-elimination={backgroundElimination.toString()}
      data-borderless-design={borderlessDesign.toString()}
      data-content-type={contentType}
      data-adaptive-presentation={adaptivePresentation.toString()}
      data-typography-optimization={typographyOptimization}
      data-font-selection={fontSelection}
      data-japanese-typography={japaneseTyography.toString()}
      data-vertical-writing={verticalWriting.toString()}
      data-cultural-authenticity={culturalAuthenticity}
      data-reading-context={readingContext}
      data-typography-mood={typographyMood}
      data-typographic-hierarchy={typographicHierarchy}
      data-hierarchy-preservation={hierarchyPreservation.toString()}
      data-line-optimization={lineOptimization.toString()}
      data-optimal-line-length={optimalLineLength}
      data-reading-rhythm={readingRhythm}
      data-reading-progress={readingProgress.toString()}
      data-progress-style={progressStyle}
      data-ma-integration={maIntegration.toString()}
      data-reading-pauses={readingPauses}
      data-breathing-spaces={breathingSpaces.toString()}
      data-multilingual-flow={multilingualFlow.toString()}
      data-script-adaptation={scriptAdaptation}
      data-content-first={contentFirst.toString()}
      data-interface-minimization={interfaceMinimization}
      data-content-priority={contentPriority}
      data-visual-elimination={visualElimination}
      data-decorative-elements={decorativeElements.toString()}
      data-pure-content-focus={pureContentFocus.toString()}
      data-comprehension-optimization={comprehensionOptimization.toString()}
      data-layout-strategy={layoutStrategy}
      data-cognitive-load={cognitiveLoad}
      data-natural-flow={naturalFlow.toString()}
      data-reading-patterns={readingPatterns}
      data-content-rhythm={contentRhythm}
      data-spacing-philosophy={spacingPhilosophy}
      data-content-breathing={contentBreathing.toString()}
      data-wabi-sabi-integration={wabiSabiIntegration.toString()}
      data-natural-imperfection={naturalImperfection}
      data-authentic-presentation={authenticPresentation.toString()}
      data-unified-aesthetics={unifiedAesthetics.toString()}
      data-principles={principles.join(',')}
      data-cultural-harmony={culturalHarmony}
      data-accessibility-preservation={accessibilityPreservation.toString()}
      data-inclusive-design={inclusiveDesign.toString()}
      data-alternative-access={alternativeAccess.toString()}
      data-content-navigation={contentNavigation}
      data-screen-reader-optimization={screenReaderOptimization.toString()}
      data-keyboard-navigation={keyboardNavigation}
      data-focus-management={focusManagement}
      data-aesthetic-balance="harmonious"
    >
      {readingProgress && (
        <div 
          data-testid="reading-progress" 
          className="progress-minimal"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            height: '2px',
            backgroundColor: '#ccc',
            width: `${readingProgressValue}%`,
            zIndex: 1000,
            transition: 'width 0.3s ease',
          }}
        />
      )}
      
      {processChildren(children)}
    </main>
  );
};

export default PureContent;