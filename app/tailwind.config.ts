import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f3ff',
          100: '#dfe5ff',
          200: '#b8c4ff',
          300: '#8099ff',
          400: '#4d6bff',
          500: '#1a3a8f',
          600: '#0f2b6e',
          700: '#0a1f52',
          800: '#061438',
          900: '#030b20',
          950: '#010510',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#d4a017',
          600: '#b8860b',
          700: '#92710c',
          800: '#78590f',
          900: '#644a13',
          950: '#3a2a07',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        slideUp: 'slideUp 0.6s ease-out forwards',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        gridScroll: 'gridScroll 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 15px rgba(45,212,191,0.2), 0 0 45px rgba(45,212,191,0.05)',
          },
          '50%': {
            boxShadow: '0 0 25px rgba(45,212,191,0.4), 0 0 65px rgba(45,212,191,0.15)',
          },
        },
        gridScroll: {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '60px 60px, 60px 60px' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
