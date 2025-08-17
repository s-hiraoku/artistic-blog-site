import React, { ReactNode, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

// Kanso (簡素) Principle Types
export type KansoReductionLevel = 'minimal' | 'moderate' | 'strict' | 'aggressive';
export type CognitivePriority = 'essential' | 'secondary' | 'context' | 'hidden';
export type DisclosureLevel = 'primary' | 'secondary' | 'tertiary';
export type ContentPurpose = 'content-consumption' | 'interaction' | 'navigation' | 'productivity';
export type CulturalAuthenticity = 'traditional-japanese' | 'modern-japanese' | 'fusion';
export type DesignPurity = 'functional' | 'minimal' | 'natural';

export interface UserContext {
  userIntent: 'reading' | 'browsing' | 'searching' | 'creating';
  contentType: 'article' | 'gallery' | 'interactive' | 'reference';
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
}

export interface EssentialLayoutProps {
  children: ReactNode;
  className?: string;
  
  // 簡潔 (Kanketsu) - Conciseness and Clarity
  mode?: 'progressive' | 'hierarchical' | 'focused' | 'minimal';
  hierarchyOptimization?: boolean;
  distractionElimination?: 'none' | 'moderate' | 'aggressive';
  contentPrioritization?: boolean;
  userContext?: UserContext;
  
  // 削減 (Sakugen) - Elimination of Unnecessary Elements
  reduction?: KansoReductionLevel;
  designLanguage?: 'minimal' | 'natural' | 'functional';
  cognitiveLoadReduction?: boolean;
  
  // 本質 (Honshitsu) - Focus on Essence and Core Purpose
  purpose?: ContentPurpose;
  functionalPurity?: boolean;
  essentialFunctionality?: string[];
  
  // 純粋 (Junsui) - Purity and Authenticity
  culturalAuthenticity?: CulturalAuthenticity;
  designPurity?: DesignPurity;
  contentAuthenticity?: boolean;
  
  // Integration with Ma (間) and Wabi-sabi (侘寂)
  maIntegration?: boolean;
  kansoMode?: 'simplicity' | 'reduction' | 'essence' | 'purity';
  wabiSabiBalance?: boolean;
  imperfectionLevel?: number;
  aestheticHarmony?: 'unified' | 'balanced' | 'natural';
  principles?: ('ma' | 'wabi-sabi' | 'kanso')[];
  
  // Performance and Responsiveness
  performanceOptimization?: boolean;
  accessibilityPreservation?: boolean;
  visualComplexityReduction?: boolean;
  progressiveEnhancement?: boolean;
  responsiveKanso?: boolean;
}

export const EssentialLayout: React.FC<EssentialLayoutProps> = ({
  children,
  className,
  mode = 'progressive',
  hierarchyOptimization = false,
  distractionElimination = 'moderate',
  contentPrioritization = false,
  userContext,
  reduction = 'moderate',
  designLanguage = 'minimal',
  cognitiveLoadReduction = false,
  purpose = 'content-consumption',
  functionalPurity = false,
  essentialFunctionality = [],
  culturalAuthenticity = 'modern-japanese',
  designPurity = 'functional',
  contentAuthenticity = false,
  maIntegration = false,
  kansoMode = 'simplicity',
  wabiSabiBalance = false,
  imperfectionLevel = 0.3,
  aestheticHarmony = 'balanced',
  principles = ['kanso'],
  performanceOptimization = false,
  accessibilityPreservation = true,
  visualComplexityReduction = false,
  progressiveEnhancement = false,
  responsiveKanso = false,
}) => {
  const [viewport, setViewport] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [disclosureState, setDisclosureState] = useState<DisclosureLevel>('primary');

  // Responsive viewport detection
  useEffect(() => {
    if (!responsiveKanso) return;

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
  }, [responsiveKanso]);

  // Progressive disclosure handler
  const handleDisclosureReveal = (level: DisclosureLevel) => {
    setDisclosureState(level);
  };

  // Apply content prioritization based on user context
  const getContentPriority = (element: React.ReactElement): string => {
    if (!contentPrioritization || !userContext) return 'essential';

    const elementProps = element.props || {};
    const testId = elementProps['data-testid'] || '';
    const essential = elementProps['data-essential'];

    // Prioritize based on user intent and content type
    if (userContext.userIntent === 'reading') {
      if (testId.includes('article') || testId.includes('main')) return 'primary';
      if (testId.includes('nav') || testId.includes('sidebar')) return 'secondary';
    }

    if (essential === true || essential === 'true') return 'essential';
    if (essential === false || essential === 'false') return 'hidden';

    return 'secondary';
  };

  // Apply distraction elimination
  const applyDistractionElimination = (element: React.ReactElement): React.ReactElement => {
    if (distractionElimination === 'none') return element;

    const props = element.props || {};
    const decorative = props['data-decorative'];
    const essential = props['data-essential'];

    // Hide decorative elements in aggressive mode
    if (distractionElimination === 'aggressive' && decorative === 'true') {
      return React.cloneElement(element, {
        ...props,
        style: { ...props.style, display: 'none' },
        'aria-hidden': 'true',
      });
    }

    // Handle strict reduction mode - hide non-essential elements
    if (reduction === 'strict' && essential === 'false') {
      return React.cloneElement(element, {
        ...props,
        style: { ...props.style, display: 'none' },
        'aria-hidden': 'true',
      });
    }

    // Reduce opacity of non-essential elements
    if (essential === 'false' || essential === false) {
      const opacityLevel = distractionElimination === 'aggressive' ? '0.1' : '0.3';
      return React.cloneElement(element, {
        ...props,
        style: { ...props.style, opacity: opacityLevel },
      });
    }

    return element;
  };

  // Apply functional purity filter
  const applyFunctionalPurity = (element: React.ReactElement): React.ReactElement => {
    if (!functionalPurity) return element;

    const props = element.props || {};
    const decorative = props['data-decorative'];

    if (decorative === 'true') {
      return React.cloneElement(element, {
        ...props,
        'aria-hidden': 'true',
        style: { ...props.style, display: 'none' },
      });
    }

    return element;
  };

  // Apply disclosure level management
  const applyDisclosureLevel = (element: React.ReactElement): React.ReactElement => {
    if (mode !== 'progressive') return element;

    const props = element.props || {};
    const testId = props['data-testid'] || '';

    let disclosureLevel: DisclosureLevel = 'primary';
    if (testId.includes('secondary')) disclosureLevel = 'secondary';
    if (testId.includes('tertiary')) disclosureLevel = 'tertiary';

    return React.cloneElement(element, {
      ...props,
      'data-disclosure-level': disclosureLevel,
      'data-disclosed': disclosureLevel === 'primary' ? 'true' : 'false',
    });
  };

  // Apply essential functionality preservation
  const applyEssentialFunctionality = (element: React.ReactElement): React.ReactElement => {
    if (essentialFunctionality.length === 0 && !accessibilityPreservation) return element;

    const props = element.props || {};
    const role = props.role || element.type;
    
    if (role === 'navigation' && essentialFunctionality.includes('navigation')) {
      return React.cloneElement(element, {
        ...props,
        'data-priority': 'essential',
      });
    }

    if (role === 'main' && essentialFunctionality.includes('content')) {
      return React.cloneElement(element, {
        ...props,
        'data-priority': 'essential',
      });
    }

    // Always preserve button accessibility
    if (element.type === 'button' || role === 'button') {
      return React.cloneElement(element, {
        ...props,
        'data-priority': essentialFunctionality.includes('interaction') ? 'essential' : 'secondary',
        tabIndex: props.tabIndex !== undefined ? props.tabIndex : 0,
      });
    }

    if (role === 'contentinfo') {
      return React.cloneElement(element, {
        ...props,
        'data-priority': 'minimal',
      });
    }

    return element;
  };

  // Process children with Kanso principles
  const processChildren = (children: ReactNode): ReactNode => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      let processedChild = child;
      
      // Apply all transformations
      processedChild = applyDistractionElimination(processedChild);
      processedChild = applyFunctionalPurity(processedChild);
      processedChild = applyDisclosureLevel(processedChild);
      processedChild = applyEssentialFunctionality(processedChild);
      processedChild = applyHierarchyOptimization(processedChild);

      // Set priority based on content prioritization
      if (contentPrioritization) {
        const priority = getContentPriority(processedChild);
        processedChild = React.cloneElement(processedChild, {
          ...processedChild.props,
          'data-priority': priority,
        });
      }

      // Apply progressive enhancement attributes
      if (progressiveEnhancement) {
        const enhanced = processedChild.props?.['data-enhanced'];
        if (enhanced === 'true' || enhanced === true) {
          processedChild = React.cloneElement(processedChild, {
            ...processedChild.props,
            'data-fallback-available': 'true',
          });
        }
      }

      // Apply content authenticity styling to articles
      if (contentAuthenticity && (processedChild.type === 'article' || processedChild.props?.role === 'article')) {
        processedChild = React.cloneElement(processedChild, {
          ...processedChild.props,
          style: {
            ...processedChild.props?.style,
            background: 'transparent',
            border: 'none',
          },
        });
      }

      return processedChild;
    });
  };

  // Build className based on configuration
  const buildClassName = () => {
    const classes = ['essential-layout'];
    
    // Kanso mode classes
    classes.push(`kanso-${kansoMode}`);
    classes.push(`kanso-${designLanguage}`);
    
    // Cultural authenticity
    if (culturalAuthenticity) {
      classes.push(`cultural-${culturalAuthenticity.replace('-', '_')}`);
      if (culturalAuthenticity === 'traditional-japanese') {
        classes.push('kanso-pure');
      }
    }
    
    // Design purity
    if (designPurity) {
      classes.push(`design-purity-${designPurity}`);
    }
    
    // Responsive classes
    if (responsiveKanso) {
      classes.push(`kanso-${viewport}`);
      if (viewport === 'mobile') {
        classes.push('kanso-mobile-minimal');
      } else if (viewport === 'desktop') {
        classes.push('kanso-desktop-enhanced');
      }
    }
    
    // Aesthetic integration
    if (maIntegration) {
      classes.push('ma-spacing-integration');
    }
    
    if (wabiSabiBalance) {
      classes.push('wabi-sabi-content');
    }
    
    if (aestheticHarmony === 'unified') {
      classes.push('unified-japanese-aesthetics');
    }
    
    // Performance and accessibility
    if (performanceOptimization) {
      classes.push('performance-optimized');
    }
    
    if (cognitiveLoadReduction) {
      classes.push('cognitive-load-reduced');
    }

    return classes.join(' ');
  };

  // Apply hierarchy optimization
  const applyHierarchyOptimization = (element: React.ReactElement): React.ReactElement => {
    if (!hierarchyOptimization) return element;

    const props = element.props || {};
    const tagName = element.type as string;
    
    if (tagName === 'h1') {
      return React.cloneElement(element, {
        ...props,
        style: { 
          ...props.style, 
          position: 'relative', 
          zIndex: '3' 
        }
      });
    }

    return element;
  };

  // Build style object for Ma integration and responsive design
  const buildStyle = () => {
    const style: React.CSSProperties = {};
    
    if (maIntegration) {
      // Apply Ma-based spacing
      const baseSpacing = viewport === 'mobile' ? '1rem' : '1.618rem';
      style.padding = baseSpacing;
      style.margin = baseSpacing;
    }
    
    if (designLanguage === 'minimal') {
      style.background = 'transparent';
      style.border = 'none';
      style.boxShadow = 'none';
      style.textDecoration = 'none';
    }
    
    if (cognitiveLoadReduction) {
      style.lineHeight = '1.5';
      style.letterSpacing = 'normal';
      style.fontFamily = 'system-ui, -apple-system, sans-serif';
    }
    
    if (contentAuthenticity) {
      style.background = 'transparent';
      style.border = 'none';
    }
    
    if (culturalAuthenticity === 'traditional-japanese') {
      style.fontFamily = "'Noto Sans JP', 'Hiragino Kaku Gothic ProN', sans-serif";
      style.letterSpacing = '0.05em';
      style.lineHeight = '1.8';
    }

    return style;
  };

  return (
    <main
      role="main"
      className={cn(buildClassName(), className)}
      style={buildStyle()}
      data-mode={mode}
      data-hierarchy-optimized={hierarchyOptimization.toString()}
      data-distraction-level={distractionElimination === 'aggressive' ? 'minimal' : 'moderate'}
      data-content-prioritization={contentPrioritization.toString()}
      data-purpose={purpose}
      data-reduction-mode={reduction}
      data-cognitive-load={cognitiveLoadReduction ? 'reduced' : 'normal'}
      data-functional-purity={functionalPurity.toString()}
      data-cultural-authenticity={culturalAuthenticity}
      data-design-purity={designPurity}
      data-content-authenticity={contentAuthenticity ? 'preserved' : 'default'}
      data-ma-integration={maIntegration.toString()}
      data-kanso-mode={kansoMode}
      data-wabi-sabi-balance={wabiSabiBalance.toString()}
      data-imperfection-level={imperfectionLevel.toString()}
      data-aesthetic-harmony={aestheticHarmony}
      data-principles={principles.join(',')}
      data-performance-optimized={performanceOptimization.toString()}
      data-accessibility-preserved={accessibilityPreservation.toString()}
      data-progressive-enhancement={progressiveEnhancement.toString()}
      data-responsive-kanso={responsiveKanso.toString()}
      data-viewport={viewport}
      data-kanso-essence="preserved"
    >
      {processChildren(children)}
    </main>
  );
};

export default EssentialLayout;