import type { Config } from 'tailwindcss';
import { fontFamily } from 'tailwindcss/defaultTheme';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Japanese aesthetic colors
        japanese: {
          // Traditional colors inspired by nature
          sakura: '#FFB7C5',        // Cherry blossom
          momiji: '#CD5C5C',        // Autumn maple
          sora: '#87CEEB',          // Sky blue
          yuki: '#FFFAFA',          // Snow white
          kage: '#36454F',          // Shadow gray
          sumi: '#1C1C1C',          // Ink black
          // Seasonal colors
          spring: {
            light: '#E8F5E8',
            DEFAULT: '#90EE90',
            dark: '#32CD32',
          },
          summer: {
            light: '#E0F6FF',
            DEFAULT: '#87CEEB',
            dark: '#4682B4',
          },
          autumn: {
            light: '#FFF8DC',
            DEFAULT: '#DEB887',
            dark: '#CD853F',
          },
          winter: {
            light: '#F8F8FF',
            DEFAULT: '#E6E6FA',
            dark: '#9370DB',
          },
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', ...fontFamily.sans],
        mono: ['var(--font-geist-mono)', ...fontFamily.mono],
        // Japanese typography
        japanese: ['Noto Sans JP', 'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Meiryo', 'sans-serif'],
        calligraphy: ['Shippori Mincho', 'serif'],
      },
      // Japanese aesthetic spacing based on Ma (間) principles
      spacing: {
        // Traditional Ma intervals
        'ma-xs': '0.382rem',      // ~6px - minimal ma
        'ma-sm': '0.618rem',      // ~10px - small ma  
        'ma': '1rem',             // ~16px - standard ma
        'ma-md': '1.618rem',      // ~26px - medium ma
        'ma-lg': '2.618rem',      // ~42px - large ma
        'ma-xl': '4.236rem',      // ~68px - extra large ma
        'ma-2xl': '6.854rem',     // ~110px - expansive ma
        // Golden ratio based
        'golden': '1.618rem',
        'golden-sm': '1rem',
        'golden-lg': '2.618rem',
      },
      // Wabi-sabi inspired animations
      animation: {
        'wabi-fade': 'wabi-fade 3s ease-in-out infinite',
        'ma-breathe': 'ma-breathe 4s ease-in-out infinite',
        'kanso-slide': 'kanso-slide 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)',
        'cherry-fall': 'cherry-fall 8s linear infinite',
        'floating': 'floating 6s ease-in-out infinite',
        'gentle-pulse': 'gentle-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'wabi-fade': {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.005)' },
        },
        'ma-breathe': {
          '0%, 100%': { transform: 'scale(1) translateY(0px)' },
          '50%': { transform: 'scale(1.02) translateY(-2px)' },
        },
        'kanso-slide': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'cherry-fall': {
          '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
        'floating': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'gentle-pulse': {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
      },
      // Japanese design system
      fontSize: {
        'japanese-xs': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        'japanese-sm': ['0.875rem', { lineHeight: '1.6', letterSpacing: '0.01em' }],
        'japanese-base': ['1rem', { lineHeight: '1.7', letterSpacing: '0.005em' }],
        'japanese-lg': ['1.125rem', { lineHeight: '1.8', letterSpacing: '0em' }],
        'japanese-xl': ['1.25rem', { lineHeight: '1.8', letterSpacing: '-0.005em' }],
        'japanese-2xl': ['1.5rem', { lineHeight: '1.8', letterSpacing: '-0.01em' }],
        'japanese-3xl': ['1.875rem', { lineHeight: '1.7', letterSpacing: '-0.015em' }],
      },
      // Shadow system inspired by Japanese paper crafts
      boxShadow: {
        'japanese-sm': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'japanese': '0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
        'japanese-md': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        'japanese-lg': '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.02)',
        'washi': '0 2px 8px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        'origami': '0 8px 16px rgba(0, 0, 0, 0.06), 0 4px 8px rgba(0, 0, 0, 0.04)',
      },
      // Backdrop blur for Ma (negative space) effects
      backdropBlur: {
        'ma': '8px',
        'zen': '12px',
      },
      // Grid system for Japanese layout principles
      gridTemplateColumns: {
        'japanese': 'repeat(12, minmax(0, 1fr))',
        'tatami': 'repeat(8, minmax(0, 1fr))',
      },
      // Aspect ratios for traditional Japanese art
      aspectRatio: {
        'kakemono': '2/3',        // Traditional hanging scroll
        'makimono': '8/1',        // Horizontal scroll
        'shikishi': '1/1',        // Square format
        'tanzaku': '1/3',         // Vertical strip
      },
      // Custom utilities for Ma spacing
      margin: {
        'ma-auto': 'auto',
      },
      padding: {
        'ma-safe': 'env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)',
      },
      // Typography scale for Japanese content hierarchy
      letterSpacing: {
        'japanese-tight': '-0.025em',
        'japanese-normal': '0em',
        'japanese-wide': '0.05em',
        'japanese-wider': '0.1em',
      },
      // Line height optimized for Japanese text
      lineHeight: {
        'japanese-tight': '1.4',
        'japanese-normal': '1.7',
        'japanese-relaxed': '1.9',
        'japanese-loose': '2.1',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // Custom plugin for Japanese aesthetic utilities
    function({ addUtilities, theme }) {
      const newUtilities = {
        // Ma (間) spacing utilities
        '.ma-balance': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: theme('spacing.ma'),
        },
        '.ma-center': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: theme('spacing.ma'),
        },
        '.ma-vertical': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme('spacing.ma'),
        },
        '.ma-horizontal': {
          display: 'flex',
          gap: theme('spacing.ma'),
        },
        // Wabi-sabi imperfection utilities
        '.wabi-border': {
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'rgba(0, 0, 0, 0.08)',
          borderRadius: '2px 4px 3px 2px',
        },
        '.wabi-shadow': {
          boxShadow: '2px 3px 6px rgba(0, 0, 0, 0.1), 1px 1px 3px rgba(0, 0, 0, 0.05)',
        },
        // Kanso minimalism utilities
        '.kanso-card': {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          borderRadius: theme('borderRadius.lg'),
          padding: theme('spacing.ma'),
        },
        '.kanso-text': {
          color: theme('colors.gray.700'),
          lineHeight: theme('lineHeight.japanese-normal'),
          letterSpacing: theme('letterSpacing.japanese-normal'),
        },
        // Cultural authenticity markers
        '.japanese-scroll': {
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
        },
        '.japanese-horizontal': {
          writingMode: 'horizontal-tb',
        },
      };
      addUtilities(newUtilities);
    },
  ],
};

export default config;