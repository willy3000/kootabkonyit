import type { Config } from 'tailwindcss';

/**
 * Kootabkoonyit palette — warm highland earth tones.
 * forest: deep canopy green (primary)   tea: bright plantation green (accent)
 * gold:   ceremonial brass/ornament     bark: brown earth
 * cream:  page background
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f1f7f2',
          100: '#dcebdf',
          200: '#bad7c1',
          300: '#8dbb99',
          400: '#5c9a6d',
          500: '#3d7d50',
          600: '#2c633e',
          700: '#245033',
          800: '#1e402b',
          900: '#193524',
          950: '#0c1e14',
        },
        tea: {
          50: '#f5faec',
          100: '#e8f4d3',
          200: '#d2eaac',
          300: '#b3db7b',
          400: '#95c853',
          500: '#77ad35',
          600: '#5b8a26',
          700: '#476a21',
          800: '#3b551f',
          900: '#33491f',
        },
        gold: {
          50: '#fdf9ed',
          100: '#f8eecd',
          200: '#f0da97',
          300: '#e7c161',
          400: '#e0aa3d',
          500: '#d78f26',
          600: '#be6f1d',
          700: '#9e521a',
          800: '#81411c',
          900: '#6b361a',
        },
        bark: {
          50: '#f8f5f1',
          100: '#ece4da',
          200: '#d8c8b6',
          300: '#c1a68b',
          400: '#ac8868',
          500: '#9c744f',
          600: '#875e43',
          700: '#6f4a39',
          800: '#5d3f34',
          900: '#4f372f',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfaf3',
          200: '#faf4e6',
          300: '#f5ebd4',
          400: '#eeddb9',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-overlay':
          'linear-gradient(to right, rgba(12,30,20,0.94) 0%, rgba(12,30,20,0.78) 45%, rgba(12,30,20,0.35) 100%)',
        'kente-band':
          'repeating-linear-gradient(135deg, #d78f26 0px, #d78f26 8px, #2c633e 8px, #2c633e 16px, #9c744f 16px, #9c744f 24px)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(25,53,36,0.06), 0 8px 24px -12px rgba(25,53,36,0.25)',
        'card-hover': '0 2px 4px rgba(25,53,36,0.08), 0 20px 40px -16px rgba(25,53,36,0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
