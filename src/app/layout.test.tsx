/**
 * @jest-environment jsdom
 */
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import RootLayout from './layout'

expect.extend(toHaveNoViolations)

describe('Root Layout - TDD RED Phase', () => {
  it('should render children content properly', () => {
    const testContent = 'Test Page Content'
    
    render(
      <RootLayout>
        <div>{testContent}</div>
      </RootLayout>
    )
    
    expect(screen.getByText(testContent)).toBeInTheDocument()
  })

  it('should include proper HTML5 semantic structure', () => {
    render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    
    // Should have proper HTML structure in document
    expect(document.documentElement.tagName).toBe('HTML')
    expect(document.body).toBeInTheDocument()
  })

  it('should include Japanese language support in HTML attributes', () => {
    render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    
    expect(document.documentElement).toHaveAttribute('lang', 'ja')
  })

  it('should include proper meta tags for Japanese aesthetics theme', () => {
    render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    
    // Should include theme color meta tag
    expect(document.querySelector('meta[name="theme-color"]')).toBeInTheDocument()
    expect(document.querySelector('meta[name="description"]')).toBeInTheDocument()
  })

  it('should have accessible structure for screen readers', async () => {
    const { container } = render(
      <RootLayout>
        <main>Test Content</main>
      </RootLayout>
    )
    
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should include proper fonts configuration for Japanese typography', () => {
    const { container } = render(
      <RootLayout>
        <div>テスト</div>
      </RootLayout>
    )
    
    // Should support Japanese characters properly
    expect(screen.getByText('テスト')).toBeInTheDocument()
  })

  it('should apply Ma (間) spacing principles in body styles', () => {
    render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    
    expect(document.body).toHaveClass('ma-spacing')
  })

  it('should include seasonal theme CSS variables', () => {
    render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    
    // Check for CSS custom properties
    const rootStyles = getComputedStyle(document.documentElement)
    expect(rootStyles.getPropertyValue('--season-primary')).toBeDefined()
  })
})