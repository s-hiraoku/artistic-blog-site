/**
 * @jest-environment jsdom
 */
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Home from './page'

expect.extend(toHaveNoViolations)

describe('Home Page - TDD RED Phase', () => {
  it('should render the main heading with Japanese aesthetics', () => {
    render(<Home />)
    
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByText('芸術的なブログサイト')).toBeInTheDocument()
    expect(screen.getByText('Artistic Blog Site')).toBeInTheDocument()
  })

  it('should include Ma (間) spacing in layout structure', () => {
    const { container } = render(<Home />)
    
    // Should have proper Ma spacing applied
    expect(container.querySelector('.ma-layout')).toBeInTheDocument()
  })

  it('should display introduction with Kanso (簡素) minimalist design', () => {
    render(<Home />)
    
    expect(screen.getByText(/日本の美学原理/i)).toBeInTheDocument()
    expect(screen.getByText(/間・侘寂・簡素/i)).toBeInTheDocument()
  })

  it('should have accessible navigation structure', async () => {
    const { container } = render(<Home />)
    
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should include seasonal theme context', () => {
    render(<Home />)
    
    // Should detect current season and apply appropriate styling
    const seasonalContainer = screen.getByTestId('seasonal-container')
    expect(seasonalContainer).toBeInTheDocument()
    expect(seasonalContainer).toHaveAttribute('data-season')
  })

  it('should initialize animation libraries properly', () => {
    render(<Home />)
    
    // Should have animation-ready elements
    expect(screen.getByTestId('animation-container')).toBeInTheDocument()
  })

  it('should respect motion preferences for accessibility', () => {
    // Mock prefers-reduced-motion
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation(query => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
      })),
    })

    const { container } = render(<Home />)
    
    // Should not have reduce-motion class when preference is false
    expect(container.querySelector('main')).toHaveClass('ma-layout min-h-screen')
  })

  it('should include Japanese typography with proper font loading', () => {
    render(<Home />)
    
    const japaneseText = screen.getByText(/日本の美学原理/)
    expect(japaneseText).toHaveClass('font-japanese')
  })
})