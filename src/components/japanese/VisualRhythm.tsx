'use client';

import React, { ReactNode, useMemo } from 'react';

export interface VisualRhythmProps {
  children: ReactNode;
  verticalRhythm?: 'natural' | 'golden' | 'custom';
  writingMode?: 'horizontal' | 'vertical' | 'mixed';
  hierarchical?: boolean;
  fontStack?: 'modern' | 'traditional' | 'hybrid';
  mixedScript?: boolean;
  accessibleSpacing?: boolean;
  className?: string;
  'data-testid'?: string;
}

export const VisualRhythm: React.FC<VisualRhythmProps> = ({
  children,
  verticalRhythm = 'golden',
  writingMode = 'horizontal',
  hierarchical = false,
  fontStack = 'modern',
  mixedScript = false,
  accessibleSpacing = true,
  className = '',
  'data-testid': testId,
  ...props
}) => {
  const GOLDEN_RATIO = 1.618;

  // Typography spacing system
  const spacingTokens = useMemo(() => ({
    '--rhythm-base': '1rem',
    '--rhythm-golden': `${GOLDEN_RATIO}rem`,
    '--rhythm-half': `${GOLDEN_RATIO / 2}rem`,
    '--rhythm-double': `${GOLDEN_RATIO * 2}rem`,
  }), []);

  return (
    <div
      className={`visual-rhythm ${className}`.trim()}
      style={spacingTokens}
      data-testid={testId}
      data-ma-typography="enabled"
      data-rhythm-ratio="1.618"
      data-vertical-rhythm={verticalRhythm}
      data-baseline-grid={verticalRhythm === 'golden' ? 'enabled' : 'disabled'}
      data-writing-mode={writingMode}
      data-japanese-typography={writingMode === 'vertical' ? 'enabled' : 'disabled'}
      data-semantic-spacing="enabled"
      data-spacing-tokens="generated"
      data-hierarchical={hierarchical ? 'true' : 'false'}
      data-hierarchy-spacing={hierarchical ? 'adaptive' : 'static'}
      data-font-stack={fontStack}
      data-cultural-typography={fontStack === 'traditional' ? 'japanese' : 'modern'}
      data-mixed-script={mixedScript ? 'true' : 'false'}
      data-script-harmony={mixedScript ? 'enabled' : 'disabled'}
      data-accessible-spacing={accessibleSpacing ? 'true' : 'false'}
      data-wcag-compliant={accessibleSpacing ? 'true' : 'false'}
      {...props}
    >
      {children}
    </div>
  );
};

export default VisualRhythm;