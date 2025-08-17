import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { VisualRhythm } from './VisualRhythm';

describe('VisualRhythm - TDD RED Phase', () => {
  describe('Typography Spacing', () => {
    it('should implement Ma-based typography spacing', () => {
      render(
        <VisualRhythm data-testid="visual-rhythm">
          <h1>Heading</h1>
          <p>Paragraph text</p>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-ma-typography', 'enabled');
      expect(rhythm).toHaveAttribute('data-rhythm-ratio', '1.618');
    });

    it('should create vertical rhythm based on golden ratio', () => {
      render(
        <VisualRhythm verticalRhythm="golden" data-testid="visual-rhythm">
          <div>Content with vertical rhythm</div>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-vertical-rhythm', 'golden');
      expect(rhythm).toHaveAttribute('data-baseline-grid', 'enabled');
    });

    it('should support Japanese text vertical writing', () => {
      render(
        <VisualRhythm writingMode="vertical" data-testid="visual-rhythm">
          <p>縦書きテキスト</p>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-writing-mode', 'vertical');
      expect(rhythm).toHaveAttribute('data-japanese-typography', 'enabled');
    });
  });

  describe('Semantic Spacing', () => {
    it('should provide semantic spacing tokens', () => {
      render(
        <VisualRhythm data-testid="visual-rhythm">
          <div>Content</div>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-semantic-spacing', 'enabled');
      expect(rhythm).toHaveAttribute('data-spacing-tokens', 'generated');
    });

    it('should adapt spacing for content hierarchy', () => {
      render(
        <VisualRhythm hierarchical data-testid="visual-rhythm">
          <h1>Main Heading</h1>
          <h2>Sub Heading</h2>
          <p>Body text</p>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-hierarchical', 'true');
      expect(rhythm).toHaveAttribute('data-hierarchy-spacing', 'adaptive');
    });
  });

  describe('Cultural Typography', () => {
    it('should support traditional Japanese font stacks', () => {
      render(
        <VisualRhythm fontStack="traditional" data-testid="visual-rhythm">
          <p>伝統的な日本語フォント</p>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-font-stack', 'traditional');
      expect(rhythm).toHaveAttribute('data-cultural-typography', 'japanese');
    });

    it('should handle mixed Japanese-English typography', () => {
      render(
        <VisualRhythm mixedScript data-testid="visual-rhythm">
          <p>Japanese 日本語 and English text</p>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-mixed-script', 'true');
      expect(rhythm).toHaveAttribute('data-script-harmony', 'enabled');
    });
  });

  describe('Accessibility and Performance', () => {
    it('should maintain accessibility with custom spacing', () => {
      render(
        <VisualRhythm accessibleSpacing data-testid="visual-rhythm">
          <p>Accessible typography</p>
        </VisualRhythm>
      );

      const rhythm = screen.getByTestId('visual-rhythm');
      expect(rhythm).toHaveAttribute('data-accessible-spacing', 'true');
      expect(rhythm).toHaveAttribute('data-wcag-compliant', 'true');
    });

    it('should optimize performance for large text blocks', () => {
      const startTime = performance.now();
      
      render(
        <VisualRhythm data-testid="visual-rhythm">
          <div>Performance test content</div>
        </VisualRhythm>
      );

      const endTime = performance.now();
      const renderTime = endTime - startTime;

      expect(renderTime).toBeLessThan(16);
    });
  });
});